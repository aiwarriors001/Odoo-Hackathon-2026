import express from 'express';
import { z } from 'zod';
import pg from 'pg';
import rateLimit from 'express-rate-limit';
import { supabase } from '../config/supabase.js';
import { sendSuccess, sendError } from '../utils/response.js';
import { requireAuth, requireRole } from '../middleware/auth.js';
import { checkIdempotency } from '../middleware/idempotency.js';
import { checkPayPeriodLock } from '../middleware/payPeriodLock.js';
import { runDerivationForDate } from '../jobs/statusDerivation.js';

/*
  PRECEDENCE RULE (ATTENDANCE STATUS):
  approved Leave > manual Admin override > derived/system status
*/

const router = express.Router();

const limiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 10, // 10 requests per minute per IP/user
  message: { success: false, data: null, error: { message: "Too many requests from this IP, please try again after a minute" } }
});

// Middleware for input validation
const validateBody = (schema) => (req, res, next) => {
  try {
    req.body = schema.parse(req.body);
    next();
  } catch (error) {
    return sendError(res, error.errors.map(e => e.message).join(', '), 400);
  }
};

// ==========================================
// EMPLOYEE ROUTES
// ==========================================

router.get('/me/today', requireAuth, async (req, res) => {
  try {
    const today = new Date().toISOString().split('T')[0];
    const { data, error } = await supabase
      .from('attendance')
      .select('*')
      .eq('employee_id', req.user.id)
      .eq('date', today)
      .maybeSingle();

    if (error) throw error;
    return sendSuccess(res, data || null);
  } catch (err) {
    return sendError(res, 'Internal server error', 500);
  }
});

router.post('/check-in', requireAuth, limiter, checkIdempotency, checkPayPeriodLock, async (req, res) => {
  try {
    const now = new Date();
    const today = now.toISOString().split('T')[0];
    const isoNow = now.toISOString();

    const { data, error } = await supabase
      .from('attendance')
      .insert({
        employee_id: req.user.id,
        date: today,
        check_in_time: isoNow,
        status: 'Incomplete',
        source: 'System',
        check_in_meta: { userAgent: req.get('User-Agent'), ip: req.ip }
      })
      .select()
      .single();

    if (error) {
      if (error.code === '23505') { // Unique constraint violation (employee_id, date)
        return sendError(res, 'Already checked in for today', 409);
      }
      throw error;
    }

    return sendSuccess(res, data);
  } catch (err) {
    console.error("Check-in error:", err);
    return sendError(res, 'Internal server error', 500);
  }
});

router.post('/check-out', requireAuth, limiter, checkIdempotency, checkPayPeriodLock, async (req, res) => {
  try {
    const now = new Date();
    const today = now.toISOString().split('T')[0];
    const isoNow = now.toISOString();

    // Fetch existing row for today
    const { data: row, error: fetchErr } = await supabase
      .from('attendance')
      .select('id, check_in_time, check_out_time, status')
      .eq('employee_id', req.user.id)
      .eq('date', today)
      .maybeSingle();

    if (fetchErr) throw fetchErr;
    if (!row || !row.check_in_time) {
      return sendError(res, 'Cannot check out before checking in', 400);
    }
    if (row.check_out_time) {
      return sendError(res, 'Already checked out for today', 409);
    }
    
    // We do not overwrite 'Leave' or 'Leave-Sync' status if it exists, per precedence rule.
    // However, we just record check_out_time and calculate work_hours. Status derivation handles the rest if needed.
    
    const checkInMs = new Date(row.check_in_time).getTime();
    const checkOutMs = now.getTime();
    const workHours = (checkOutMs - checkInMs) / (1000 * 60 * 60);

    const { data, error: updateErr } = await supabase
      .from('attendance')
      .update({
        check_out_time: isoNow,
        work_hours: parseFloat(workHours.toFixed(2))
      })
      .eq('id', row.id)
      .select()
      .single();

    if (updateErr) throw updateErr;

    // Trigger derivation logic for this row to figure out 'Present', 'Half-day' etc.
    // (In a real app we might do it synchronously here or queue it)
    
    return sendSuccess(res, data);
  } catch (err) {
    console.error("Check-out error:", err);
    return sendError(res, 'Internal server error', 500);
  }
});

router.get('/me', requireAuth, async (req, res) => {
  try {
    const { month } = req.query; // YYYY-MM
    if (!month || !/^\d{4}-\d{2}$/.test(month)) {
      return sendError(res, 'Valid month (YYYY-MM) is required', 400);
    }

    const startDate = `${month}-01`;
    // Get last day of the month
    const endDate = new Date(new Date(startDate).getFullYear(), new Date(startDate).getMonth() + 1, 0).toISOString().split('T')[0];

    const { data: records, error } = await supabase
      .from('attendance')
      .select('*')
      .eq('employee_id', req.user.id)
      .gte('date', startDate)
      .lte('date', endDate)
      .order('date', { ascending: false });

    if (error) throw error;

    let presentDays = 0, leavesCount = 0, totalWorkHours = 0;
    records.forEach(r => {
      if (r.status === 'Present' || r.status === 'Late') presentDays++;
      if (r.status === 'Leave' || r.status === 'Half-day') leavesCount += (r.status === 'Half-day' ? 0.5 : 1);
      totalWorkHours += (r.work_hours || 0);
    });

    return sendSuccess(res, {
      summary: { presentDays, leavesCount, totalWorkHours: parseFloat(totalWorkHours.toFixed(2)) },
      records
    });
  } catch (err) {
    console.error("Get me error:", err);
    return sendError(res, 'Internal server error', 500);
  }
});

// ==========================================
// ADMIN ROUTES
// ==========================================

router.get('/roster', requireAuth, requireRole('ADMIN'), async (req, res) => {
  try {
    const { date, search, page = 1, limit = 50 } = req.query;
    if (!date) return sendError(res, 'Date is required', 400);

    const offset = (page - 1) * limit;

    const pgClient = new pg.Client({
      host: 'db.batrjemdsolbwlrrvbrj.supabase.co',
      port: 5432,
      user: 'postgres',
      password: 'hrsyatem@2026',
      database: 'postgres',
    });
    await pgClient.connect();

    let queryText = `
      SELECT 
        e.id as employee_id,
        e.login_id,
        e.employee_name,
        a.id as attendance_id,
        a.check_in_time,
        a.check_out_time,
        a.work_hours,
        a.extra_hours,
        a.status
      FROM employees e
      LEFT JOIN attendance a ON e.id = a.employee_id AND a.date = $1
      WHERE e.is_hr_admin = false
    `;
    const queryParams = [date];

    if (search) {
      queryText += ` AND (e.employee_name ILIKE $2 OR e.login_id ILIKE $2)`;
      queryParams.push(`%${search}%`);
    }

    queryText += ` ORDER BY e.employee_name ASC LIMIT $${queryParams.length + 1} OFFSET $${queryParams.length + 2}`;
    const paginatedParams = [...queryParams, limit, offset];

    const result = await pgClient.query(queryText, paginatedParams);
    
    // Also get total count
    let countQuery = `SELECT COUNT(*) FROM employees e WHERE e.is_hr_admin = false`;
    let countParams = [];
    if (search) {
      countQuery += ` AND (e.employee_name ILIKE $1 OR e.login_id ILIKE $1)`;
      countParams.push(`%${search}%`);
    }
    const countResult = await pgClient.query(countQuery, countParams);
    
    await pgClient.end();

    const formattedRecords = result.rows.map(row => ({
      id: row.attendance_id, // can be null if no attendance record
      employee_id: row.employee_id,
      date: date,
      check_in_time: row.check_in_time,
      check_out_time: row.check_out_time,
      work_hours: row.work_hours,
      extra_hours: row.extra_hours,
      status: row.status || '-', // Default status when no record exists
      employees: {
        id: row.employee_id,
        full_name: row.employee_name,
        login_id: row.login_id
      }
    }));

    return sendSuccess(res, { 
      records: formattedRecords, 
      total: parseInt(countResult.rows[0].count), 
      page: Number(page), 
      limit: Number(limit) 
    });
  } catch (err) {
    console.error("Roster error:", err);
    return sendError(res, 'Internal server error', 500);
  }
});

const overrideSchema = z.object({
  employeeId: z.string().uuid(),
  date: z.string(),
  checkIn: z.string().optional().nullable(),
  checkOut: z.string().optional().nullable(),
  status: z.string(),
  reason: z.string().min(1, "Reason is required"),
  confirm_override: z.boolean().optional()
});

router.post('/override', requireAuth, requireRole('ADMIN'), validateBody(overrideSchema), checkPayPeriodLock, async (req, res) => {
  try {
    const { employeeId, date, checkIn, checkOut, status, reason, confirm_override } = req.body;

    // Fetch existing row to audit
    const { data: existing, error: fetchErr } = await supabase
      .from('attendance')
      .select('*')
      .eq('employee_id', employeeId)
      .eq('date', date)
      .maybeSingle();

    if (fetchErr) throw fetchErr;
    
    if (existing && existing.source === 'Leave-Sync' && !confirm_override) {
      return sendError(res, 'Cannot override a Leave-Sync record without confirm_override flag', 400);
    }

    let workHours = null;
    if (checkIn && checkOut) {
      const ms = new Date(checkOut).getTime() - new Date(checkIn).getTime();
      workHours = parseFloat((ms / (1000 * 60 * 60)).toFixed(2));
    }

    const payload = {
      employee_id: employeeId,
      date,
      check_in_time: checkIn,
      check_out_time: checkOut,
      work_hours: workHours,
      status,
      source: 'Admin-Override',
      last_modified_by: req.user.id,
      last_modified_at: new Date().toISOString(),
      remarks: reason
    };

    const { data: updated, error: upsertErr } = await supabase
      .from('attendance')
      .upsert(payload, { onConflict: 'employee_id, date' })
      .select()
      .single();

    if (upsertErr) throw upsertErr;

    // Write audit log
    await supabase.from('audit_log').insert({
      entity_type: 'attendance',
      entity_id: updated.id,
      actor_id: req.user.id,
      previous_value: existing || {},
      new_value: updated
    });

    return sendSuccess(res, updated);
  } catch (err) {
    console.error("Override error:", err);
    return sendError(res, 'Internal server error', 500);
  }
});

router.post('/recompute/:date', requireAuth, requireRole('ADMIN'), async (req, res) => {
  try {
    const { date } = req.params;
    await runDerivationForDate(date);
    return sendSuccess(res, { message: `Derivation job run for ${date}` });
  } catch (err) {
    console.error("Recompute error:", err);
    return sendError(res, 'Internal server error', 500);
  }
});

export default router;
