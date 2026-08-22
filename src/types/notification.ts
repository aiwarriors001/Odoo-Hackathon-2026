export interface ActivityNotification {
  id: string;
  type: 'check_in' | 'check_out' | 'leave_submitted' | 'leave_approved' | 'leave_rejected' | 'system';
  title: string;
  message: string;
  timestamp: string;
  employeeId?: string;
  employeeName?: string;
  read: boolean;
}
