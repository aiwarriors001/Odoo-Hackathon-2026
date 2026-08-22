import { supabase } from '../config/supabase.js';
import { sendError } from '../utils/response.js';

export const checkPayPeriodLock = async (req, res, next) => {
  // Find the target date from the request
  // Check-in/out: date is today (UTC)
  // Override / Correction: date is usually passed in body as `date` or derived
  
  let targetDate = req.body.date;
  if (!targetDate) {
    // default to today UTC if not provided
    targetDate = new Date().toISOString().split('T')[0];
  }

  try {
    // Look up if this date falls into any locked pay period
    const { data: periods, error } = await supabase
      .from('pay_periods')
      .select('id')
      .eq('locked', true)
      .lte('start_date', targetDate)
      .gte('end_date', targetDate)
      .limit(1);

    if (error) {
      console.error("Error checking pay period lock:", error);
      return sendError(res, 'Internal server error checking pay period status', 500);
    }

    if (periods && periods.length > 0) {
      return sendError(res, 'Locked - The target date falls inside a locked pay period', 423);
    }

    next();
  } catch (err) {
    console.error("checkPayPeriodLock error:", err);
    return sendError(res, 'Internal server error', 500);
  }
};
