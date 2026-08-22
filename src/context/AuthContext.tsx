import React, { createContext, useContext, useState, useEffect } from 'react';
import { AuthUser, UserRole } from '../types/auth';
import { INITIAL_EMPLOYEES } from '../data/mockData';

interface AuthContextType {
  currentUser: AuthUser;
  role: UserRole;
  isAdmin: boolean;
  switchRole: (role: UserRole) => void;
  switchUserToEmployee: (employeeId: string) => void;
  logout: () => void;
}

const DEFAULT_USER: AuthUser = {
  id: INITIAL_EMPLOYEES[0].id,
  employeeId: INITIAL_EMPLOYEES[0].employeeId,
  name: INITIAL_EMPLOYEES[0].name,
  email: INITIAL_EMPLOYEES[0].email,
  role: 'employee',
  avatarUrl: INITIAL_EMPLOYEES[0].avatarUrl,
  jobPosition: INITIAL_EMPLOYEES[0].jobPosition,
  department: INITIAL_EMPLOYEES[0].department,
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<AuthUser>(() => {
    const saved = localStorage.getItem('dayflow_auth_user');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return DEFAULT_USER;
      }
    }
    return DEFAULT_USER;
  });

  useEffect(() => {
    localStorage.setItem('dayflow_auth_user', JSON.stringify(currentUser));
  }, [currentUser]);

  const switchRole = (newRole: UserRole) => {
    if (newRole === 'admin') {
      const adminEmp = INITIAL_EMPLOYEES.find(e => e.role === 'admin') || INITIAL_EMPLOYEES[1];
      setCurrentUser({
        id: adminEmp.id,
        employeeId: adminEmp.employeeId,
        name: adminEmp.name,
        email: adminEmp.email,
        role: 'admin',
        avatarUrl: adminEmp.avatarUrl,
        jobPosition: adminEmp.jobPosition,
        department: adminEmp.department,
      });
    } else {
      const regularEmp = INITIAL_EMPLOYEES[0];
      setCurrentUser({
        id: regularEmp.id,
        employeeId: regularEmp.employeeId,
        name: regularEmp.name,
        email: regularEmp.email,
        role: 'employee',
        avatarUrl: regularEmp.avatarUrl,
        jobPosition: regularEmp.jobPosition,
        department: regularEmp.department,
      });
    }
  };

  const switchUserToEmployee = (employeeId: string) => {
    const target = INITIAL_EMPLOYEES.find(e => e.employeeId === employeeId);
    if (target) {
      setCurrentUser({
        id: target.id,
        employeeId: target.employeeId,
        name: target.name,
        email: target.email,
        role: target.role,
        avatarUrl: target.avatarUrl,
        jobPosition: target.jobPosition,
        department: target.department,
      });
    }
  };

  const logout = () => {
    // Reset to default demo state
    switchRole(currentUser.role === 'admin' ? 'employee' : 'admin');
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        role: currentUser.role,
        isAdmin: currentUser.role === 'admin',
        switchRole,
        switchUserToEmployee,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
