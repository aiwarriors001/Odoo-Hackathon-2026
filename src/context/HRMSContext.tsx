import React, { createContext, useContext, useState, useEffect } from 'react';
import { Employee, WorkStatus, EmployeeProfileDetails } from '../types/employee';
import { AttendanceRecord, TodayAttendanceState } from '../types/attendance';
import { LeaveRequest, LeaveQuota } from '../types/leave';
import { ActivityNotification } from '../types/notification';
import {
  INITIAL_EMPLOYEES,
  INITIAL_ATTENDANCE_RECORDS,
  INITIAL_LEAVE_REQUESTS,
  INITIAL_LEAVE_QUOTAS,
  INITIAL_NOTIFICATIONS,
} from '../data/mockData';
import { useAuth } from './AuthContext';
import { formatTime12Hour, calculateHoursWorked } from '../utils/dateUtils';
import { calculateSalaryStructure } from '../utils/salaryCalculator';

export type ActiveTab = 'employees' | 'attendance' | 'timeoff' | 'profile';

interface HRMSContextType {
  employees: Employee[];
  attendanceRecords: AttendanceRecord[];
  leaveRequests: LeaveRequest[];
  leaveQuotas: Record<string, LeaveQuota>;
  notifications: ActivityNotification[];
  todayAttendance: TodayAttendanceState;
  selectedEmployee: Employee | null;
  activeTab: ActiveTab;
  searchQuery: string;
  departmentFilter: string;
  statusFilter: string;
  setActiveTab: (tab: ActiveTab) => void;
  setSelectedEmployee: (employee: Employee | null) => void;
  setSearchQuery: (query: string) => void;
  setDepartmentFilter: (dept: string) => void;
  setStatusFilter: (status: string) => void;
  checkIn: () => void;
  checkOut: () => void;
  applyLeave: (leaveData: {
    leaveType: 'Paid' | 'Sick' | 'Unpaid';
    startDate: string;
    endDate: string;
    daysCount: number;
    remarks: string;
  }) => void;
  approveLeave: (leaveId: string, comment?: string) => void;
  rejectLeave: (leaveId: string, comment?: string) => void;
  addNewEmployee: (data: Partial<Employee>) => void;
  updateEmployeeSalary: (employeeId: string, monthlyWage: number) => void;
  updateEmployeeProfile: (employeeId: string, details: Partial<EmployeeProfileDetails>) => void;
  markNotificationRead: (id: string) => void;
}

const HRMSContext = createContext<HRMSContextType | undefined>(undefined);

export const HRMSProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentUser } = useAuth();

  const [employees, setEmployees] = useState<Employee[]>(() => {
    const saved = localStorage.getItem('dayflow_employees');
    return saved ? JSON.parse(saved) : INITIAL_EMPLOYEES;
  });

  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>(() => {
    const saved = localStorage.getItem('dayflow_attendance');
    return saved ? JSON.parse(saved) : INITIAL_ATTENDANCE_RECORDS;
  });

  const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>(() => {
    const saved = localStorage.getItem('dayflow_leaves');
    return saved ? JSON.parse(saved) : INITIAL_LEAVE_REQUESTS;
  });

  const [leaveQuotas, setLeaveQuotas] = useState<Record<string, LeaveQuota>>(() => {
    const saved = localStorage.getItem('dayflow_quotas');
    return saved ? JSON.parse(saved) : INITIAL_LEAVE_QUOTAS;
  });

  const [notifications, setNotifications] = useState<ActivityNotification[]>(() => {
    const saved = localStorage.getItem('dayflow_notifications');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [todayAttendance, setTodayAttendance] = useState<TodayAttendanceState>(() => {
    const saved = localStorage.getItem(`dayflow_today_att_${currentUser.employeeId}`);
    return saved
      ? JSON.parse(saved)
      : { isCheckedIn: true, checkInTime: '09:15 AM', elapsedSeconds: 8400 };
  });

  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [activeTab, setActiveTab] = useState<ActiveTab>('employees');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [departmentFilter, setDepartmentFilter] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<string>('All');

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('dayflow_employees', JSON.stringify(employees));
  }, [employees]);

  useEffect(() => {
    localStorage.setItem('dayflow_attendance', JSON.stringify(attendanceRecords));
  }, [attendanceRecords]);

  useEffect(() => {
    localStorage.setItem('dayflow_leaves', JSON.stringify(leaveRequests));
  }, [leaveRequests]);

  useEffect(() => {
    localStorage.setItem('dayflow_quotas', JSON.stringify(leaveQuotas));
  }, [leaveQuotas]);

  useEffect(() => {
    localStorage.setItem('dayflow_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem(
      `dayflow_today_att_${currentUser.employeeId}`,
      JSON.stringify(todayAttendance)
    );
  }, [todayAttendance, currentUser.employeeId]);

  // Live timer when checked in
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (todayAttendance.isCheckedIn) {
      interval = setInterval(() => {
        setTodayAttendance(prev => ({
          ...prev,
          elapsedSeconds: prev.elapsedSeconds + 1,
        }));
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [todayAttendance.isCheckedIn]);

  // Sync today's attendance state when switching users
  useEffect(() => {
    const saved = localStorage.getItem(`dayflow_today_att_${currentUser.employeeId}`);
    if (saved) {
      setTodayAttendance(JSON.parse(saved));
    } else {
      const isPunched = currentUser.role === 'admin' || currentUser.employeeId === 'DF-1001';
      setTodayAttendance({
        isCheckedIn: isPunched,
        checkInTime: isPunched ? '09:00 AM' : undefined,
        elapsedSeconds: isPunched ? 7200 : 0,
      });
    }
  }, [currentUser.employeeId]);

  // Handlers
  const checkIn = () => {
    if (todayAttendance.isCheckedIn) return;
    const timeStr = formatTime12Hour();
    const todayStr = new Date().toISOString().split('T')[0];

    setTodayAttendance({
      isCheckedIn: true,
      checkInTime: timeStr,
      elapsedSeconds: 0,
    });

    // Update employee status to 'present'
    setEmployees(prev =>
      prev.map(emp =>
        emp.employeeId === currentUser.employeeId ? { ...emp, status: 'present' } : emp
      )
    );

    // Record attendance
    const newRecord: AttendanceRecord = {
      id: `att-${Date.now()}`,
      employeeId: currentUser.employeeId,
      employeeName: currentUser.name,
      date: todayStr,
      checkIn: timeStr,
      status: 'present',
      workHours: '00:01',
      extraHours: '00:00',
    };
    setAttendanceRecords(prev => [newRecord, ...prev]);

    // Add notification
    const newNotif: ActivityNotification = {
      id: `notif-${Date.now()}`,
      type: 'check_in',
      title: 'Checked In Successfully',
      message: `You marked your attendance at ${timeStr}. Workday timer started.`,
      timestamp: 'Just now',
      employeeId: currentUser.employeeId,
      employeeName: currentUser.name,
      read: false,
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const checkOut = () => {
    if (!todayAttendance.isCheckedIn) return;
    const timeStr = formatTime12Hour();
    const { workHours, extraHours } = calculateHoursWorked(
      todayAttendance.checkInTime || '09:00 AM',
      timeStr
    );

    setTodayAttendance(prev => ({
      ...prev,
      isCheckedIn: false,
      checkOutTime: timeStr,
    }));

    // Update today's attendance record
    const todayStr = new Date().toISOString().split('T')[0];
    setAttendanceRecords(prev =>
      prev.map(rec =>
        rec.employeeId === currentUser.employeeId && rec.date === todayStr
          ? { ...rec, checkOut: timeStr, workHours, extraHours }
          : rec
      )
    );

    // Add notification
    const newNotif: ActivityNotification = {
      id: `notif-${Date.now()}`,
      type: 'check_out',
      title: 'Checked Out Successfully',
      message: `You marked checkout at ${timeStr}. Total shift recorded: ${workHours} hrs.`,
      timestamp: 'Just now',
      employeeId: currentUser.employeeId,
      employeeName: currentUser.name,
      read: false,
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const applyLeave = (data: {
    leaveType: 'Paid' | 'Sick' | 'Unpaid';
    startDate: string;
    endDate: string;
    daysCount: number;
    remarks: string;
  }) => {
    const newLeave: LeaveRequest = {
      id: `leave-${Date.now()}`,
      employeeId: currentUser.employeeId,
      employeeName: currentUser.name,
      avatarUrl: currentUser.avatarUrl,
      department: currentUser.department,
      leaveType: data.leaveType,
      startDate: data.startDate,
      endDate: data.endDate,
      daysCount: data.daysCount,
      remarks: data.remarks,
      status: 'pending',
      appliedDate: new Date().toISOString().split('T')[0],
    };

    setLeaveRequests(prev => [newLeave, ...prev]);

    // Add notification
    const newNotif: ActivityNotification = {
      id: `notif-${Date.now()}`,
      type: 'leave_submitted',
      title: 'Leave Request Submitted',
      message: `Submitted ${data.leaveType} leave for ${data.startDate} to ${data.endDate} (${data.daysCount} day(s)). Awaiting HR approval.`,
      timestamp: 'Just now',
      employeeId: currentUser.employeeId,
      employeeName: currentUser.name,
      read: false,
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const approveLeave = (leaveId: string, comment?: string) => {
    const targetLeave = leaveRequests.find(l => l.id === leaveId);
    if (!targetLeave) return;

    setLeaveRequests(prev =>
      prev.map(l =>
        l.id === leaveId
          ? {
              ...l,
              status: 'approved',
              adminComment: comment || 'Approved by HR Administrator',
            }
          : l
      )
    );

    // Update employee status to 'leave' if leave covers today
    setEmployees(prev =>
      prev.map(emp =>
        emp.employeeId === targetLeave.employeeId
          ? { ...emp, status: 'leave' }
          : emp
      )
    );

    // Update quota
    setLeaveQuotas(prev => {
      const q = prev[targetLeave.employeeId] || {
        paidTotal: 20,
        paidUsed: 0,
        sickTotal: 10,
        sickUsed: 0,
        unpaidUsed: 0,
      };
      if (targetLeave.leaveType === 'Paid') {
        return { ...prev, [targetLeave.employeeId]: { ...q, paidUsed: q.paidUsed + targetLeave.daysCount } };
      } else if (targetLeave.leaveType === 'Sick') {
        return { ...prev, [targetLeave.employeeId]: { ...q, sickUsed: q.sickUsed + targetLeave.daysCount } };
      } else {
        return { ...prev, [targetLeave.employeeId]: { ...q, unpaidUsed: q.unpaidUsed + targetLeave.daysCount } };
      }
    });

    // Add notification
    const newNotif: ActivityNotification = {
      id: `notif-${Date.now()}`,
      type: 'leave_approved',
      title: 'Leave Approved',
      message: `Leave for ${targetLeave.employeeName} (${targetLeave.startDate} to ${targetLeave.endDate}) approved.`,
      timestamp: 'Just now',
      employeeId: targetLeave.employeeId,
      employeeName: targetLeave.employeeName,
      read: false,
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const rejectLeave = (leaveId: string, comment?: string) => {
    const targetLeave = leaveRequests.find(l => l.id === leaveId);
    if (!targetLeave) return;

    setLeaveRequests(prev =>
      prev.map(l =>
        l.id === leaveId
          ? {
              ...l,
              status: 'rejected',
              adminComment: comment || 'Rejected by HR Administrator',
            }
          : l
      )
    );

    const newNotif: ActivityNotification = {
      id: `notif-${Date.now()}`,
      type: 'leave_rejected',
      title: 'Leave Request Rejected',
      message: `Leave request for ${targetLeave.employeeName} was rejected. Reason: ${comment || 'Operational bandwidth requirements'}`,
      timestamp: 'Just now',
      employeeId: targetLeave.employeeId,
      employeeName: targetLeave.employeeName,
      read: false,
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const addNewEmployee = (data: Partial<Employee>) => {
    const id = `emp-${Date.now()}`;
    const employeeId = `DF-${1000 + employees.length + 1}`;
    const wage = data.salary?.monthlyWage || 60000;
    const newEmp: Employee = {
      id,
      employeeId,
      name: data.name || 'New Team Member',
      email: data.email || `employee${employees.length + 1}@dayflow.io`,
      mobile: data.mobile || '+1 (555) 000-0000',
      avatarUrl:
        data.avatarUrl ||
        'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
      jobPosition: data.jobPosition || 'Software Engineer',
      department: data.department || 'Engineering',
      manager: data.manager || 'Marcus Vance',
      location: data.location || 'San Francisco, CA',
      company: 'Dayflow Technologies Inc.',
      role: 'employee',
      status: 'absent',
      joinedDate: new Date().toISOString().split('T')[0],
      salary: calculateSalaryStructure(wage),
      profileDetails: {
        about: 'Newly onboarded team member at Dayflow.',
        whatILoveAboutJob: 'Contributing to high impact projects and collaborating across teams.',
        interestsAndHobbies: 'Technology, photography, reading.',
        skills: ['Team Collaboration', 'Problem Solving'],
        certifications: [],
        address: '100 Main Street, San Francisco, CA',
        bankAccount: 'Bank — **** 1234',
        emergencyContact: 'Emergency Contact - +1 (555) 111-2222',
      },
    };

    setEmployees(prev => [newEmp, ...prev]);
  };

  const updateEmployeeSalary = (empId: string, monthlyWage: number) => {
    const newStructure = calculateSalaryStructure(monthlyWage);
    setEmployees(prev =>
      prev.map(emp =>
        emp.id === empId || emp.employeeId === empId
          ? { ...emp, salary: newStructure }
          : emp
      )
    );
    if (selectedEmployee && (selectedEmployee.id === empId || selectedEmployee.employeeId === empId)) {
      setSelectedEmployee(prev => (prev ? { ...prev, salary: newStructure } : null));
    }
  };

  const updateEmployeeProfile = (empId: string, details: Partial<EmployeeProfileDetails>) => {
    setEmployees(prev =>
      prev.map(emp =>
        emp.id === empId || emp.employeeId === empId
          ? { ...emp, profileDetails: { ...emp.profileDetails, ...details } }
          : emp
      )
    );
    if (selectedEmployee && (selectedEmployee.id === empId || selectedEmployee.employeeId === empId)) {
      setSelectedEmployee(prev =>
        prev ? { ...prev, profileDetails: { ...prev.profileDetails, ...details } } : null
      );
    }
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev =>
      prev.map(n => (n.id === id ? { ...n, read: true } : n))
    );
  };

  return (
    <HRMSContext.Provider
      value={{
        employees,
        attendanceRecords,
        leaveRequests,
        leaveQuotas,
        notifications,
        todayAttendance,
        selectedEmployee,
        activeTab,
        searchQuery,
        departmentFilter,
        statusFilter,
        setActiveTab,
        setSelectedEmployee,
        setSearchQuery,
        setDepartmentFilter,
        setStatusFilter,
        checkIn,
        checkOut,
        applyLeave,
        approveLeave,
        rejectLeave,
        addNewEmployee,
        updateEmployeeSalary,
        updateEmployeeProfile,
        markNotificationRead,
      }}
    >
      {children}
    </HRMSContext.Provider>
  );
};

export const useHRMS = (): HRMSContextType => {
  const context = useContext(HRMSContext);
  if (!context) {
    throw new Error('useHRMS must be used within an HRMSProvider');
  }
  return context;
};
