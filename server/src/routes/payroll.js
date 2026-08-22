import express from 'express';
import { supabase } from '../config/supabase.js';
import { sendSuccess, sendError } from '../utils/response.js';
import { requireAuth, requireRole } from '../middleware/auth.js';

const router = express.Router();

router.get('/payroll-summary', requireAuth, requireRole('ADMIN'), async (req, res) => {
  try {
    const { employeeId, payPeriodStart, payPeriodEnd } = req.query;

    if (!employeeId || !payPeriodStart || !payPeriodEnd) {
      return sendError(res, 'Missing required query parameters', 400);
    }

    const today = new Date().toISOString().split('T')[0];
    if (payPeriodEnd >= today) {
      return sendError(res, 'Pay period must be fully in the past', 400);
    }

    const { data: records, error } = await supabase
      .from('attendance')
      .select('*')
      .eq('employee_id', employeeId)
      .gte('date', payPeriodStart)
      .lte('date', payPeriodEnd);

    if (error) throw error;

    let presentDays = 0, halfDays = 0, absentDays = 0, leaveDays = 0;
    let totalWorkHours = 0, totalExtraHours = 0;

    records.forEach(r => {
      if (r.status === 'Present' || r.status === 'Late') presentDays++;
      else if (r.status === 'Half-day') halfDays++;
      else if (r.status === 'Absent') absentDays++;
      else if (r.status === 'Leave') leaveDays++;

      totalWorkHours += (r.work_hours || 0);
      totalExtraHours += (r.extra_hours || 0);
    });

    return sendSuccess(res, {
      presentDays,
      halfDays,
      absentDays,
      leaveDays,
      totalWorkHours: parseFloat(totalWorkHours.toFixed(2)),
      totalExtraHours: parseFloat(totalExtraHours.toFixed(2))
    });

  } catch (err) {
    return sendError(res, 'Internal server error', 500);
  }
});

export default router;
