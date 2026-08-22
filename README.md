# Dayflow — Human Resource Management System

Dayflow is a modern, responsive HRMS web application built for the **Odoo Hackathon 2026**. It simplifies daily workforce operations by bringing employee self-service, attendance tracking, leave requests, employee records, and payroll transparency into a unified, easy-to-use interface.

---

## ✨ Features Overview

### 1. Dual Role Dashboards
- **Employee View**: Quick glance at today's check-in status, live shift timer, leave balances, recent activity alerts, and direct links to profile and salary details.
- **HR Admin View**: Company-wide workforce health metrics (Total Staff, Present Today, On Leave, Absent), searchable employee directory with department & status filters, one-click employee switcher, and new employee onboarding.

### 2. Live Attendance Systray & Workday Timer
- Quick punch in / punch out pill in the top navigation with running workday timer (`Since HH:MM AM`).
- Real-time presence indicators on employee cards and tables:
  - 🟢 **Present**: Actively on duty today
  - ✈️ **On Leave**: Approved scheduled time off
  - 🟡 **Absent**: Unscheduled / not checked in
- Daily and historical attendance logs with date navigation controls (`Day View`).

### 3. Leave & Time-Off Management
- **Employee Leave Application**: Apply for Paid Time Off (PTO), Sick Leave, or Unpaid Leave with automatic day count calculation and remaining balance checks.
- **Admin Approval Queue**: Review pending requests, add decision notes/remarks, and instantly approve or reject time off with live notification updates.

### 4. Employee Profile Dossier
- Comprehensive employee dossier with contact information, department, reporting manager, and avatar editing.
- **Tabbed Profile Sections**:
  - **Resume**: Personal bio, skills tags, certifications, and workplace interests.
  - **Private Info**: Permanent address, work location, joining date, bank details, and emergency contacts.
  - **Salary Info**: Transparent compensation breakdown protected by Role-Based Access Control (RBAC).

### 5. Formula-Based Salary Structure (RBAC Protected)
- Automatic formula calculations based on monthly wage:
  - **Basic Salary**: 50% of monthly CTC
  - **House Rent Allowance (HRA)**: 50% of Basic Salary
  - **Standard Allowance & Fixed Allowances**: Fixed & balancing components
  - **Performance Bonus & LTA**: Variable & annual travel allowances
  - **PF Contribution**: 12% statutory deduction on Basic Salary
  - **Professional Tax**: Statutory state deduction
- Admins can recalculate and adjust wages directly with instant updates.

### 6. Modern Clean Typography & Design
- Designed with high-contrast, accessible enterprise software aesthetics.
- Built with **Plus Jakarta Sans** for editorial clarity and **JetBrains Mono** for tabular numbers, timestamps, and currency amounts.

---

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS (custom design tokens and hairline border system)
- **Icons**: Lucide React
- **Typography**: Plus Jakarta Sans, JetBrains Mono
- **State Management**: React Context API with LocalStorage persistence

---

## 🚀 Quick Start

### 1. Clone the repository
```bash
git clone https://github.com/aiwarriors001/Odoo-Hackathon-2026.git
cd Odoo-Hackathon-2026
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start development server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 4. Build for production
```bash
npm run build
```

---

## 🧭 Testing & Evaluation Guide

You can easily explore all role-based features using the floating persona bar in the bottom right corner:

| Persona | Role | What to Test |
| :--- | :--- | :--- |
| **Sarah Jenkins** | Senior Frontend Engineer *(Employee)* | Punch In/Out from top systray, apply for leave, inspect personal attendance logs, view personal profile and salary breakdown. |
| **Alex Rivera** | Head of HR *(HR Admin)* | Search and filter employees, add a new team member with `[ + NEW ]`, approve/reject pending leave requests in the inbox, switch employee context, adjust employee salary figures. |

---

## 📁 Project Structure

```
├── src/
│   ├── components/
│   │   ├── attendance/       # Daily attendance tables and date navigators
│   │   ├── dashboard/        # Employee & Admin dashboards, employee cards, activity feed
│   │   ├── layout/           # Navbar, attendance systray, profile dropdown menu
│   │   ├── leave/            # Leave application modal and admin approval inbox
│   │   └── profile/          # Employee dossier tabs (Resume, Private Info, Salary)
│   ├── context/              # AuthContext, HRMSContext, ThemeContext
│   ├── data/                 # Initial mock employees, attendance logs, leave quotas
│   ├── types/                # TypeScript data models and interfaces
│   ├── utils/                # Salary computation formulas and date formatters
│   ├── App.tsx               # Root component and role router
│   ├── index.css             # Tailwind base styles and theme tokens
│   └── main.tsx              # Application entry point
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

---

## 👥 Team

- **Team**: **AI Warriors** (`aiwarriors001`)
- **Hackathon**: Odoo Hackathon 2026
- **License**: MIT
