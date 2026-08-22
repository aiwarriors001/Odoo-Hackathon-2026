import React, { useState, useEffect, useRef } from 'react';
import { Eye, EyeOff, UploadCloud, RefreshCw } from 'lucide-react';
import { generateEmployeeId, generateRandomPassword } from '../utils/idGenerator';
import { supabase } from '../supabaseClient';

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
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);
  
  const [logoFile, setLogoFile] = useState(null);
  const fileInputRef = useRef(null);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setLogoFile(file);
    }
  };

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setErrorMsg("Passwords do not match");
      return;
    }
    
    setLoading(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      // 1. Check if employee already exists by email
      const { data: existingEmployee, error: searchError } = await supabase
        .from('employees')
        .select('email')
        .eq('email', formData.email)
        .maybeSingle();
        
      if (existingEmployee) {
        throw new Error("An employee with this email already exists. Cannot create duplicate.");
      }

      // 2. Get next serial number
      const { count, error: countError } = await supabase
        .from('employees')
        .select('*', { count: 'exact', head: true });
        
      if (countError) throw countError;
      
      const serialNumber = (count || 0) + 1;
      const finalId = generateEmployeeId(formData.companyName, formData.name, serialNumber);

      // 3. Sign up user in Auth
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
      });

      if (authError) throw authError;

      const userId = authData.user?.id;
      if (!userId) throw new Error("User creation failed, no ID returned.");

      // 4. Insert into public.employees (Storing password as requested for verification)
      const { error: dbError } = await supabase
        .from('employees')
        .insert([
          {
            id: userId,
            login_id: finalId,
            company_name: formData.companyName,
            employee_name: formData.name,
            email: formData.email,
            phone: formData.phone,
            password: formData.password, // Storing generated password as requested
            role: 'employee',
          }
        ]);

      if (dbError) throw dbError;
      
      console.log("Created new employee:", { ...formData, loginId: finalId });
      setSuccessMsg(`Employee Created Successfully!\nLogin ID: ${finalId}\nPassword: ${formData.password}`);
      
      // Clear form except company name
      setFormData({
        ...formData,
        name: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: ''
      });

    } catch (error) {
      console.error(error);
      setErrorMsg(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container" style={{ maxWidth: '480px' }}>
      <div className="form-header" style={{ marginBottom: '1.5rem' }}>
        <h2 className="form-title">Onboard Employee</h2>
        <p className="form-subtitle">Add a new team member to the HRMS</p>
      </div>

      {errorMsg && (
        <div className="info-box" style={{ backgroundColor: '#FEF2F2', borderColor: '#FCA5A5', color: '#991B1B' }}>
          {errorMsg}
        </div>
      )}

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
            <input 
              type="file" 
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              style={{ display: 'none' }}
            />
            <button 
              type="button" 
              className="btn-primary" 
              style={{ width: 'auto', padding: '0.75rem', backgroundColor: logoFile ? 'var(--success-color)' : '' }} 
              title="Upload Logo"
              onClick={handleUploadClick}
            >
              <UploadCloud size={20} />
            </button>
          </div>
          {logoFile && (
            <div className="text-sm text-secondary" style={{ marginTop: '4px' }}>
              Logo selected: {logoFile.name}
            </div>
          )}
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
        <div className="input-group" style={{ position: 'relative' }}>
          <input 
            type={showPassword ? "text" : "password"} 
            name="password"
            className="input-field" 
            placeholder="Enter or generate password" 
            value={formData.password}
            onChange={handleChange}
            required
            style={{ paddingRight: '2.75rem' }}
          />
          <button 
            type="button" 
            onClick={() => setShowPassword(!showPassword)}
            style={{
              position: 'absolute',
              right: '0.75rem',
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--text-secondary, #6b7280)',
              display: 'flex',
              alignItems: 'center',
              padding: '0'
            }}
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>

        <div className="input-group">
          <label className="input-label">Confirm Password</label>
          <div style={{ position: 'relative' }}>
            <input 
              type={showConfirmPassword ? "text" : "password"} 
              name="confirmPassword"
              className="input-field" 
              placeholder="Confirm password" 
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              style={{ paddingRight: '2.75rem' }}
            />
            <button 
              type="button" 
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              style={{
                position: 'absolute',
                right: '0.75rem',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: 'var(--text-secondary, #6b7280)',
                display: 'flex',
                alignItems: 'center',
                padding: '0'
              }}
            >
              {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
        </div>

        <button type="submit" className="btn-primary" style={{ backgroundColor: 'var(--primary-color)' }} disabled={loading}>
          {loading ? 'Creating Account...' : 'Create Employee Account'}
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
