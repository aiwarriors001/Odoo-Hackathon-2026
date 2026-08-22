import React, { useState, useEffect } from 'react';
import { Eye, EyeOff, UploadCloud, RefreshCw } from 'lucide-react';
import { generateEmployeeId, generateRandomPassword } from '../utils/idGenerator';

export default function SignUpForm({ onToggleView }) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  const [formData, setFormData] = useState({
    companyName: '',
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });

  const [generatedId, setGeneratedId] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Update generated ID preview when company or name changes
  useEffect(() => {
    if (formData.companyName && formData.name) {
      setGeneratedId(generateEmployeeId(formData.companyName, formData.name));
    } else {
      setGeneratedId('');
    }
  }, [formData.companyName, formData.name]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleGeneratePassword = () => {
    const newPass = generateRandomPassword();
    setFormData({ ...formData, password: newPass, confirmPassword: newPass });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    
    // Final ID generation
    const finalId = generateEmployeeId(formData.companyName, formData.name);
    
    console.log("Creating new employee:", { ...formData, loginId: finalId });
    setSuccessMsg(`Employee Created Successfully! \nLogin ID: ${finalId}`);
    
    // Supabase insert will go here
  };

  return (
    <div className="form-container" style={{ maxWidth: '480px' }}>
      <div className="form-header" style={{ marginBottom: '1.5rem' }}>
        <h2 className="form-title">Onboard Employee</h2>
        <p className="form-subtitle">Add a new team member to the HRMS</p>
      </div>

      {successMsg && (
        <div className="success-box" style={{ whiteSpace: 'pre-line' }}>
          <strong>{successMsg}</strong>
          <p className="text-sm" style={{ marginTop: '0.5rem' }}>Please save these credentials to share with the employee.</p>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label className="input-label">Company Name</label>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <input 
              type="text" 
              name="companyName"
              className="input-field" 
              placeholder="e.g. Odoo India" 
              value={formData.companyName}
              onChange={handleChange}
              required
            />
            <button type="button" className="btn-primary" style={{ width: 'auto', padding: '0.75rem' }} title="Upload Logo">
              <UploadCloud size={20} />
            </button>
          </div>
        </div>

        <div className="input-group">
          <label className="input-label">Employee Name</label>
          <input 
            type="text" 
            name="name"
            className="input-field" 
            placeholder="e.g. John Doe" 
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        {generatedId && (
          <div className="info-box">
            System will generate Login ID: <span className="font-mono">{generatedId}</span>
          </div>
        )}

        <div style={{ display: 'flex', gap: '1rem' }}>
          <div className="input-group" style={{ flex: 1 }}>
            <label className="input-label">Email</label>
            <input 
              type="email" 
              name="email"
              className="input-field" 
              placeholder="john@example.com" 
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="input-group" style={{ flex: 1 }}>
            <label className="input-label">Phone</label>
            <input 
              type="tel" 
              name="phone"
              className="input-field" 
              placeholder="+1 234 567 890" 
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="flex-between">
          <label className="input-label">Password</label>
          <button type="button" onClick={handleGeneratePassword} className="text-primary text-sm flex-between" style={{ gap: '4px', border: 'none', background: 'none', cursor: 'pointer' }}>
            <RefreshCw size={14} /> Auto-Generate
          </button>
        </div>
        <div className="input-group">
          <input 
            type={showPassword ? "text" : "password"} 
            name="password"
            className="input-field" 
            placeholder="Enter or generate password" 
            value={formData.password}
            onChange={handleChange}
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

        <div className="input-group">
          <label className="input-label">Confirm Password</label>
          <input 
            type={showConfirmPassword ? "text" : "password"} 
            name="confirmPassword"
            className="input-field" 
            placeholder="Confirm password" 
            value={formData.confirmPassword}
            onChange={handleChange}
            required
          />
          <button 
            type="button" 
            className="input-icon password-toggle"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
          >
            {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>

        <button type="submit" className="btn-primary" style={{ backgroundColor: 'var(--primary-color)' }}>
          Create Employee Account
        </button>
      </form>

      <div className="footer-text" style={{ marginTop: '1.5rem' }}>
        <p>
          Already have an account? <a href="#" onClick={(e) => { e.preventDefault(); onToggleView(); }} className="text-primary">Sign In</a>
        </p>
      </div>
    </div>
  );
}
