import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

export default function SignInForm({ onToggleView }) {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Sign In Attempt:", { email, password });
    // Supabase login will go here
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
        <div className="input-group">
          <label className="input-label">Email Address / Login ID</label>
          <input 
            type="text" 
            className="input-field" 
            placeholder="e.g. OIJODO20220001 or email@company.com" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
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
          />
          <button 
            type="button" 
            className="input-icon password-toggle"
            onClick={() => setShowPassword(!showPassword)}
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

        <button type="submit" className="btn-primary">
          Login &rarr;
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
