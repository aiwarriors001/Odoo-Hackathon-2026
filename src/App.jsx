import React, { useState, useEffect } from 'react';
import SignInForm from './components/SignInForm';
import SignUpForm from './components/SignUpForm';
import HRDashboard from './components/dashboard/HRDashboard';
import EmployeeDashboard from './components/dashboard/EmployeeDashboard';
import { supabase } from './supabaseClient';

function App() {
  const [session, setSession]     = useState(null);
  const [employee, setEmployee]   = useState(null);
  const [loading, setLoading]     = useState(true);
  const [currentView, setCurrentView] = useState('signin');

  // Fetch employee record (including role) for the logged-in user
  const fetchEmployee = async (userId) => {
    const { data, error } = await supabase
      .from('employees')
      .select('*')
      .eq('id', userId)
      .maybeSingle();
    if (error) console.error('Employee fetch error:', error.message);
    setEmployee(data || null);
  };

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session?.user) fetchEmployee(session.user.id).finally(() => setLoading(false));
      else setLoading(false);
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session?.user) {
        fetchEmployee(session.user.id);
      } else {
        setEmployee(null);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setSession(null);
    setEmployee(null);
    setCurrentView('signin');
  };

  const toggleView = () => setCurrentView(v => v === 'signin' ? 'signup' : 'signin');

  // ── Loading spinner ──────────────────────────────────────
  if (loading) {
    return (
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        minHeight: '100vh', flexDirection: 'column', gap: '1rem',
        background: '#F8F9FA', fontFamily: 'Outfit, sans-serif',
      }}>
        <div style={{
          width: 42, height: 42, border: '4px solid #E5E7EB',
          borderTopColor: '#F05A28', borderRadius: '50%',
          animation: 'spin 0.8s linear infinite',
        }} />
        <p style={{ color: '#6B7280', fontSize: '0.9rem' }}>Loading HRMS...</p>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  // ── Authenticated ────────────────────────────────────────
  if (session && employee) {
    return employee.role === 'hr_admin'
      ? <HRDashboard employee={employee} onLogout={handleLogout} />
      : <EmployeeDashboard employee={employee} onLogout={handleLogout} />;
  }

  // ── Authenticated but employee record not yet loaded ─────
  if (session && !employee) {
    return (
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        minHeight: '100vh', flexDirection: 'column', gap: '0.75rem',
        background: '#F8F9FA', fontFamily: 'Outfit, sans-serif',
      }}>
        <p style={{ fontSize: '2rem' }}>⚠️</p>
        <p style={{ fontWeight: 600, color: '#1A1A1A' }}>Account not linked to employee record</p>
        <p style={{ color: '#6B7280', fontSize: '0.85rem', textAlign: 'center', maxWidth: '360px' }}>
          Your account exists in Supabase Auth but has no matching employee record.<br />
          Please ask your HR Admin to onboard you via the Sign Up form.
        </p>
        <button onClick={handleLogout} style={{
          marginTop: '0.5rem', padding: '0.6rem 1.5rem', background: '#F05A28',
          color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer',
          fontFamily: 'inherit', fontWeight: 600,
        }}>
          Back to Login
        </button>
      </div>
    );
  }

  // ── Not Authenticated ─────────────────────────────────────
  return (
    <div className="app-container">
      {/* Left Pane */}
      <div className="pane-left">
        <div className="illustration-container">
          <img src="/illustration.jpg" alt="HR Onboarding" className="illustration-img" />
        </div>
        <div className="marketing-text">
          <h1 className="marketing-title">Onboarding New Talent with Digital HRMS</h1>
          <p className="marketing-subtitle">
            Everything you need in an easily customizable dashboard to manage your employees efficiently.
          </p>
        </div>
      </div>

      {/* Right Pane */}
      <div className="pane-right">
        {currentView === 'signin'
          ? <SignInForm onToggleView={toggleView} />
          : <SignUpForm onToggleView={toggleView} />}
      </div>
    </div>
  );
}

export default App;
