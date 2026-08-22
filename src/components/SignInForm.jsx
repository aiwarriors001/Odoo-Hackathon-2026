import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { supabase } from '../supabaseClient';

export default function SignInForm({ onToggleView }) {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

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

        <div className="input-group">
          <label className="input-label">Password</label>
          <input 
            type={showPassword ? "text" : "password"} 
            className="input-field" 
            placeholder="••••••••" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled={loading}
          />
          <button 
            type="button" 
            className="input-icon password-toggle"
            onClick={() => setShowPassword(!showPassword)}
            disabled={loading}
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
          {loading ? 'Logging in...' : 'Login \u2192'}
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
