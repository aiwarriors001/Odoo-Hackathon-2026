export type LeaveType = 'Paid' | 'Sick' | 'Unpaid';
export type LeaveStatus = 'pending' | 'approved' | 'rejected';

export interface LeaveRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  avatarUrl: string;
  department: string;
  leaveType: LeaveType;
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  daysCount: number;
  remarks: string;
  status: LeaveStatus;
  adminComment?: string;
  appliedDate: string;
}

export interface LeaveQuota {
  paidTotal: number;
  paidUsed: number;
  sickTotal: number;
  sickUsed: number;
  unpaidUsed: number;
}
