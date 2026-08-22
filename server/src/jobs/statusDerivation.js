import { supabase } from '../config/supabase.js';
import { sendNotification } from '../utils/mailer.js';
import { missingCheckOutTemplate } from '../utils/templates.js';
import cron from 'node-cron';

export const runDerivationForDate = async (targetDate) => {
  // Fetch all incomplete attendance rows or missing rows for the date
  // Since we want to check employees without attendance, we need all employees.
  const { data: employees, error: empErr } = await supabase.from('employees').select('*');
  if (empErr) {
    console.error("Error fetching employees:", empErr);
    return;
  }

  // Fetch all attendance for the target date
  const { data: attendances, error: attErr } = await supabase
    .from('attendance')
    .select('*')
    .eq('date', targetDate);
    
  if (attErr) {
    console.error("Error fetching attendance:", attErr);
    return;
  }

  // Fetch all approved leaves covering this date
  const { data: leaves, error: leaveErr } = await supabase
    .from('leave_requests')
    .select('*')
    .eq('status', 'Approved')
    .lte('start_date', targetDate)
    .gte('end_date', targetDate);
    
  if (leaveErr) {
    console.error("Error fetching leaves:", leaveErr);
    return;
  }

  const attendanceMap = new Map(attendances.map(a => [a.employee_id, a]));
  const leaveMap = new Map(leaves.map(l => [l.employee_id, l]));

  for (const emp of employees) {
    const att = attendanceMap.get(emp.id);
    const leave = leaveMap.get(emp.id);

    // Skip if admin overrode or leave-sync handled it (though leave-sync is DB level)
    if (att && ['Admin-Override', 'Leave-Sync'].includes(att.source)) {
      continue;
    }

    let status = null;
    let extraHours = 0;
    let workHours = att ? att.work_hours : null;

    if (att && att.check_in_time && !att.check_out_time) {
      status = 'Incomplete';
      // ATT-27: Fire missing check-out reminder
      if (att.status !== 'Incomplete') {
        const tpl = missingCheckOutTemplate(emp);
        sendNotification(emp.email, tpl.subject, tpl.body);
      }
    } else if (!att || (!att.check_in_time)) {
      if (leave) {
        status = leave.is_half_day ? 'Half-day' : 'Leave';
      } else {
        status = 'Absent';
      }
    } else {
      // Normal compute
      if (workHours >= emp.full_day_hours) {
        status = 'Present';
      } else if (workHours >= emp.half_day_min_hours) {
        status = 'Half-day';
      } else {
        status = 'Absent'; // or something else, PRD didn't specify < half day precisely. Usually Absent or Half-day. Let's say Absent.
      }

      // Check if late
      // shift_start is time '09:00', grace is 15 mins.
      const checkInLocalTime = new Date(att.check_in_time).toLocaleTimeString('en-US', { hour12: false, timeZone: 'UTC' }); 
      // Comparing time strings directly is tricky, let's simplify for now or parse.
      // E.g. shift_start '09:00:00' -> '09:15:00'
      const shiftParts = emp.shift_start.split(':');
      const shiftMinutes = parseInt(shiftParts[0]) * 60 + parseInt(shiftParts[1]);
      const checkInDate = new Date(att.check_in_time);
      const checkInMinutes = checkInDate.getUTCHours() * 60 + checkInDate.getUTCMinutes(); // Assuming server stores in UTC and shifts are in UTC for simplicity.
      
      if (checkInMinutes > shiftMinutes + emp.grace_period_minutes && status === 'Present') {
        status = 'Late';
      }

      extraHours = Math.max(0, workHours - emp.full_day_hours);
    }

    // Upsert the derived status
    await supabase.from('attendance').upsert({
      employee_id: emp.id,
      date: targetDate,
      status: status,
      extra_hours: extraHours,
      source: (att && att.source) || 'System', // preserve source if exists
      check_in_time: att?.check_in_time,
      check_out_time: att?.check_out_time,
      work_hours: workHours
    }, { onConflict: 'employee_id, date' });
  }
};

// Scheduled job (runs daily at midnight UTC as an example)
// In a real system, you'd calculate shift_end + grace for EACH employee.
// For simplicity here, we'll run it every hour to sweep.
cron.schedule('0 * * * *', async () => {
  console.log("Running Status Derivation Job...");
  const today = new Date().toISOString().split('T')[0];
  await runDerivationForDate(today);
});
