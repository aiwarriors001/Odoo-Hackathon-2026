export const missingCheckOutTemplate = (employee) => ({
  subject: 'Dayflow: Missing Check-Out Reminder',
  body: `Hello ${employee.full_name},\n\nWe noticed you checked in today but haven't checked out yet. Your attendance status is currently marked as 'Incomplete'. Please log into Dayflow to correct your attendance record or request a correction.\n\nThank you,\nDayflow HR`
});

export const correctionResolvedTemplate = (employee, decision) => ({
  subject: `Dayflow: Correction Request ${decision}`,
  body: `Hello ${employee.full_name},\n\nYour recent attendance correction request has been ${decision.toLowerCase()} by an administrator.\n\nThank you,\nDayflow HR`
});

export const newCorrectionAdminTemplate = (employee, date) => ({
  subject: `Dayflow: New Correction Request from ${employee.full_name}`,
  body: `Hello Admin,\n\n${employee.full_name} has submitted a new attendance correction request for ${date}. Please log into the Dayflow Admin Dashboard to review and approve/reject it.\n\nThank you,\nDayflow System`
});
