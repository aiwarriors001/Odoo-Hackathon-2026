import { Outlet, Link, useLocation } from 'react-router-dom';
import { supabase } from '../lib/supabase';

export default function Layout({ role }) {
  const location = useLocation();

  const tabs = role === 'ADMIN' 
    ? [
        { name: 'Employees', path: '/admin/employees' },
        { name: 'Attendance', path: '/admin/roster' },
        { name: 'Time Off', path: '/admin/time-off' }
      ]
    : [
        { name: 'Employees', path: '/employees' },
        { name: 'Attendance', path: '/attendance' },
        { name: 'Time Off', path: '/time-off' }
      ];

  return (
    <div className="min-h-screen bg-[#111111] text-gray-100 flex flex-col font-sans">
      <header className="border-b border-gray-800 bg-[#161616] sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-14 items-center">
            <div className="flex items-center space-x-8">
              <span className="text-sm font-semibold text-gray-200">Company Logo</span>
              <nav className="hidden md:flex space-x-2">
                {tabs.map(tab => (
                  <Link
                    key={tab.name}
                    to={tab.path}
                    className={`px-4 py-2 text-sm font-medium border-b-2 ${
                      location.pathname.startsWith(tab.path)
                        ? 'border-blue-500 text-blue-400 bg-blue-900/20'
                        : 'border-transparent text-gray-400 hover:text-gray-200'
                    }`}
                  >
                    {tab.name}
                  </Link>
                ))}
              </nav>
            </div>
            <div className="flex items-center space-x-4">
              <div className="h-8 w-8 rounded-full bg-red-400 flex items-center justify-center cursor-pointer">
                {/* Profile placeholder */}
              </div>
              <button onClick={() => supabase.auth.signOut()} className="text-xs text-gray-500 hover:text-gray-300">
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </header>
      <main className="flex-1 w-full mx-auto p-4 sm:p-6 lg:p-8">
        <Outlet />
      </main>
    </div>
  );
}
