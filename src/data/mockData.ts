import { Employee } from '../types/employee';
import { AttendanceRecord } from '../types/attendance';
import { LeaveRequest, LeaveQuota } from '../types/leave';
import { ActivityNotification } from '../types/notification';
import { calculateSalaryStructure } from '../utils/salaryCalculator';

export const INITIAL_EMPLOYEES: Employee[] = [
  {
    id: 'emp-001',
    employeeId: 'DF-1001',
    name: 'Sarah Jenkins',
    email: 'sarah.j@dayflow.io',
    mobile: '+1 (555) 234-5678',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    jobPosition: 'Senior Frontend Engineer',
    department: 'Engineering',
    manager: 'Marcus Vance',
    location: 'San Francisco, CA / Hybrid',
    company: 'Dayflow Technologies Inc.',
    role: 'employee',
    status: 'present',
    joinedDate: '2023-03-15',
    salary: calculateSalaryStructure(75000),
    profileDetails: {
      about: 'Passionate UI engineer dedicated to building scalable design systems, responsive web apps, and accessible user interfaces. Over 6+ years of specialized React and TypeScript experience.',
      whatILoveAboutJob: 'Collaborating closely with product designers, architecting clean component libraries, and solving complex state synchronization challenges.',
      interestsAndHobbies: 'Generative art, mechanical keyboards, hiking the Pacific Northwest, and specialty pour-over coffee.',
      skills: ['React', 'TypeScript', 'Tailwind CSS', 'Next.js', 'State Management', 'Web Accessibility (a11y)'],
      certifications: ['AWS Certified Cloud Practitioner', 'Meta Frontend Developer Professional'],
      address: '742 Evergreen Terrace, San Francisco, CA 94107',
      bankAccount: 'Silicon Valley Bank — **** 4892',
      emergencyContact: 'Mark Jenkins (Spouse) - +1 (555) 987-6543'
    }
  },
  {
    id: 'emp-002',
    employeeId: 'DF-1002',
    name: 'Alex Rivera',
    email: 'alex.r@dayflow.io',
    mobile: '+1 (555) 345-6789',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    jobPosition: 'Head of Human Resources',
    department: 'Human Resources',
    manager: 'Claire Beauchamp (VP People)',
    location: 'San Francisco, CA / Office',
    company: 'Dayflow Technologies Inc.',
    role: 'admin',
    status: 'present',
    joinedDate: '2021-08-01',
    salary: calculateSalaryStructure(92000),
    profileDetails: {
      about: 'People strategist and HR operational leader focused on talent acquisition, transparent compensation models, and high-trust engineering culture.',
      whatILoveAboutJob: 'Empowering team members to grow their careers and building streamlined operational tools that make HR transparent.',
      interestsAndHobbies: 'Marathon training, ceramic pottery, organizational psychology podcasts.',
      skills: ['People Operations', 'Compensation & Benefits', 'Talent Strategy', 'Conflict Resolution', 'HRMS Architecture'],
      certifications: ['SHRM Senior Certified Professional (SHRM-SCP)', 'Certified Compensation Professional (CCP)'],
      address: '120 Market Street, Suite 400, San Francisco, CA',
      bankAccount: 'Chase Bank — **** 8112',
      emergencyContact: 'Carlos Rivera (Brother) - +1 (555) 432-1098'
    }
  },
  {
    id: 'emp-003',
    employeeId: 'DF-1003',
    name: 'Michael Chen',
    email: 'michael.c@dayflow.io',
    mobile: '+1 (555) 456-7890',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    jobPosition: 'Lead Product Designer',
    department: 'Design',
    manager: 'Marcus Vance',
    location: 'Austin, TX / Remote',
    company: 'Dayflow Technologies Inc.',
    role: 'employee',
    status: 'leave',
    joinedDate: '2022-05-10',
    salary: calculateSalaryStructure(80000),
    profileDetails: {
      about: 'User experience specialist crafting wireframes, interactive prototypes, and design systems for enterprise SaaS applications.',
      whatILoveAboutJob: 'Transforming dense workflows into intuitive, joyful, and productive software experiences.',
      interestsAndHobbies: 'Street photography, industrial design, synthesizer music.',
      skills: ['Figma', 'Design Systems', 'User Research', 'Prototyping', 'Visual Polish'],
      certifications: ['NN/g UX Master Certified', 'Interaction Design Foundation Lead'],
      address: '504 Congress Ave, Austin, TX 78701',
      bankAccount: 'Wells Fargo — **** 6201',
      emergencyContact: 'Jessica Chen (Sister) - +1 (555) 678-9012'
    }
  },
  {
    id: 'emp-004',
    employeeId: 'DF-1004',
    name: 'Priya Sharma',
    email: 'priya.s@dayflow.io',
    mobile: '+1 (555) 567-8901',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    jobPosition: 'Senior DevOps & Cloud Architect',
    department: 'Engineering',
    manager: 'Marcus Vance',
    location: 'Seattle, WA / Remote',
    company: 'Dayflow Technologies Inc.',
    role: 'employee',
    status: 'absent',
    joinedDate: '2022-11-20',
    salary: calculateSalaryStructure(88000),
    profileDetails: {
      about: 'Infrastructure engineer automating CI/CD pipelines, Kubernetes clusters, and multi-region AWS cloud deployments.',
      whatILoveAboutJob: 'High reliability systems engineering, zero-downtime deployments, and infrastructure as code.',
      interestsAndHobbies: 'Astronomy, bouldering, open-source Linux kernel hacking.',
      skills: ['Kubernetes', 'Terraform', 'AWS / GCP', 'Docker', 'Prometheus / Grafana', 'CI/CD Pipelines'],
      certifications: ['AWS Solutions Architect Professional', 'Certified Kubernetes Administrator (CKA)'],
      address: '2201 6th Ave, Seattle, WA 98121',
      bankAccount: 'Bank of America — **** 3390',
      emergencyContact: 'Rohan Sharma (Spouse) - +1 (555) 789-0123'
    }
  },
  {
    id: 'emp-005',
    employeeId: 'DF-1005',
    name: 'David Kim',
    email: 'david.k@dayflow.io',
    mobile: '+1 (555) 678-9012',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    jobPosition: 'Principal Backend Architect',
    department: 'Engineering',
    manager: 'Marcus Vance',
    location: 'San Francisco, CA / Office',
    company: 'Dayflow Technologies Inc.',
    role: 'employee',
    status: 'present',
    joinedDate: '2020-02-14',
    salary: calculateSalaryStructure(95000),
    profileDetails: {
      about: 'Distributed systems architect specializing in high-throughput PostgreSQL databases, Go microservices, and GraphQL APIs.',
      whatILoveAboutJob: 'Optimizing query latencies, designing event-driven systems, and mentoring junior engineers.',
      interestsAndHobbies: 'Chess tournaments, cycling, artisanal bread baking.',
      skills: ['Go', 'PostgreSQL', 'Node.js', 'Redis', 'Microservices', 'System Design'],
      certifications: ['PostgreSQL Certified Professional', 'Certified Security Architect'],
      address: '88 Colin P Kelly Jr St, San Francisco, CA',
      bankAccount: 'Citibank — **** 9044',
      emergencyContact: 'Grace Kim (Mother) - +1 (555) 890-1234'
    }
  },
  {
    id: 'emp-006',
    employeeId: 'DF-1006',
    name: 'Elena Rostova',
    email: 'elena.r@dayflow.io',
    mobile: '+1 (555) 789-0123',
    avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    jobPosition: 'QA Automation Lead',
    department: 'Engineering',
    manager: 'David Kim',
    location: 'Chicago, IL / Hybrid',
    company: 'Dayflow Technologies Inc.',
    role: 'employee',
    status: 'present',
    joinedDate: '2023-01-09',
    salary: calculateSalaryStructure(68000),
    profileDetails: {
      about: 'Quality engineering enthusiast driving automated regression suites, Playwright test suites, and performance load benchmarks.',
      whatILoveAboutJob: 'Finding edge cases before they reach production and building resilient automated test harnesses.',
      interestsAndHobbies: 'Scuba diving, violin playing, tabletop gaming.',
      skills: ['Playwright', 'Cypress', 'Jest', 'API Testing', 'Performance Benchmarking'],
      certifications: ['ISTQB Certified Tester', 'Playwright Certified Professional'],
      address: '300 N Michigan Ave, Chicago, IL 60601',
      bankAccount: 'Chase Bank — **** 5521',
      emergencyContact: 'Dmitri Rostov (Father) - +1 (555) 901-2345'
    }
  }
];

export const INITIAL_ATTENDANCE_RECORDS: AttendanceRecord[] = [
  {
    id: 'att-101',
    employeeId: 'DF-1001',
    employeeName: 'Sarah Jenkins',
    date: '2026-08-22',
    checkIn: '09:15 AM',
    status: 'present',
    workHours: '02:30',
    extraHours: '00:00'
  },
  {
    id: 'att-102',
    employeeId: 'DF-1002',
    employeeName: 'Alex Rivera',
    date: '2026-08-22',
    checkIn: '08:45 AM',
    status: 'present',
    workHours: '03:00',
    extraHours: '00:00'
  },
  {
    id: 'att-103',
    employeeId: 'DF-1003',
    employeeName: 'Michael Chen',
    date: '2026-08-22',
    checkIn: '-',
    status: 'leave',
    workHours: '00:00',
    extraHours: '00:00'
  },
  {
    id: 'att-104',
    employeeId: 'DF-1004',
    employeeName: 'Priya Sharma',
    date: '2026-08-22',
    checkIn: '-',
    status: 'absent',
    workHours: '00:00',
    extraHours: '00:00'
  },
  {
    id: 'att-105',
    employeeId: 'DF-1005',
    employeeName: 'David Kim',
    date: '2026-08-22',
    checkIn: '09:00 AM',
    status: 'present',
    workHours: '02:45',
    extraHours: '00:00'
  },
  {
    id: 'att-106',
    employeeId: 'DF-1006',
    employeeName: 'Elena Rostova',
    date: '2026-08-22',
    checkIn: '09:30 AM',
    status: 'present',
    workHours: '02:15',
    extraHours: '00:00'
  },
  // Yesterday's records
  {
    id: 'att-091',
    employeeId: 'DF-1001',
    employeeName: 'Sarah Jenkins',
    date: '2026-08-21',
    checkIn: '09:00 AM',
    checkOut: '06:30 PM',
    status: 'present',
    workHours: '09:00',
    extraHours: '00:30'
  },
  {
    id: 'att-092',
    employeeId: 'DF-1002',
    employeeName: 'Alex Rivera',
    date: '2026-08-21',
    checkIn: '08:50 AM',
    checkOut: '06:00 PM',
    status: 'present',
    workHours: '09:00',
    extraHours: '00:10'
  }
];

export const INITIAL_LEAVE_REQUESTS: LeaveRequest[] = [
  {
    id: 'leave-001',
    employeeId: 'DF-1003',
    employeeName: 'Michael Chen',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    department: 'Design',
    leaveType: 'Paid',
    startDate: '2026-08-20',
    endDate: '2026-08-24',
    daysCount: 4,
    remarks: 'Annual summer family vacation and travel.',
    status: 'approved',
    adminComment: 'Approved. Enjoy your time off Michael!',
    appliedDate: '2026-08-10'
  },
  {
    id: 'leave-002',
    employeeId: 'DF-1001',
    employeeName: 'Sarah Jenkins',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    department: 'Engineering',
    leaveType: 'Paid',
    startDate: '2026-09-02',
    endDate: '2026-09-05',
    daysCount: 3,
    remarks: 'Attending React Advanced Global Conference.',
    status: 'pending',
    appliedDate: '2026-08-21'
  },
  {
    id: 'leave-003',
    employeeId: 'DF-1006',
    employeeName: 'Elena Rostova',
    avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    department: 'Engineering',
    leaveType: 'Sick',
    startDate: '2026-08-28',
    endDate: '2026-08-28',
    daysCount: 1,
    remarks: 'Routine dental surgery follow-up.',
    status: 'pending',
    appliedDate: '2026-08-22'
  }
];

export const INITIAL_LEAVE_QUOTAS: Record<string, LeaveQuota> = {
  'DF-1001': { paidTotal: 20, paidUsed: 4, sickTotal: 10, sickUsed: 1, unpaidUsed: 0 },
  'DF-1002': { paidTotal: 24, paidUsed: 2, sickTotal: 10, sickUsed: 0, unpaidUsed: 0 },
  'DF-1003': { paidTotal: 20, paidUsed: 12, sickTotal: 10, sickUsed: 2, unpaidUsed: 0 },
  'DF-1004': { paidTotal: 20, paidUsed: 6, sickTotal: 10, sickUsed: 3, unpaidUsed: 0 },
  'DF-1005': { paidTotal: 20, paidUsed: 5, sickTotal: 10, sickUsed: 0, unpaidUsed: 0 },
  'DF-1006': { paidTotal: 20, paidUsed: 3, sickTotal: 10, sickUsed: 1, unpaidUsed: 0 },
};

export const INITIAL_NOTIFICATIONS: ActivityNotification[] = [
  {
    id: 'notif-1',
    type: 'check_in',
    title: 'Successful Check In',
    message: 'Sarah Jenkins checked in at 09:15 AM today.',
    timestamp: '2 hours ago',
    employeeId: 'DF-1001',
    employeeName: 'Sarah Jenkins',
    read: false
  },
  {
    id: 'notif-2',
    type: 'leave_submitted',
    title: 'New Leave Request',
    message: 'Sarah Jenkins submitted a Paid Leave request for Sep 02 - Sep 05.',
    timestamp: 'Yesterday at 4:30 PM',
    employeeId: 'DF-1001',
    employeeName: 'Sarah Jenkins',
    read: false
  },
  {
    id: 'notif-3',
    type: 'leave_approved',
    title: 'Leave Approved',
    message: 'Michael Chen paid leave approved by HR Director Alex Rivera.',
    timestamp: '2 days ago',
    employeeId: 'DF-1003',
    employeeName: 'Michael Chen',
    read: true
  },
  {
    id: 'notif-4',
    type: 'system',
    title: 'Payroll Cycle Reminder',
    message: 'Monthly wage processing closes on August 28. Ensure attendance adjustments are verified.',
    timestamp: '3 days ago',
    read: true
  }
];
