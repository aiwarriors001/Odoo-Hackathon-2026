export type WorkStatus = 'present' | 'absent' | 'leave' | 'half_day';

export interface SalaryStructure {
  monthlyWage: number;
  yearlyWage: number;
  workingDaysPerWeek: number;
  breakTimeHours: number;
  basicSalary: number; // 50% of monthly wage
  hra: number; // 50% of basic salary
  standardAllowance: number; // Fixed e.g. 4167
  performanceBonus: number; // e.g. % of basic
  lta: number; // Leave travel allowance
  fixedAllowance: number; // Calculated remainder
  pfContribution: number; // 12% of basic
  professionalTax: number; // e.g. 200
}

export interface EmployeeProfileDetails {
  about: string;
  whatILoveAboutJob: string;
  interestsAndHobbies: string;
  skills: string[];
  certifications: string[];
  address: string;
  bankAccount: string;
  emergencyContact: string;
}

export interface Employee {
  id: string;
  employeeId: string;
  name: string;
  email: string;
  mobile: string;
  avatarUrl: string;
  jobPosition: string;
  department: 'Engineering' | 'Design' | 'Product' | 'Human Resources' | 'Sales' | 'Marketing' | 'Operations';
  manager: string;
  location: string;
  company: string;
  role: 'employee' | 'admin';
  status: WorkStatus;
  joinedDate: string;
  salary: SalaryStructure;
  profileDetails: EmployeeProfileDetails;
}
