export type UserRole = 'employee' | 'admin';

export interface AuthUser {
  id: string;
  employeeId: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl: string;
  jobPosition: string;
  department: string;
}
