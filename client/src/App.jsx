import { useEffect, useState } from 'react';
import { supabase } from './lib/supabase';
import { Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Layout from './components/Layout';
import AttendanceDashboard from './components/Attendance/AttendanceDashboard';
import AdminRoster from './components/Admin/AttendanceRoster';
import CorrectionQueue from './components/Admin/CorrectionQueue';

function App() {
  const [session, setSession] = useState(null);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) fetchRole(session.user.id);
      else setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session) fetchRole(session.user.id);
      else {
        setRole(null);
        setLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchRole = async (userId) => {
    const { data } = await supabase.from('employees').select('is_hr_admin').eq('id', userId).single();
    if (data) setRole(data.is_hr_admin ? 'ADMIN' : 'EMPLOYEE');
    setLoading(false);
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  if (!session) {
    return <Login />;
  }

  return (
    <>
      <Toaster position="top-right" />
      <Routes>
        <Route path="/" element={<Layout role={role} />}>
          {role === 'ADMIN' ? (
            <>
              <Route index element={<Navigate to="/admin/roster" replace />} />
              <Route path="admin/roster" element={<AdminRoster />} />
              <Route path="admin/corrections" element={<CorrectionQueue />} />
            </>
          ) : (
            <>
              <Route index element={<Navigate to="/attendance" replace />} />
              <Route path="attendance" element={<AttendanceDashboard />} />
            </>
          )}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </>
  );
}

function Login() {
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:3000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, password })
      });
      
      const data = await response.json();
      
      if (!data.success) {
        alert(data.error?.message || data.error || 'Login failed');
        return;
      }

      const { error } = await supabase.auth.setSession(data.data.session);
      if (error) alert(error.message);
    } catch (err) {
      alert('Failed to connect to the server');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <form onSubmit={handleLogin} className="bg-white p-8 rounded-lg shadow-md w-96">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Dayflow HRMS</h2>
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2">User ID</label>
          <input type="text" className="w-full p-2 border rounded" value={userId} onChange={e => setUserId(e.target.value)} required />
        </div>
        <div className="mb-6">
          <label className="block text-gray-700 text-sm font-bold mb-2">Password</label>
          <input type="password" className="w-full p-2 border rounded" value={password} onChange={e => setPassword(e.target.value)} required />
        </div>
        <button type="submit" className="w-full bg-blue-500 text-white font-bold py-2 px-4 rounded hover:bg-blue-600 transition-colors">
          Log In
        </button>
      </form>
    </div>
  );
}

export default App;
