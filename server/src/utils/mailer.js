import nodemailer from 'nodemailer';
import { supabase } from '../config/supabase.js';

// Setup basic transporter (stub for now, configure with real SMTP credentials in production)
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.ethereal.email',
  port: process.env.SMTP_PORT || 587,
  auth: {
    user: process.env.SMTP_USER || 'ethereal_user',
    pass: process.env.SMTP_PASS || 'ethereal_pass'
  }
});

export const sendNotification = async (recipientEmail, subject, body) => {
  try {
    // Attempt sending
    await transporter.sendMail({
      from: '"Dayflow HRMS" <no-reply@dayflow.hr>',
      to: recipientEmail,
      subject,
      text: body
    });

    // Log success
    await supabase.from('notification_log').insert({
      recipient_email: recipientEmail,
      subject,
      status: 'Success'
    });
  } catch (error) {
    console.error("Failed to send notification:", error);
    
    // Log failure
    try {
      await supabase.from('notification_log').insert({
        recipient_email: recipientEmail,
        subject,
        status: 'Failed',
        error_message: error.message
      });
    } catch (logErr) {
      console.error("Failed to write to notification_log:", logErr);
    }
  }
};
