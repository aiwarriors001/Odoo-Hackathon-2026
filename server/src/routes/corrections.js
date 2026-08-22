import express from 'express';
import { z } from 'zod';
import { supabase } from '../config/supabase.js';
import { sendSuccess, sendError } from '../utils/response.js';
import { requireAuth, requireRole } from '../middleware/auth.js';
import { checkPayPeriodLock } from '../middleware/payPeriodLock.js';
import { sendNotification } from '../utils/mailer.js';
import { newCorrectionAdminTemplate, correctionResolvedTemplate } from '../utils/templates.js';

const router = express.Router();

const validateBody = (schema) => (req, res, next) => {
  try {
    req.body = schema.parse(req.body);
    next();
  } catch (error) {
    return sendError(res, error.errors.map(e => e.message).join(', '), 400);
  }
};

// Employee: Submit request
const correctionSchema = z.object({
  attendanceId: z.string().uuid(),
  requestedCheckIn: z.string().optional().nullable(),
  requestedCheckOut: z.string().optional().nullable(),
  reason: z.string().min(1, "Reason is required"),
  date: z.string().optional() // for payPeriodLock middleware
});

router.post('/', requireAuth, validateBody(correctionSchema), checkPayPeriodLock, async (req, res) => {
  try {
    const { attendanceId, requestedCheckIn, requestedCheckOut, reason } = req.body;

    // Verify ownership
    const { data: att, error: attErr } = await supabase
      .from('attendance')
      .select('employee_id, date')
      .eq('id', attendanceId)
      .single();

    if (attErr || !att) return sendError(res, 'Attendance record not found', 404);
    if (att.employee_id !== req.user.id) return sendError(res, 'Unauthorized to correct this record', 403);

    const { data, error } = await supabase
      .from('correction_requests')
      .insert({
        attendance_id: attendanceId,
        employee_id: req.user.id,
        requested_check_in: requestedCheckIn,
        requested_check_out: requestedCheckOut,
        reason
      })
      .select()
      .single();

    if (error) throw error;

    // ATT-29: Notify admins
    const empData = { full_name: 'Employee', email: req.user.email }; // get from req.user if populated
    const tpl = newCorrectionAdminTemplate(empData, att.date);
    sendNotification('admin@dayflow.hr', tpl.subject, tpl.body); // Send to generic admin DL

    return sendSuccess(res, data);
  } catch (err) {
    console.error("Submit correction error:", err);
    return sendError(res, 'Internal server error', 500);
  }
});

// Employee: Get history
router.get('/me', requireAuth, async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('correction_requests')
      .select('*, attendance(date)')
      .eq('employee_id', req.user.id)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return sendSuccess(res, data);
  } catch (err) {
    return sendError(res, 'Internal server error', 500);
  }
});

// Admin: Get pending
router.get('/', requireAuth, requireRole('ADMIN'), async (req, res) => {
  try {
    const { status } = req.query;
    let q = supabase
      .from('correction_requests')
      .select('*, employees(full_name), attendance(date, check_in_time, check_out_time)')
      .order('created_at', { ascending: false });

    if (status) q = q.eq('status', status);

    const { data, error } = await q;
    if (error) throw error;
    return sendSuccess(res, data);
  } catch (err) {
    return sendError(res, 'Internal server error', 500);
  }
});

// Admin: Review
const reviewSchema = z.object({
  decision: z.enum(['Approved', 'Rejected']),
  comment: z.string().optional().nullable(),
  date: z.string().optional() // for lock middleware
});

router.patch('/:id', requireAuth, requireRole('ADMIN'), validateBody(reviewSchema), checkPayPeriodLock, async (req, res) => {
  try {
    const { id } = req.params;
    const { decision, comment } = req.body;

    const { data: request, error: reqErr } = await supabase
      .from('correction_requests')
      .select('*, attendance(*)')
      .eq('id', id)
      .single();

    if (reqErr) throw reqErr;
    if (request.status !== 'Pending') return sendError(res, 'Request already processed', 400);

    const prevRequest = { ...request };

    // Update the request status
    const { data: updatedReq, error: updErr } = await supabase
      .from('correction_requests')
      .update({
        status: decision,
        reviewed_by: req.user.id,
        review_comment: comment,
        reviewed_at: new Date().toISOString()
      })
      .eq('id', id)
      .select()
      .single();

    if (updErr) throw updErr;

    // Log the correction request change
    await supabase.from('audit_log').insert({
      entity_type: 'correction_requests',
      entity_id: id,
      actor_id: req.user.id,
      previous_value: prevRequest,
      new_value: updatedReq
    });

    if (decision === 'Approved') {
      const att = request.attendance;
      let workHours = null;
      const ci = request.requested_check_in || att.check_in_time;
      const co = request.requested_check_out || att.check_out_time;

      if (ci && co) {
        const ms = new Date(co).getTime() - new Date(ci).getTime();
        workHours = parseFloat((ms / (1000 * 60 * 60)).toFixed(2));
      }

      const { data: updatedAtt, error: attUpdErr } = await supabase
        .from('attendance')
        .update({
          check_in_time: ci,
          check_out_time: co,
          work_hours: workHours,
          source: 'Correction',
          last_modified_by: req.user.id,
          last_modified_at: new Date().toISOString()
        })
        .eq('id', att.id)
        .select()
        .single();
        
      if (attUpdErr) throw attUpdErr;

      // Log the attendance change
      await supabase.from('audit_log').insert({
        entity_type: 'attendance',
        entity_id: att.id,
        actor_id: req.user.id,
        previous_value: att,
        new_value: updatedAtt
      });
    }

    // ATT-28: Notify Employee
    const { data: emp } = await supabase.from('employees').select('*').eq('id', request.employee_id).single();
    if (emp) {
      const tpl = correctionResolvedTemplate(emp, decision);
      sendNotification(emp.email, tpl.subject, tpl.body);
    }

    return sendSuccess(res, updatedReq);
  } catch (err) {
    console.error("Review correction error:", err);
    return sendError(res, 'Internal server error', 500);
  }
});

export default router;
