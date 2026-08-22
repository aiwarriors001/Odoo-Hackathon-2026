import express from 'express';
import { z } from 'zod';
import { supabase } from '../config/supabase.js';
import { sendSuccess, sendError } from '../utils/response.js';
import { requireAuth, requireRole } from '../middleware/auth.js';

const router = express.Router();

const validateBody = (schema) => (req, res, next) => {
  try {
    req.body = schema.parse(req.body);
    next();
  } catch (error) {
    return sendError(res, error.errors.map(e => e.message).join(', '), 400);
  }
};

router.post('/:id/lock', requireAuth, requireRole('ADMIN'), async (req, res) => {
  try {
    const { id } = req.params;
    const { data, error } = await supabase
      .from('pay_periods')
      .update({
        locked: true,
        locked_by: req.user.id,
        locked_at: new Date().toISOString()
      })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return sendSuccess(res, data);
  } catch (err) {
    return sendError(res, 'Internal server error', 500);
  }
});

const reopenSchema = z.object({
  reason: z.string().min(1, "Reason is required")
});

router.post('/:id/reopen', requireAuth, requireRole('ADMIN'), validateBody(reopenSchema), async (req, res) => {
  try {
    const { id } = req.params;
    const { reason } = req.body;

    const { data: existing } = await supabase.from('pay_periods').select('*').eq('id', id).single();
    if (!existing) return sendError(res, 'Pay period not found', 404);

    const { data, error } = await supabase
      .from('pay_periods')
      .update({
        locked: false,
        reopen_reason: reason,
        locked_by: null
      })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;

    await supabase.from('audit_log').insert({
      entity_type: 'pay_periods',
      entity_id: id,
      actor_id: req.user.id,
      previous_value: existing,
      new_value: data
    });

    return sendSuccess(res, data);
  } catch (err) {
    return sendError(res, 'Internal server error', 500);
  }
});

export default router;
