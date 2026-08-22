import React, { useState, useEffect } from 'react';
import { Eye, EyeOff, KeyRound } from 'lucide-react';
import { supabase } from '../supabaseClient';
import { HR_DEFAULT_CREDENTIALS } from '../config/defaultCredentials';
import HRAdminSetup from './HRAdminSetup';

export default function SignInForm({ onToggleView }) {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [hrAdminExists, setHrAdminExists] = useState(true); // assume exists until checked

  // Check if HR admin account exists in the employees table
  useEffect(() => {
    const checkHRAdmin = async () => {
      const { data } = await supabase
        .from('employees')
        .select('email')
        .eq('email', HR_DEFAULT_CREDENTIALS.loginId)
        .maybeSingle();
      setHrAdminExists(!!data);
    };
    checkHRAdmin();
  }, []);

  // Auto-fill default HR credentials
  const handleUseDefaultCredentials = () => {
    setEmail(HR_DEFAULT_CREDENTIALS.loginId);
    setPassword(HR_DEFAULT_CREDENTIALS.password);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    
    let loginEmail = email;

    try {
      // If user entered Login ID (no @ symbol), try to find the email
      if (!email.includes('@')) {
        const { data, error } = await supabase
          .from('employees')
          .select('email')
          .eq('login_id', email)
          .single();
          
        if (error || !data) {
          throw new Error('Invalid Login ID or user not found.');
        }
        loginEmail = data.email;
      }

      const { data, error } = await supabase.auth.signInWithPassword({
        email: loginEmail,
        password: password,
      });

      if (error) throw error;
      
      alert('Successfully logged in!');
      console.log('User data:', data);
      
    } catch (error) {
      setErrorMsg(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <div className="logo-header">
        <div className="logo-icon"></div>
      </div>
      
      <div className="form-header">
        <h2 className="form-title">Welcome Back !</h2>
        <p className="form-subtitle">Please enter your details</p>
      </div>

      {/* First-time setup: create HR Admin if not found */}
      {!hrAdminExists && (
        <HRAdminSetup onSetupComplete={() => setHrAdminExists(true)} />
      )}

      {/* Default HR Credentials Banner (shown only when admin exists) */}
      {hrAdminExists && (
        <div
          style={{
            background: 'linear-gradient(135deg, #f0f9ff, #e0f2fe)',
            border: '1px solid #bae6fd',
            borderRadius: '10px',
            padding: '0.75rem 1rem',
            marginBottom: '1.25rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
          }}
        >
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: '0.72rem', fontWeight: 600, color: '#0369a1', marginBottom: '2px' }}>
              🔑 Default HR Admin Credentials
            </p>
            <p style={{ fontSize: '0.7rem', color: '#0c4a6e', fontFamily: 'monospace', lineHeight: 1.6 }}>
              ID: <strong>{HR_DEFAULT_CREDENTIALS.loginId}</strong><br />
              PW: <strong>{HR_DEFAULT_CREDENTIALS.password}</strong>
            </p>
          </div>
          <button
            type="button"
            onClick={handleUseDefaultCredentials}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
              padding: '0.45rem 0.85rem',
              background: '#0ea5e9',
              color: '#fff',
              border: 'none',
              borderRadius: '8px',
              fontSize: '0.72rem',
              fontWeight: 600,
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              transition: 'background 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = '#0284c7'}
            onMouseLeave={e => e.currentTarget.style.background = '#0ea5e9'}
          >
            <KeyRound size={13} /> Use
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        {errorMsg && (
          <div className="info-box" style={{ backgroundColor: '#FEF2F2', borderColor: '#FCA5A5', color: '#991B1B' }}>
            {errorMsg}
          </div>
        )}

        <div className="input-group">
          <label className="input-label">Email Address / Login ID</label>
          <input 
            type="text" 
            className="input-field" 
            placeholder="e.g. OIJODO20220001 or email@company.com" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={loading}
          />
        </div>

        <div className="input-group" style={{ position: 'relative' }}>
          <label className="input-label">Password</label>
          <input 
            type={showPassword ? "text" : "password"} 
            className="input-field" 
            placeholder="••••••••" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled={loading}
            style={{ paddingRight: '2.75rem' }}
          />
          <button 
            type="button" 
            onClick={() => setShowPassword(!showPassword)}
            disabled={loading}
            style={{
              position: 'absolute',
              right: '0.75rem',
              bottom: '0.75rem',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--text-secondary, #6b7280)',
              display: 'flex',
              alignItems: 'center',
              padding: '0',
            }}
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>

        <div className="flex-between" style={{ marginBottom: '1.5rem' }}>
          <label className="checkbox-group">
            <input type="checkbox" className="checkbox" />
            <span className="text-sm text-secondary">Remember me</span>
          </label>
          <a href="#" className="text-primary text-sm">Forgot Password?</a>
        </div>

        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? 'Logging in...' : 'Login →'}
        </button>
      </form>

      <div className="footer-text">
        <p>By creating an account, you agree to our <a href="#" className="text-primary">Terms of Service</a> and <a href="#" className="text-primary">Privacy Policy</a></p>
        <p style={{ marginTop: '1rem' }}>
          Don't have an account? <a href="#" onClick={(e) => { e.preventDefault(); onToggleView(); }} className="text-primary">Sign Up (HR Admin)</a>
        </p>
      </div>
    </div>
  );
}
