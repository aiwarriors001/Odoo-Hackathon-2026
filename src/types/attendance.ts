import { WorkStatus } from './employee';

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  date: string; // YYYY-MM-DD
  checkIn: string; // e.g. "09:30 AM" or ISO
  checkOut?: string; // e.g. "06:30 PM"
  workHours?: string; // e.g. "09:00"
  extraHours?: string; // e.g. "01:00"
  status: WorkStatus;
}

export interface TodayAttendanceState {
  isCheckedIn: boolean;
  checkInTime?: string;
  checkOutTime?: string;
  elapsedSeconds: number;
}
