# 🏢 Dayflow — Human Resource Management System (HRMS)

<div align="center">

![Dayflow Banner](https://img.shields.io/badge/Odoo%20Hackathon-2026-714B67?style=for-the-badge&logo=odoo&logoColor=white)
![React](https://img.shields.io/badge/React-18.x-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-3.x-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

<br/>

**_Every workday, perfectly aligned._**  
*A modern, high-performance Human Resource Management System engineered for seamless employee operations, real-time attendance tracking, leave approval workflows, and granular role-based access control.*

[Key Features](#-key-features) • [System Architecture](#-system-architecture) • [Section 3.2 Dashboard Specification](#-section-32-dashboard-specification) • [UI/UX Wireframe Fidelity](#-uiux-wireframe-fidelity) • [Getting Started](#-getting-started) • [API & Data Models](#-data-models--contracts)

---

</div>

## 📌 Executive Summary

**Dayflow HRMS** is an enterprise-grade Human Resource Management System crafted for the **Odoo Hackathon 2026**. It streamlines critical workforce workflows—from secure authentication and employee self-service to administrative workforce management, dynamic employee switching, attendance check-in/out tracking, and instant leave approvals.

Designed with a **dark professional UI**, dense information hierarchy, and strict role-based access control (RBAC), Dayflow bridges the gap between employee usability and administrative oversight.

---

## 🚀 Key Features

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                             DAYFLOW HRMS CORE                               │
├──────────────────────┬──────────────────────┬───────────────────────────────┤
│ 🔐 Authentication    │ 📊 Employee/Admin    │ ⏱️ Attendance & Leaves        │
│ • Role-Based (Admin) │   Dashboards         │ • Check-In / Check-Out        │
│ • Secure Credentials │ • Employee Switching │ • Live Status Indicators      │
│ • Session Persistence│ • Quick Access Cards │ • 3-Tier Leave Workflows      │
├──────────────────────┼──────────────────────┼───────────────────────────────┤
│ 👤 Profile & Salary  │ 🛡️ Strict RBAC       │ 📱 Responsive & Accessible    │
│ • Full Detail Views  │ • Permission Gates   │ • Data Isolation     │ • Desktop, Tablet & Mobile    │
│ • Protected Payroll  │ • Secure Routes      │ • WCAG 2.1 Contrast & Labels  │
│ • Wage Calculations  │                      │ • Zero UI Glitches            │
└──────────────────────┴──────────────────────┴───────────────────────────────┘
```

### 1. 🔐 Authentication & Authorization (Section 3.1)
- **Role-Based Provisioning**: Differentiates between standard **Employees** and **Admin / HR Officers**.
- **Sign In & Sign Up**: Input validation, password security criteria, and automated redirect to role-specific dashboard states.
- **Session Protection**: Route guards preventing unauthorized URL traversal or privilege escalation.

### 2. 📊 High-Precision Dashboard (Section 3.2 — Master Assignment)
- **Employee View**:
  - Instant Check-In / Check-Out widget with live elapsed workday timer.
  - Quick-navigation cards: *My Profile*, *Attendance*, *Leave / Time Off*, *Salary*.
  - Activity log: recent punch times, leave statuses, and administrative notifications.
- **Admin / HR View**:
  - Interactive **Employee Grid** with live search (filtering by Name, ID, Department, Role).
  - One-click **Employee Switching** to inspect any team member's attendance, leave history, and profile without full-page refreshes.
  - Real-time workforce presence counter (Present, Absent, On Leave).
  - Quick-action **Leave Approvals Inbox** (Approve / Reject with remarks).

### 3. ⏱️ Attendance Tracking (Section 3.4)
- **Real-Time Punch**: Check IN `→` Active Workday `→` Check OUT with duplicate prevention.
- **Status Indicators (Excalidraw Specification)**:
  - 🟢 **Green Dot**: Present & on-duty.
  - 🟡 **Yellow Dot**: Absent / Unscheduled time off.
  - ✈️ **Blue Airplane**: Approved Leave / Holiday.
  - 🟠 **Orange Dot**: Half-day shift.
- **Data Isolation**: Employees only inspect their own attendance history; Admins view organizational records with filtering and date ranges.

### 4. 🌴 Leave & Time-Off Management (Section 3.5)
- **Leave Request Engine**: Select leave types (`Paid`, `Sick`, `Unpaid`), date ranges, and remarks.
- **Approval Workflow**: Admins review pending requests in real-time, approve/reject with contextual notes, instantly updating the employee's quota and status.

### 5. 💼 Profile & Payroll Visibility (Section 3.3 & 3.6)
- **Rich Employee Dossier**: Job title, department, direct manager, contact email, phone, location, and documentation.
- **Secure Salary Structure**:
  - Read-only for authorized employees; strictly restricted from other peers.
  - Breakdown includes: *Basic Salary, House Rent Allowance (HRA), Standard Allowance, Performance Bonus, LTA, Fixed Allowance, PF Contribution, Professional Tax, Net Monthly & CTC*.

---

## 🎨 UI/UX Wireframe Fidelity

The interface directly implements the **Odoo Hackathon Excalidraw Wireframe System**:

```
+----------------------------------------------------------------------------------------------------+
|  [🏢 Dayflow]       Employees       Attendance       Time Off                     [(Avatar) John ▼] |
+----------------------------------------------------------------------------------------------------+
|                                                                                                    |
|   ┌─ Employee Directory / Dashboard ────────────────────────────────────────────────────────────┐  |
|   │ 🔍 [ Search employee by name, ID, department...                    ]   [ + Add Employee ]  │  |
|   │                                                                                             │  |
|   │  ┌──────────────────────┐  ┌──────────────────────┐  ┌──────────────────────┐               │  |
|   │  │ 🟢 (Avatar)          │  │ ✈️ (Avatar)          │  │ 🟡 (Avatar)          │               │  |
|   │  │ Alex Morgan          │  │ Sarah Jenkins        │  │ Michael Chen         │               │  |
|   │  │ Lead UI Designer     │  │ Frontend Dev         │  │ Backend Architect    │               │  |
|   │  │ alex@dayflow.io      │  │ sarah@dayflow.io     │  │ michael@dayflow.io   │               │  |
|   │  │ [ View Profile → ]   │  │ [ On Leave ]         │  │ [ Absent ]           │               │  |
|   │  └──────────────────────┘  └──────────────────────┘  └──────────────────────┘               │  |
|   └─────────────────────────────────────────────────────────────────────────────────────────────┘  |
+----------------------------------------------------------------------------------------------------+
```

### Design Principles
- **Dark Professional Aesthetic**: `#121214` slate background with `#1E1E24` card surfaces and `#2D2D38` subtle borders.
- **Compact Top Navigation**: Low-profile header preserving vertical real estate.
- **Accessible Status Badges**: High-contrast indicators with textual labels and ARIA tooltips.
- **Interactive Avatar Dropdown**: Smooth click-outside dismissal, keyboard-accessible navigation (`My Profile`, `Settings`, `Log Out`).

---

## 🏗️ System Architecture

```
dayflow-hrms/
├── src/
│   ├── assets/              # Branding, icons, logos, static SVGs
│   ├── components/          # Reusable UI component library
│   │   ├── common/          # Button, Badge, Modal, Card, Input, Tooltip
│   │   ├── layout/          # Navbar, TopBar, Sidebar, Footer, UserMenu
│   │   ├── dashboard/       # EmployeeCard, AttendanceWidget, QuickActions, ActivityFeed
│   │   ├── attendance/      # AttendanceTable, PunchCard, StatusBadge
│   │   ├── leave/           # LeaveRequestModal, LeaveApprovalCard, LeaveHistory
│   │   └── profile/         # ProfileHeader, SalaryBreakdown, ResumeTab, PrivateInfo
│   ├── context/             # React Context Providers (AuthContext, HRMSContext)
│   ├── data/                # Initial seed data, wage constants, mock employees
│   ├── hooks/               # Custom hooks (useAuth, useAttendance, useLeave, useDebounce)
│   ├── services/            # API abstraction layer & localStorage persistence
│   ├── types/               # TypeScript interfaces & domain models
│   ├── utils/               # Date formatters, salary calculation formulas, validators
│   ├── App.tsx              # Root component with routing and auth guards
│   ├── main.tsx             # Application bootstrap
│   └── index.css            # Tailwind directives & design system variables
├── public/                  # Static assets & favicon
├── package.json             # Project dependencies & build scripts
├── tsconfig.json            # Strict TypeScript configuration
├── vite.config.ts           # Vite build optimizer
└── README.md                # Project documentation
```

---

## 📋 Section 3.2 Dashboard Specification

### 3.2.1 Employee Dashboard Flow
1. **Landing**: Displays greeting, active role, today's date, and current attendance status.
2. **Punch Control**:
   - If not punched in: Big primary button `Check IN →`.
   - When clicked: Timestamp recorded, status changes to 🟢 *Present*, live timer begins.
   - If punched in: Button switches to `Check OUT →` showing active shift duration.
3. **Quick Navigation**: One-click routing to *My Profile*, *Attendance Records*, *Apply Leave*.
4. **Recent Activity**: Displays recent personal punches, leave approval notifications, and company alerts.

### 3.2.2 Admin / HR Dashboard Flow
1. **Workforce Overview**: Aggregate metrics (Total Staff, Present Today, On Leave, Absent).
2. **Employee Grid**: Dense cards with avatar, name, title, department, email, and live status badge.
3. **Search & Filter**: Real-time debounce query over employee name, designation, and department.
4. **Employee Switching**: Clicking an employee card slides out / opens their comprehensive dossier without losing admin context.
5. **Leave Approvals Panel**: Centralized queue showing pending time-off requests with instant `Approve` / `Reject` triggers.

---

## 📊 Data Models & Contracts

### Employee Interface
```typescript
export interface Employee {
  id: string;
  employeeId: string;
  name: string;
  email: string;
  phone: string;
  avatarUrl: string;
  jobPosition: string;
  department: 'Engineering' | 'Design' | 'HR' | 'Sales' | 'Marketing' | 'Operations';
  manager: string;
  location: string;
  role: 'employee' | 'admin';
  status: 'present' | 'absent' | 'leave' | 'half_day';
  salary: {
    monthlyWage: number;
    yearlyWage: number;
    basicSalary: number;
    hra: number;
    standardAllowance: number;
    performanceBonus: number;
    lta: number;
    fixedAllowance: number;
    pfContribution: number;
    professionalTax: number;
  };
  joinedDate: string;
}
```

### Attendance Record Interface
```typescript
export interface AttendanceRecord {
  id: string;
  employeeId: string;
  date: string; // YYYY-MM-DD
  checkIn: string; // ISO Timestamp / HH:mm:ss
  checkOut?: string;
  workingHours?: number;
  status: 'present' | 'absent' | 'half_day' | 'leave';
}
```

### Leave Request Interface
```typescript
export interface LeaveRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  leaveType: 'Paid' | 'Sick' | 'Unpaid';
  startDate: string;
  endDate: string;
  daysCount: number;
  remarks: string;
  status: 'pending' | 'approved' | 'rejected';
  adminComments?: string;
  appliedOn: string;
}
```

---

## ⚡ Getting Started

### Prerequisites
- **Node.js**: `v18.0.0` or higher
- **npm** or **pnpm** or **yarn**

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/aiwarriors001/Odoo-Hackathon-2026.git
   cd Odoo-Hackathon-2026
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```
   *The application will launch at `http://localhost:5173`.*

4. **Build for production**:
   ```bash
   npm run build
   ```

5. **Run preview**:
   ```bash
   npm run preview
   ```

---

## 🧪 Testing & Verification Matrix

| Area | Test Description | Expected Result |
| :--- | :--- | :--- |
| **Auth** | Sign in as regular employee | Lands on Employee Dashboard with punch controls & self-service data |
| **Auth** | Sign in as HR / Admin | Lands on Admin Dashboard with Employee Directory & Approval queues |
| **Attendance** | Click `Check IN →` | Status updates to 🟢 Present, timestamp stored, timer activates |
| **Attendance** | Click `Check OUT →` | Checkout timestamp logged, working hours calculated, status saved |
| **Search** | Filter employees by name/dept | Real-time card filtering with zero layout jitter |
| **Switching** | Click any employee in Admin view | Inspects specific employee details in view mode seamlessly |
| **Leave** | Submit leave request | Immediately appears in Admin Approval queue as `Pending` |
| **Leave** | Admin clicks `Approve` | Request marked `Approved`, updates employee status to ✈️ Leave |
| **Security** | Employee views peer salary | Blocked / Hidden by RBAC guard |
| **Responsive**| View on Mobile (375px) / Tablet | Clean single/two-column stacking, collapsible menus, accessible touch targets |

---

## 👥 Hackathon Team & Credits

- **Event**: Odoo Hackathon 2026
- **Team**: **AI Warriors** (`aiwarriors001`)
- **Module Assigned**: Section 3.2 — Full Dashboard Experience & Integrations
- **Wireframe Reference**: [Excalidraw Wireframe Board](https://link.excalidraw.com/l/65VNwvy7c4X/58RLEJ4oOwh)

---

<div align="center">
  <sub>Built with ❤️ for Odoo Hackathon 2026. Dayflow HRMS — Every workday, perfectly aligned.</sub>
</div>
