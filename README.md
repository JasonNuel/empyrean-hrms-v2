# EmpyreanHRM

A modern Human Resource Management System (HRMS) built with Next.js, TypeScript, and React. EmpyreanHRM provides organizations with a centralized platform for managing employees, attendance, leave requests, payroll, recruitment, performance tracking, and company settings.

## Features

### Dashboard

* Workforce overview and key HR metrics
* Attendance and department analytics
* Pending approvals and activity summaries

### Employee Management

* Add, edit, and manage employee records
* Employee directory and profile management

### Attendance Management

* Track attendance records
* Monitor employee presence and trends

### Leave Management

* Submit and manage leave requests
* View leave balances and approvals

### Payroll Management

* Payroll overview and salary tracking
* Payment status monitoring

### Recruitment

* Track job openings and recruitment activities
* Manage hiring workflows

### Performance Management

* Monitor employee performance metrics
* Department and individual performance tracking

### Settings

* Company profile management
* Theme customization
* Organization preferences

### User Experience

* Responsive dashboard layout
* Collapsible sidebar navigation
* Modern SaaS-inspired interface
* Login and logout functionality

## Technology Stack

* Next.js 15
* React
* TypeScript
* CSS
* Local Storage

## Project Structure

```text
app/
├── (main)/
│   ├── dashboard/
│   ├── employees/
│   ├── attendance/
│   ├── leave/
│   ├── payroll/
│   ├── recruitment/
│   ├── performance/
│   └── settings/
├── page.tsx
├── layout.tsx
└── globals.css

components/
├── Sidebar.tsx
├── Topbar.tsx
├── MetricCard.tsx
├── AttendanceChart.tsx
├── DepartmentBreakdown.tsx
└── ...
```

## Installation

Clone the repository:

```bash
git clone https://github.com/JasonNuel/empyrean-hrm.git
```

Navigate to the project directory:

```bash
cd empyrean-hrm
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Future Enhancements

* MySQL Database Integration
* Prisma ORM
* Role-Based Access Control
* Advanced Reporting
* Email Notifications
* API Integration
* Cloud Deployment

## Screenshots

* Login Page
![Login Page](./screenshots/login.png)

* Dashboard
![Dashboard](./screenshots/dashboard.png)

* Employees Module
![Employees](./screenshots/employees.png)

* Payroll Module
![Payroll](./screenshots/payroll.png)

* Attendance Module
![Attendance](./screenshots/attendance.png)

* Performance Module
![Performance](./screenshots/performance.png)

## Author

**Emmanuel Jason (Empyrean)**

Built as a portfolio project demonstrating modern HR management system design and development using Next.js and TypeScript.

## Demo Credentials
Email: admin@empyreanhrm.com
Password: Password123
