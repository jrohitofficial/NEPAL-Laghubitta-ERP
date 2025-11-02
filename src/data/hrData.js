// HR & Payroll Data Layer for NMB Microfinance
import { formatCurrency, formatDate } from '../utils/formatters';

// Employee Departments
export const departments = [
  { id: 'admin', name: 'Administration', head: 'Ramesh Sharma' },
  { id: 'accounts', name: 'Accounts & Finance', head: 'Sita Devi' },
  { id: 'credit', name: 'Credit & Recovery', head: 'Krishna Bahadur' },
  { id: 'operations', name: 'Branch Operations', head: 'Maya Gurung' },
  { id: 'hr', name: 'Human Resources', head: 'Bikash Thapa' },
  { id: 'it', name: 'Information Technology', head: 'Anil Kumar' },
  { id: 'audit', name: 'Internal Audit', head: 'Prem Lal' },
  { id: 'marketing', name: 'Marketing & Business Development', head: 'Sunita Rai' }
];

// Employee Positions/Designations
export const positions = [
  { id: 'ceo', name: 'Chief Executive Officer', level: 'Executive', department: 'admin' },
  { id: 'manager', name: 'Branch Manager', level: 'Management', department: 'operations' },
  { id: 'officer', name: 'Loan Officer', level: 'Officer', department: 'credit' },
  { id: 'accountant', name: 'Senior Accountant', level: 'Officer', department: 'accounts' },
  { id: 'cashier', name: 'Cashier', level: 'Staff', department: 'operations' },
  { id: 'assistant', name: 'Administrative Assistant', level: 'Staff', department: 'admin' },
  { id: 'teller', name: 'Teller', level: 'Staff', department: 'operations' },
  { id: 'auditor', name: 'Internal Auditor', level: 'Officer', department: 'audit' },
  { id: 'hr_officer', name: 'HR Officer', level: 'Officer', department: 'hr' },
  { id: 'it_support', name: 'IT Support Specialist', level: 'Staff', department: 'it' }
];

// Employment Status Types
export const employmentStatus = [
  { id: 'permanent', name: 'Permanent', benefits: true },
  { id: 'contract', name: 'Contract', benefits: false },
  { id: 'probation', name: 'Probation', benefits: true },
  { id: 'intern', name: 'Intern', benefits: false },
  { id: 'consultant', name: 'Consultant', benefits: false }
];

// Salary Components
export const salaryComponents = [
  { id: 'basic', name: 'Basic Salary', type: 'earning', taxable: true },
  { id: 'da', name: 'Dearness Allowance', type: 'earning', taxable: true },
  { id: 'hra', name: 'House Rent Allowance', type: 'earning', taxable: true },
  { id: 'transport', name: 'Transport Allowance', type: 'earning', taxable: true },
  { id: 'medical', name: 'Medical Allowance', type: 'earning', taxable: false },
  { id: 'bonus', name: 'Performance Bonus', type: 'earning', taxable: true },
  { id: 'overtime', name: 'Overtime Pay', type: 'earning', taxable: true },
  { id: 'pf_employee', name: 'PF Contribution (Employee)', type: 'deduction', taxable: false },
  { id: 'pf_employer', name: 'PF Contribution (Employer)', type: 'earning', taxable: false },
  { id: 'tds', name: 'TDS', type: 'deduction', taxable: false },
  { id: 'insurance', name: 'Insurance Premium', type: 'deduction', taxable: false },
  { id: 'advance', name: 'Salary Advance', type: 'deduction', taxable: false }
];

// Leave Types
export const leaveTypes = [
  { id: 'annual', name: 'Annual Leave', maxDays: 18, carryForward: true },
  { id: 'sick', name: 'Sick Leave', maxDays: 12, carryForward: false },
  { id: 'casual', name: 'Casual Leave', maxDays: 7, carryForward: false },
  { id: 'maternity', name: 'Maternity Leave', maxDays: 98, carryForward: false },
  { id: 'paternity', name: 'Paternity Leave', maxDays: 15, carryForward: false },
  { id: 'festival', name: 'Festival Leave', maxDays: 13, carryForward: false },
  { id: 'emergency', name: 'Emergency Leave', maxDays: 5, carryForward: false }
];

// Sample Employees Data
let employees = [
  {
    id: 1,
    employeeId: 'NMB001',
    firstName: 'Ramesh',
    lastName: 'Sharma',
    fullName: 'Ramesh Sharma',
    email: 'ramesh.sharma@nmb.com.np',
    phone: '+977-9841234567',
    address: 'Baneshwor, Kathmandu',
    citizenshipNo: '12-34-56-78901',
    panNo: '123456789',
    department: 'admin',
    position: 'ceo',
    employmentStatus: 'permanent',
    joinDate: '2020-01-15',
    salary: {
      basic: 120000,
      da: 24000,
      hra: 36000,
      transport: 15000,
      medical: 10000,
      gross: 205000
    },
    bankAccount: {
      accountNo: '1234567890123456',
      bankName: 'Nepal Investment Bank',
      branch: 'New Baneshwor'
    },
    emergencyContact: {
      name: 'Sita Sharma',
      relationship: 'Wife',
      phone: '+977-9851234567'
    },
    documents: {
      photo: 'ramesh_photo.jpg',
      citizenship: 'ramesh_citizenship.pdf',
      contract: 'ramesh_contract.pdf'
    },
    status: 'Active',
    createdDate: '2020-01-15'
  },
  {
    id: 2,
    employeeId: 'NMB002',
    firstName: 'Sita',
    lastName: 'Devi',
    fullName: 'Sita Devi',
    email: 'sita.devi@nmb.com.np',
    phone: '+977-9841234568',
    address: 'Patan, Lalitpur',
    citizenshipNo: '12-34-56-78902',
    panNo: '123456790',
    department: 'accounts',
    position: 'accountant',
    employmentStatus: 'permanent',
    joinDate: '2020-03-01',
    salary: {
      basic: 80000,
      da: 16000,
      hra: 24000,
      transport: 12000,
      medical: 8000,
      gross: 140000
    },
    bankAccount: {
      accountNo: '1234567890123457',
      bankName: 'Nabil Bank',
      branch: 'Patan Branch'
    },
    emergencyContact: {
      name: 'Ram Devi',
      relationship: 'Husband',
      phone: '+977-9851234568'
    },
    documents: {
      photo: 'sita_photo.jpg',
      citizenship: 'sita_citizenship.pdf',
      contract: 'sita_contract.pdf'
    },
    status: 'Active',
    createdDate: '2020-03-01'
  },
  {
    id: 3,
    employeeId: 'NMB003',
    firstName: 'Krishna',
    lastName: 'Bahadur',
    fullName: 'Krishna Bahadur Magar',
    email: 'krishna.bahadur@nmb.com.np',
    phone: '+977-9841234569',
    address: 'Bhaktapur',
    citizenshipNo: '12-34-56-78903',
    panNo: '123456791',
    department: 'credit',
    position: 'officer',
    employmentStatus: 'permanent',
    joinDate: '2020-06-15',
    salary: {
      basic: 70000,
      da: 14000,
      hra: 21000,
      transport: 10000,
      medical: 7000,
      gross: 122000
    },
    bankAccount: {
      accountNo: '1234567890123458',
      bankName: 'Standard Chartered Bank',
      branch: 'Bhaktapur Branch'
    },
    emergencyContact: {
      name: 'Maya Magar',
      relationship: 'Wife',
      phone: '+977-9851234569'
    },
    documents: {
      photo: 'krishna_photo.jpg',
      citizenship: 'krishna_citizenship.pdf',
      contract: 'krishna_contract.pdf'
    },
    status: 'Active',
    createdDate: '2020-06-15'
  },
  {
    id: 4,
    employeeId: 'NMB004',
    firstName: 'Maya',
    lastName: 'Gurung',
    fullName: 'Maya Gurung',
    email: 'maya.gurung@nmb.com.np',
    phone: '+977-9841234570',
    address: 'Pokhara, Kaski',
    citizenshipNo: '12-34-56-78904',
    panNo: '123456792',
    department: 'operations',
    position: 'manager',
    employmentStatus: 'permanent',
    joinDate: '2019-09-01',
    salary: {
      basic: 95000,
      da: 19000,
      hra: 28500,
      transport: 13000,
      medical: 9000,
      gross: 164500
    },
    bankAccount: {
      accountNo: '1234567890123459',
      bankName: 'Himalayan Bank',
      branch: 'Pokhara Branch'
    },
    emergencyContact: {
      name: 'Tenzin Gurung',
      relationship: 'Husband',
      phone: '+977-9851234570'
    },
    documents: {
      photo: 'maya_photo.jpg',
      citizenship: 'maya_citizenship.pdf',
      contract: 'maya_contract.pdf'
    },
    status: 'Active',
    createdDate: '2019-09-01'
  },
  {
    id: 5,
    employeeId: 'NMB005',
    firstName: 'Bikash',
    lastName: 'Thapa',
    fullName: 'Bikash Thapa',
    email: 'bikash.thapa@nmb.com.np',
    phone: '+977-9841234571',
    address: 'Chitwan, Bharatpur',
    citizenshipNo: '12-34-56-78905',
    panNo: '123456793',
    department: 'hr',
    position: 'hr_officer',
    employmentStatus: 'permanent',
    joinDate: '2021-01-10',
    salary: {
      basic: 75000,
      da: 15000,
      hra: 22500,
      transport: 11000,
      medical: 7500,
      gross: 131000
    },
    bankAccount: {
      accountNo: '1234567890123460',
      bankName: 'Nepal SBI Bank',
      branch: 'Bharatpur Branch'
    },
    emergencyContact: {
      name: 'Kamala Thapa',
      relationship: 'Mother',
      phone: '+977-9851234571'
    },
    documents: {
      photo: 'bikash_photo.jpg',
      citizenship: 'bikash_citizenship.pdf',
      contract: 'bikash_contract.pdf'
    },
    status: 'Active',
    createdDate: '2021-01-10'
  },
  {
    id: 6,
    employeeId: 'NMB006',
    firstName: 'Anil',
    lastName: 'Kumar',
    fullName: 'Anil Kumar Singh',
    email: 'anil.kumar@nmb.com.np',
    phone: '+977-9841234572',
    address: 'Butwal, Rupandehi',
    citizenshipNo: '12-34-56-78906',
    panNo: '123456794',
    department: 'it',
    position: 'it_support',
    employmentStatus: 'contract',
    joinDate: '2022-03-15',
    salary: {
      basic: 60000,
      da: 12000,
      hra: 18000,
      transport: 8000,
      medical: 6000,
      gross: 104000
    },
    bankAccount: {
      accountNo: '1234567890123461',
      bankName: 'Machhapuchchhre Bank',
      branch: 'Butwal Branch'
    },
    emergencyContact: {
      name: 'Sunita Singh',
      relationship: 'Sister',
      phone: '+977-9851234572'
    },
    documents: {
      photo: 'anil_photo.jpg',
      citizenship: 'anil_citizenship.pdf',
      contract: 'anil_contract.pdf'
    },
    status: 'Active',
    createdDate: '2022-03-15'
  }
];

// Attendance Records
let attendanceRecords = [
  {
    id: 1,
    employeeId: 1,
    employeeName: 'Ramesh Sharma',
    date: '2025-10-30',
    checkIn: '09:00:00',
    checkOut: '18:00:00',
    totalHours: 9,
    regularHours: 8,
    overtimeHours: 1,
    status: 'Present',
    location: 'Head Office',
    remarks: 'On time',
    createdDate: '2025-10-30'
  },
  {
    id: 2,
    employeeId: 2,
    employeeName: 'Sita Devi',
    date: '2025-10-30',
    checkIn: '09:15:00',
    checkOut: '17:45:00',
    totalHours: 8.5,
    regularHours: 8,
    overtimeHours: 0.5,
    status: 'Present',
    location: 'Head Office',
    remarks: 'Late by 15 minutes',
    createdDate: '2025-10-30'
  },
  {
    id: 3,
    employeeId: 3,
    employeeName: 'Krishna Bahadur Magar',
    date: '2025-10-30',
    checkIn: '08:45:00',
    checkOut: '18:30:00',
    totalHours: 9.75,
    regularHours: 8,
    overtimeHours: 1.75,
    status: 'Present',
    location: 'Bhaktapur Branch',
    remarks: 'Extended hours for audit',
    createdDate: '2025-10-30'
  },
  {
    id: 4,
    employeeId: 4,
    employeeName: 'Maya Gurung',
    date: '2025-10-30',
    checkIn: null,
    checkOut: null,
    totalHours: 0,
    regularHours: 0,
    overtimeHours: 0,
    status: 'Leave',
    location: 'Pokhara Branch',
    remarks: 'Annual leave approved',
    leaveType: 'annual',
    createdDate: '2025-10-30'
  },
  {
    id: 5,
    employeeId: 5,
    employeeName: 'Bikash Thapa',
    date: '2025-10-30',
    checkIn: '09:30:00',
    checkOut: '17:30:00',
    totalHours: 8,
    regularHours: 8,
    overtimeHours: 0,
    status: 'Present',
    location: 'Head Office',
    remarks: 'Half day work from home',
    createdDate: '2025-10-30'
  }
];

// Salary Records
let salaryRecords = [
  {
    id: 1,
    employeeId: 1,
    employeeName: 'Ramesh Sharma',
    salaryMonth: '2025-10',
    basicSalary: 120000,
    allowances: {
      da: 24000,
      hra: 36000,
      transport: 15000,
      medical: 10000
    },
    deductions: {
      pfEmployee: 14400, // 12% of basic
      tds: 18500,
      insurance: 2500
    },
    overtime: {
      hours: 15,
      rate: 500,
      amount: 7500
    },
    grossSalary: 212500,
    totalDeductions: 35400,
    netSalary: 177100,
    paymentDate: '2025-10-30',
    paymentMethod: 'Bank Transfer',
    status: 'Paid',
    createdDate: '2025-10-25'
  },
  {
    id: 2,
    employeeId: 2,
    employeeName: 'Sita Devi',
    salaryMonth: '2025-10',
    basicSalary: 80000,
    allowances: {
      da: 16000,
      hra: 24000,
      transport: 12000,
      medical: 8000
    },
    deductions: {
      pfEmployee: 9600,
      tds: 9200,
      insurance: 2000
    },
    overtime: {
      hours: 8,
      rate: 400,
      amount: 3200
    },
    grossSalary: 143200,
    totalDeductions: 20800,
    netSalary: 122400,
    paymentDate: '2025-10-30',
    paymentMethod: 'Bank Transfer',
    status: 'Paid',
    createdDate: '2025-10-25'
  },
  {
    id: 3,
    employeeId: 3,
    employeeName: 'Krishna Bahadur Magar',
    salaryMonth: '2025-10',
    basicSalary: 70000,
    allowances: {
      da: 14000,
      hra: 21000,
      transport: 10000,
      medical: 7000
    },
    deductions: {
      pfEmployee: 8400,
      tds: 6800,
      insurance: 1800
    },
    overtime: {
      hours: 12,
      rate: 350,
      amount: 4200
    },
    grossSalary: 126200,
    totalDeductions: 17000,
    netSalary: 109200,
    paymentDate: '2025-10-30',
    paymentMethod: 'Bank Transfer',
    status: 'Paid',
    createdDate: '2025-10-25'
  }
];

// PF & Gratuity Records
let pfRecords = [
  {
    id: 1,
    employeeId: 1,
    employeeName: 'Ramesh Sharma',
    contributionMonth: '2025-10',
    basicSalary: 120000,
    employeeContribution: 14400, // 12%
    employerContribution: 14400, // 12%
    totalContribution: 28800,
    openingBalance: 1680000,
    interestEarned: 8400, // Monthly interest
    closingBalance: 1717200,
    serviceYears: 5.8,
    gratuityEligible: true,
    gratuityAmount: 696000, // Basic * Years * 30 days / 365
    status: 'Active',
    createdDate: '2025-10-30'
  },
  {
    id: 2,
    employeeId: 2,
    employeeName: 'Sita Devi',
    contributionMonth: '2025-10',
    basicSalary: 80000,
    employeeContribution: 9600,
    employerContribution: 9600,
    totalContribution: 19200,
    openingBalance: 920000,
    interestEarned: 4600,
    closingBalance: 943800,
    serviceYears: 5.7,
    gratuityEligible: true,
    gratuityAmount: 374400,
    status: 'Active',
    createdDate: '2025-10-30'
  }
];

// TDS Calculation Records
let tdsRecords = [
  {
    id: 1,
    employeeId: 1,
    employeeName: 'Ramesh Sharma',
    assessmentYear: '2081/82',
    annualIncome: 2460000,
    exemptions: {
      personal: 500000,
      married: 50000,
      medical: 15000,
      insurance: 30000,
      pfContribution: 172800
    },
    taxableIncome: 1692200,
    taxSlabs: [
      { from: 0, to: 500000, rate: 1, tax: 5000 },
      { from: 500000, to: 700000, rate: 10, tax: 20000 },
      { from: 700000, to: 1000000, rate: 20, tax: 60000 },
      { from: 1000000, to: 1692200, rate: 30, tax: 207660 }
    ],
    totalTax: 292660,
    monthlyTds: 24388,
    tdsDeducted: 219492, // 9 months
    remainingTds: 73168,
    status: 'Active',
    createdDate: '2025-04-15'
  },
  {
    id: 2,
    employeeId: 2,
    employeeName: 'Sita Devi',
    assessmentYear: '2081/82',
    annualIncome: 1680000,
    exemptions: {
      personal: 500000,
      married: 25000,
      medical: 12000,
      insurance: 24000,
      pfContribution: 115200
    },
    taxableIncome: 1003800,
    taxSlabs: [
      { from: 0, to: 500000, rate: 1, tax: 5000 },
      { from: 500000, to: 700000, rate: 10, tax: 20000 },
      { from: 700000, to: 1000000, rate: 20, tax: 60000 },
      { from: 1000000, to: 1003800, rate: 30, tax: 1140 }
    ],
    totalTax: 86140,
    monthlyTds: 7178,
    tdsDeducted: 64602,
    remainingTds: 21538,
    status: 'Active',
    createdDate: '2025-04-15'
  }
];

// Payslip Generation
export const generatePayslip = (employeeId, month) => {
  const employee = employees.find(emp => emp.id === employeeId);
  const salaryRecord = salaryRecords.find(sal => sal.employeeId === employeeId && sal.salaryMonth === month);
  
  if (!employee || !salaryRecord) return null;

  const pfRecord = pfRecords.find(pf => pf.employeeId === employeeId && pf.contributionMonth === month);
  const tdsRecord = tdsRecords.find(tds => tds.employeeId === employeeId);

  return {
    employee,
    salaryRecord,
    pfRecord,
    tdsRecord,
    payslipId: `PAY-${employee.employeeId}-${month.replace('-', '')}`,
    generatedDate: new Date().toISOString().split('T')[0],
    payPeriod: month
  };
};

// Analytics Functions
export const getHRAnalytics = () => {
  const totalEmployees = employees.filter(emp => emp.status === 'Active').length;
  const totalSalaryExpense = salaryRecords
    .filter(sal => sal.salaryMonth === '2025-10')
    .reduce((sum, sal) => sum + sal.netSalary, 0);
  
  const departmentWiseCount = departments.map(dept => ({
    department: dept.name,
    count: employees.filter(emp => emp.department === dept.id && emp.status === 'Active').length
  }));

  const presentToday = attendanceRecords
    .filter(att => att.date === '2025-10-30' && att.status === 'Present').length;

  const onLeaveToday = attendanceRecords
    .filter(att => att.date === '2025-10-30' && att.status === 'Leave').length;

  return {
    totalEmployees,
    totalSalaryExpense,
    presentToday,
    onLeaveToday,
    departmentWiseCount,
    averageSalary: Math.round(totalSalaryExpense / totalEmployees),
    totalPfContributions: pfRecords.reduce((sum, pf) => sum + pf.totalContribution, 0),
    totalTdsDeducted: tdsRecords.reduce((sum, tds) => sum + tds.tdsDeducted, 0)
  };
};

// CRUD Operations
export const getEmployees = () => employees;
export const getEmployeeById = (id) => employees.find(emp => emp.id === id);

export const addEmployee = (employeeData) => {
  const newEmployee = {
    id: Math.max(...employees.map(e => e.id)) + 1,
    employeeId: `NMB${String(Math.max(...employees.map(e => e.id)) + 1).padStart(3, '0')}`,
    ...employeeData,
    status: 'Active',
    createdDate: new Date().toISOString().split('T')[0]
  };
  employees.push(newEmployee);
  return newEmployee;
};

export const updateEmployee = (id, employeeData) => {
  const index = employees.findIndex(emp => emp.id === id);
  if (index !== -1) {
    employees[index] = { ...employees[index], ...employeeData };
    return employees[index];
  }
  return null;
};

export const getAttendanceRecords = () => attendanceRecords;
export const getSalaryRecords = () => salaryRecords;
export const getPFRecords = () => pfRecords;
export const getTDSRecords = () => tdsRecords;
export const getTdsRecords = () => tdsRecords; // Alias for consistency

export const addAttendanceRecord = (recordData) => {
  const newRecord = {
    id: Math.max(...attendanceRecords.map(r => r.id)) + 1,
    ...recordData,
    createdDate: new Date().toISOString().split('T')[0]
  };
  attendanceRecords.push(newRecord);
  return newRecord;
};

export const processSalary = (employeeId, month) => {
  const employee = employees.find(emp => emp.id === employeeId);
  if (!employee) return null;

  // Calculate salary components
  const basicSalary = employee.salary.basic;
  const allowances = {
    da: employee.salary.da,
    hra: employee.salary.hra,
    transport: employee.salary.transport,
    medical: employee.salary.medical
  };

  // Calculate deductions
  const pfEmployee = Math.round(basicSalary * 0.12); // 12% PF
  const tdsRecord = tdsRecords.find(tds => tds.employeeId === employeeId);
  const monthlyTds = tdsRecord ? tdsRecord.monthlyTds : 0;

  const grossSalary = basicSalary + Object.values(allowances).reduce((sum, amt) => sum + amt, 0);
  const totalDeductions = pfEmployee + monthlyTds + 2000; // Including insurance
  const netSalary = grossSalary - totalDeductions;

  const salaryRecord = {
    id: Math.max(...salaryRecords.map(s => s.id)) + 1,
    employeeId,
    employeeName: employee.fullName,
    salaryMonth: month,
    basicSalary,
    allowances,
    deductions: {
      pfEmployee,
      tds: monthlyTds,
      insurance: 2000
    },
    grossSalary,
    totalDeductions,
    netSalary,
    paymentDate: null,
    paymentMethod: 'Bank Transfer',
    status: 'Processed',
    createdDate: new Date().toISOString().split('T')[0]
  };

  salaryRecords.push(salaryRecord);
  return salaryRecord;
};

export const updateAttendanceRecord = (id, updates) => {
  const index = attendanceRecords.findIndex(record => record.id === id);
  if (index !== -1) {
    attendanceRecords[index] = { ...attendanceRecords[index], ...updates };
    return attendanceRecords[index];
  }
  return null;
};

export const getAttendanceAnalytics = () => {
  const totalRecords = attendanceRecords.length;
  const presentDays = attendanceRecords.filter(r => r.status === 'Present').length;
  const absentDays = attendanceRecords.filter(r => r.status === 'Absent').length;
  const lateDays = attendanceRecords.filter(r => r.status === 'Late').length;
  const overtimeRecords = attendanceRecords.filter(r => r.overtimeHours > 0);
  const totalOvertimeHours = overtimeRecords.reduce((sum, r) => sum + r.overtimeHours, 0);
  
  return {
    totalRecords,
    presentDays,
    absentDays,
    lateDays,
    attendanceRate: totalRecords > 0 ? (presentDays / totalRecords * 100) : 0,
    totalOvertimeHours,
    avgOvertimeHours: overtimeRecords.length > 0 ? totalOvertimeHours / overtimeRecords.length : 0
  };
};

export const calculateOvertimeAmount = (employeeId, overtimeHours) => {
  const employee = employees.find(emp => emp.id === employeeId);
  if (!employee || overtimeHours <= 0) return 0;
  
  // Calculate hourly rate (monthly salary / 30 days / 8 hours)
  const hourlyRate = employee.salary.basic / (30 * 8);
  // Overtime is typically paid at 1.5x rate
  const overtimeRate = hourlyRate * 1.5;
  
  return Math.round(overtimeRate * overtimeHours);
};

export const formatTime = (timeString) => {
  if (!timeString) return '--';
  return timeString;
};

export const calculateTotalSalary = (employeeId, month, includeOvertimee = true) => {
  const employee = employees.find(emp => emp.id === employeeId);
  if (!employee) return null;

  const basicSalary = employee.salary.basic;
  const allowances = {
    da: employee.salary.da || 0,
    hra: employee.salary.hra || 0,
    transport: employee.salary.transport || 0,
    medical: employee.salary.medical || 0
  };

  // Calculate overtime if included
  let overtimeAmount = 0;
  if (includeOvertimee) {
    const attendanceRecord = attendanceRecords.find(r => 
      r.employeeId === employeeId && 
      r.date.includes(month) && 
      r.overtimeHours > 0
    );
    if (attendanceRecord) {
      overtimeAmount = calculateOvertimeAmount(employeeId, attendanceRecord.overtimeHours);
    }
  }

  const grossSalary = basicSalary + Object.values(allowances).reduce((sum, amt) => sum + amt, 0) + overtimeAmount;
  
  // Calculate deductions
  const pfEmployee = Math.round(basicSalary * 0.12); // 12% PF
  const tdsRecord = tdsRecords.find(tds => tds.employeeId === employeeId);
  const monthlyTds = tdsRecord ? tdsRecord.monthlyTds : 0;
  const insurance = 2000;
  const totalDeductions = pfEmployee + monthlyTds + insurance;
  
  const netSalary = grossSalary - totalDeductions;

  return {
    basicSalary,
    allowances,
    overtimeAmount,
    grossSalary,
    deductions: {
      pf: pfEmployee,
      tds: monthlyTds,
      insurance
    },
    totalDeductions,
    netSalary
  };
};

export const getSalaryAnalytics = () => {
  const totalEmployees = employees.length;
  const processedSalaries = salaryRecords.length;
  const totalSalaryPaid = salaryRecords.reduce((sum, record) => sum + record.netSalary, 0);
  const avgSalary = processedSalaries > 0 ? totalSalaryPaid / processedSalaries : 0;
  
  const currentMonth = new Date().toISOString().slice(0, 7);
  const currentMonthSalaries = salaryRecords.filter(r => r.salaryMonth === currentMonth);
  
  const departmentSalaries = {};
  employees.forEach(emp => {
    if (!departmentSalaries[emp.department]) {
      departmentSalaries[emp.department] = 0;
    }
    departmentSalaries[emp.department] += emp.salary.basic;
  });

  return {
    totalEmployees,
    processedSalaries,
    totalSalaryPaid,
    avgSalary,
    currentMonthProcessed: currentMonthSalaries.length,
    currentMonthTotal: currentMonthSalaries.reduce((sum, r) => sum + r.netSalary, 0),
    departmentSalaries,
    pendingProcessing: totalEmployees - currentMonthSalaries.length
  };
};

// PF & Gratuity Management Functions
let pfGratuityRecords = [];

export const getPfGratuityRecords = () => pfGratuityRecords;

export const calculatePfContribution = (employeeId, month) => {
  const employee = employees.find(emp => emp.id === employeeId);
  if (!employee) return null;

  const basicSalary = employee.salary.basic;
  const employeeContribution = Math.round(basicSalary * 0.12); // 12% employee contribution
  const employerContribution = Math.round(basicSalary * 0.12); // 12% employer contribution
  const totalContribution = employeeContribution + employerContribution;

  return {
    employeeId,
    employeeName: employee.fullName,
    month,
    basicSalary,
    employeeContribution,
    employerContribution,
    totalContribution
  };
};

export const calculateGratuityEligibility = (employeeId) => {
  const employee = employees.find(emp => emp.id === employeeId);
  if (!employee) return null;

  const joiningDate = new Date(employee.joiningDate);
  const currentDate = new Date();
  const yearsOfService = (currentDate - joiningDate) / (1000 * 60 * 60 * 24 * 365.25);
  
  // Gratuity eligibility after 5 years of service
  const isEligible = yearsOfService >= 5;
  const gratuityAmount = isEligible ? Math.round((employee.salary.basic * yearsOfService * 15) / 26) : 0;

  return {
    employeeId,
    employeeName: employee.fullName,
    joiningDate: employee.joiningDate,
    yearsOfService: Math.round(yearsOfService * 100) / 100,
    isEligible,
    gratuityAmount,
    eligibilityDate: isEligible ? employee.joiningDate : null
  };
};

export const addPfGratuityRecord = (recordData) => {
  const newRecord = {
    id: `PG${String(pfGratuityRecords.length + 1).padStart(3, '0')}`,
    ...recordData,
    createdDate: new Date().toISOString().split('T')[0],
    status: 'Active'
  };
  
  pfGratuityRecords.push(newRecord);
  return newRecord;
};

export const getPfGratuityAnalytics = () => {
  const totalRecords = pfGratuityRecords.length;
  const totalPfAmount = pfGratuityRecords
    .filter(r => r.type === 'PF')
    .reduce((sum, r) => sum + (r.amount || 0), 0);
  
  const totalGratuityAmount = pfGratuityRecords
    .filter(r => r.type === 'Gratuity')
    .reduce((sum, r) => sum + (r.amount || 0), 0);

  const eligibleEmployees = employees.filter(emp => {
    const joiningDate = new Date(emp.joiningDate);
    const yearsOfService = (new Date() - joiningDate) / (1000 * 60 * 60 * 24 * 365.25);
    return yearsOfService >= 5;
  }).length;

  return {
    totalRecords,
    totalPfAmount,
    totalGratuityAmount,
    eligibleEmployees,
    totalEmployees: employees.length,
    eligibilityRate: employees.length > 0 ? (eligibleEmployees / employees.length * 100) : 0
  };
};

// TDS Management Functions
export const nepaliTaxSlabs = [
  { min: 0, max: 500000, rate: 1, description: 'Up to NPR 5 Lakhs' },
  { min: 500000, max: 700000, rate: 10, description: 'NPR 5-7 Lakhs' },
  { min: 700000, max: 1000000, rate: 20, description: 'NPR 7-10 Lakhs' },
  { min: 1000000, max: 2000000, rate: 30, description: 'NPR 10-20 Lakhs' },
  { min: 2000000, max: Infinity, rate: 36, description: 'Above NPR 20 Lakhs' }
];

export const getTdsDeductions = (annualIncome) => {
  const basicExemption = 500000;
  const pfDeduction = Math.min(annualIncome * 0.12, 300000); // Max 3 lakhs
  const insuranceDeduction = 25000; // Life insurance deduction
  const taxableIncome = Math.max(0, annualIncome - basicExemption - pfDeduction - insuranceDeduction);
  
  return {
    basicExemption,
    pfDeduction,
    insuranceDeduction,
    totalDeductions: basicExemption + pfDeduction + insuranceDeduction,
    taxableIncome
  };
};

export const calculateTds = (employeeId, fiscalYear) => {
  const employee = employees.find(emp => emp.id === employeeId);
  if (!employee) return null;

  const annualIncome = employee.salary.basic * 12 + 
    (employee.salary.da || 0) * 12 + 
    (employee.salary.hra || 0) * 12 +
    (employee.salary.transport || 0) * 12;

  const deductions = getTdsDeductions(annualIncome);
  const taxableIncome = deductions.taxableIncome;
  
  let totalTax = 0;
  let remainingIncome = taxableIncome;

  nepaliTaxSlabs.forEach((slab, index) => {
    if (remainingIncome > 0) {
      const slabRange = slab.max - slab.min;
      const taxableInSlab = Math.min(remainingIncome, slabRange);
      const taxInSlab = (taxableInSlab * slab.rate) / 100;
      totalTax += taxInSlab;
      remainingIncome -= taxableInSlab;
    }
  });

  const monthlyTds = Math.round(totalTax / 12);

  return {
    employeeId,
    employeeName: employee.fullName,
    fiscalYear,
    annualIncome,
    deductions: deductions.totalDeductions,
    taxableIncome,
    annualTax: Math.round(totalTax),
    monthlyTds,
    effectiveRate: taxableIncome > 0 ? ((totalTax / taxableIncome) * 100).toFixed(2) : 0
  };
};

export const addTdsRecord = (recordData) => {
  const newRecord = {
    id: `TDS${String(tdsRecords.length + 1).padStart(3, '0')}`,
    ...recordData,
    createdDate: new Date().toISOString().split('T')[0],
    status: 'Active'
  };
  
  tdsRecords.push(newRecord);
  return newRecord;
};

export const getTdsAnalytics = () => {
  const totalRecords = tdsRecords.length;
  const totalAnnualTax = tdsRecords.reduce((sum, r) => sum + (r.annualTax || 0), 0);
  const totalMonthlyTds = tdsRecords.reduce((sum, r) => sum + (r.monthlyTds || 0), 0);
  const avgTaxRate = tdsRecords.length > 0
    ? tdsRecords.reduce((sum, r) => sum + parseFloat(r.effectiveRate || 0), 0) / tdsRecords.length
    : 0;

  return {
    totalRecords,
    totalAnnualTax,
    totalMonthlyTds,
    avgTaxRate: avgTaxRate.toFixed(2),
    totalEmployees: employees.length,
    processedPercentage: employees.length > 0 ? (totalRecords / employees.length * 100) : 0
  };
};

// Payslip Management Functions
export const getPayslipAnalytics = () => {
  const currentMonth = new Date().toISOString().slice(0, 7);
  const currentMonthPayslips = salaryRecords.filter(r => r.salaryMonth === currentMonth);
  
  const totalGenerated = salaryRecords.length;
  const currentMonthTotal = currentMonthPayslips.reduce((sum, r) => sum + r.netSalary, 0);
  const paidPayslips = salaryRecords.filter(r => r.status === 'Paid').length;
  const pendingPayslips = salaryRecords.filter(r => r.status === 'Processed').length;

  return {
    totalGenerated,
    currentMonthGenerated: currentMonthPayslips.length,
    currentMonthTotal,
    paidPayslips,
    pendingPayslips,
    totalEmployees: employees.length,
    generationRate: employees.length > 0 ? (currentMonthPayslips.length / employees.length * 100) : 0
  };
};

export default {
  departments,
  positions,
  employmentStatus,
  salaryComponents,
  leaveTypes,
  getEmployees,
  getEmployeeById,
  addEmployee,
  updateEmployee,
  getAttendanceRecords,
  getSalaryRecords,
  getPFRecords,
  getTDSRecords,
  getTdsRecords,
  getHRAnalytics,
  generatePayslip,
  addAttendanceRecord,
  processSalary,
  updateAttendanceRecord,
  getAttendanceAnalytics,
  calculateOvertimeAmount,
  formatTime,
  calculateTotalSalary,
  getSalaryAnalytics,
  getPfGratuityRecords,
  calculatePfContribution,
  calculateGratuityEligibility,
  addPfGratuityRecord,
  getPfGratuityAnalytics,
  nepaliTaxSlabs,
  getTdsDeductions,
  calculateTds,
  addTdsRecord,
  getTdsAnalytics,
  getPayslipAnalytics
};