import React, { useState } from 'react';
import { supabase } from '../supabaseClient';
import { HR_DEFAULT_CREDENTIALS } from '../config/defaultCredentials';
import { ShieldCheck, Loader2 } from 'lucide-react';

/**
 * One-time setup component: creates the default HR Admin account in Supabase.
 * Shows only if the HR admin does not yet exist.
 */
export default function HRAdminSetup({ onSetupComplete }) {
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  const [message, setMessage] = useState('');

  const handleSetup = async () => {
    setStatus('loading');
    setMessage('');

    try {
      // Try to sign up the HR admin account
      const { data, error } = await supabase.auth.signUp({
        email: HR_DEFAULT_CREDENTIALS.loginId,
        password: HR_DEFAULT_CREDENTIALS.password,
        options: {
          data: { role: 'hr_admin' }
        }
      });

      if (error) {
        // If user already exists Supabase returns a specific error
        if (error.message.toLowerCase().includes('already registered') || 
            error.message.toLowerCase().includes('already exists') ||
            error.message.toLowerCase().includes('user already registered')) {
          setStatus('success');
          setMessage('HR Admin account already exists. You can log in now.');
          setTimeout(() => onSetupComplete?.(), 1500);
          return;
        }
        throw error;
      }

      if (data?.user) {
        // Also insert into employees table as HR Admin
        const { error: dbError } = await supabase
          .from('employees')
          .upsert([{
            id: data.user.id,
            login_id: 'HR-ADMIN-001',
            company_name: 'Odoo',
            employee_name: 'HR Administrator',
            email: HR_DEFAULT_CREDENTIALS.loginId,
            phone: '',
            password: HR_DEFAULT_CREDENTIALS.password,
          }], { onConflict: 'email' });

        if (dbError) console.warn('DB insert warning:', dbError.message);
      }

      setStatus('success');
      setMessage('HR Admin account created! You can now log in with the default credentials.');
      setTimeout(() => onSetupComplete?.(), 2000);

    } catch (err) {
      setStatus('error');
      setMessage(err.message);
    }
  };

  return (
    <div style={{
      background: 'linear-gradient(135deg, #fefce8, #fef9c3)',
      border: '1px solid #fde68a',
      borderRadius: '12px',
      padding: '1rem 1.25rem',
      marginBottom: '1.25rem',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
        <ShieldCheck size={16} color="#92400e" />
        <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#92400e' }}>
          First-time Setup
        </span>
      </div>
      <p style={{ fontSize: '0.72rem', color: '#78350f', marginBottom: '0.75rem', lineHeight: 1.5 }}>
        No HR Admin account found. Click below to create the default HR Admin account.
      </p>

      {message && (
        <p style={{
          fontSize: '0.72rem',
          color: status === 'error' ? '#991b1b' : '#166534',
          marginBottom: '0.5rem',
          fontWeight: 500,
        }}>
          {message}
        </p>
      )}

      <button
        type="button"
        onClick={handleSetup}
        disabled={status === 'loading' || status === 'success'}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          padding: '0.5rem 1rem',
          background: status === 'success' ? '#16a34a' : '#d97706',
          color: '#fff',
          border: 'none',
          borderRadius: '8px',
          fontSize: '0.75rem',
          fontWeight: 600,
          cursor: status === 'loading' || status === 'success' ? 'not-allowed' : 'pointer',
          transition: 'background 0.2s',
          opacity: status === 'loading' ? 0.8 : 1,
        }}
      >
        {status === 'loading' ? (
          <><Loader2 size={13} style={{ animation: 'spin 1s linear infinite' }} /> Creating...</>
        ) : status === 'success' ? (
          <>✓ Done</>
        ) : (
          <><ShieldCheck size={13} /> Create HR Admin Account</>
        )}
      </button>
    </div>
  );
}
