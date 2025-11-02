// User Management Data for Nepal Microfinance
import { addDays, subDays, format } from 'date-fns';

// User roles and permissions structure for Nepal microfinance
const roles = [
  'Super Admin', 'System Admin', 'Branch Manager', 'Assistant Manager', 
  'Credit Officer', 'Loan Officer', 'Cashier', 'Accountant', 
  'Compliance Officer', 'Audit Officer', 'HR Officer', 'IT Officer', 
  'Customer Service Officer', 'Field Officer', 'Collection Agent'
];

const departments = [
  'Administration', 'Credit Department', 'Operations', 'Finance', 
  'HR & Admin', 'IT Department', 'Compliance', 'Audit', 
  'Customer Service', 'Marketing', 'Risk Management', 'Training'
];

export const permissions = [
  { module: 'Dashboard', actions: ['view', 'export'] },
  { module: 'Customer Management', actions: ['view', 'create', 'edit', 'delete', 'approve'] },
  { module: 'Loan Management', actions: ['view', 'create', 'edit', 'delete', 'approve', 'disburse'] },
  { module: 'Savings Management', actions: ['view', 'create', 'edit', 'delete', 'approve'] },
  { module: 'Branch Management', actions: ['view', 'create', 'edit', 'delete'] },
  { module: 'Accounting', actions: ['view', 'create', 'edit', 'delete', 'post', 'approve'] },
  { module: 'Teller Operations', actions: ['view', 'deposit', 'withdraw', 'transfer', 'balance'] },
  { module: 'Reports', actions: ['view', 'generate', 'export', 'schedule'] },
  { module: 'User Management', actions: ['view', 'create', 'edit', 'delete', 'reset_password'] },
  { module: 'System Settings', actions: ['view', 'configure', 'backup', 'restore'] },
  { module: 'Audit & Risk', actions: ['view', 'create', 'edit', 'approve'] },
  { module: 'Compliance', actions: ['view', 'create', 'edit', 'submit'] },
  { module: 'MIS Analytics', actions: ['view', 'analyze', 'export'] },
  { module: 'HR & Payroll', actions: ['view', 'create', 'edit', 'process', 'approve'] }
];

// Generate user accounts data with Nepal names and microfinance roles
export const userAccountsData = [
  {
    id: 'USER001',
    username: 'ramesh.sharma',
    employeeId: 'EMP001',
    fullName: 'Ramesh Kumar Sharma',
    email: 'ramesh.sharma@nmb.com.np',
    phone: '+977-9841234567',
    role: 'Branch Manager',
    department: 'Operations',
    branch: 'Kathmandu Main',
    status: 'Active',
    createdDate: '2023-01-15',
    lastLogin: '2024-03-10 09:15:22',
    loginCount: 1247,
    passwordLastChanged: '2024-02-15',
    mfaEnabled: true,
    accountLocked: false,
    permissions: ['customer_management:all', 'loan_management:approve', 'reports:all', 'teller:all'],
    supervisor: 'Sita Gurung',
    profilePicture: null,
    emergencyContact: {
      name: 'Sita Sharma',
      relationship: 'Wife',
      phone: '+977-9841234568'
    },
    address: {
      district: 'Kathmandu',
      municipality: 'Kathmandu Metropolitan City',
      ward: 12,
      tole: 'New Baneshwor'
    }
  },
  {
    id: 'USER002',
    username: 'sita.gurung',
    employeeId: 'EMP002',
    fullName: 'Sita Gurung',
    email: 'sita.gurung@nmb.com.np',
    phone: '+977-9841234569',
    role: 'System Admin',
    department: 'IT Department',
    branch: 'Head Office',
    status: 'Active',
    createdDate: '2022-11-01',
    lastLogin: '2024-03-10 11:30:45',
    loginCount: 2156,
    passwordLastChanged: '2024-03-01',
    mfaEnabled: true,
    accountLocked: false,
    permissions: ['system:all', 'user_management:all', 'audit:view', 'reports:all'],
    supervisor: 'Krishna Karki',
    profilePicture: null,
    emergencyContact: {
      name: 'Maya Gurung',
      relationship: 'Mother',
      phone: '+977-9841234570'
    },
    address: {
      district: 'Lalitpur',
      municipality: 'Lalitpur Sub-Metropolitan City',
      ward: 8,
      tole: 'Pulchowk'
    }
  },
  {
    id: 'USER003',
    username: 'binod.thapa',
    employeeId: 'EMP003',
    fullName: 'Binod Thapa',
    email: 'binod.thapa@nmb.com.np',
    phone: '+977-9841234571',
    role: 'Credit Officer',
    department: 'Credit Department',
    branch: 'Pokhara',
    status: 'Active',
    createdDate: '2023-03-10',
    lastLogin: '2024-03-09 16:45:12',
    loginCount: 876,
    passwordLastChanged: '2024-01-20',
    mfaEnabled: false,
    accountLocked: false,
    permissions: ['loan_management:create_edit', 'customer_management:view_edit', 'reports:view'],
    supervisor: 'Ramesh Sharma',
    profilePicture: null,
    emergencyContact: {
      name: 'Kamala Thapa',
      relationship: 'Wife',
      phone: '+977-9841234572'
    },
    address: {
      district: 'Kaski',
      municipality: 'Pokhara Metropolitan City',
      ward: 15,
      tole: 'Lakeside'
    }
  },
  {
    id: 'USER004',
    username: 'gita.maharjan',
    employeeId: 'EMP004',
    fullName: 'Gita Maharjan',
    email: 'gita.maharjan@nmb.com.np',
    phone: '+977-9841234573',
    role: 'Cashier',
    department: 'Operations',
    branch: 'Bhaktapur',
    status: 'Active',
    createdDate: '2023-06-20',
    lastLogin: '2024-03-10 08:20:33',
    loginCount: 654,
    passwordLastChanged: '2023-12-15',
    mfaEnabled: true,
    accountLocked: false,
    permissions: ['teller:all', 'customer_management:view', 'reports:view'],
    supervisor: 'Ramesh Sharma',
    profilePicture: null,
    emergencyContact: {
      name: 'Raj Kumar Maharjan',
      relationship: 'Husband',
      phone: '+977-9841234574'
    },
    address: {
      district: 'Bhaktapur',
      municipality: 'Bhaktapur Municipality',
      ward: 5,
      tole: 'Durbar Square'
    }
  },
  {
    id: 'USER005',
    username: 'hari.nepal',
    employeeId: 'EMP005',
    fullName: 'Hari Prasad Nepal',
    email: 'hari.nepal@nmb.com.np',
    phone: '+977-9841234575',
    role: 'Compliance Officer',
    department: 'Compliance',
    branch: 'Head Office',
    status: 'Inactive',
    createdDate: '2022-08-15',
    lastLogin: '2024-02-28 17:30:11',
    loginCount: 1453,
    passwordLastChanged: '2023-11-10',
    mfaEnabled: true,
    accountLocked: false,
    permissions: ['compliance:all', 'audit:view', 'reports:compliance'],
    supervisor: 'Krishna Karki',
    profilePicture: null,
    emergencyContact: {
      name: 'Shanti Nepal',
      relationship: 'Wife',
      phone: '+977-9841234576'
    },
    address: {
      district: 'Kathmandu',
      municipality: 'Kathmandu Metropolitan City',
      ward: 9,
      tole: 'Dillibazar'
    }
  },
  {
    id: 'USER006',
    username: 'krishna.karki',
    employeeId: 'EMP006',
    fullName: 'Krishna Karki',
    email: 'krishna.karki@nmb.com.np',
    phone: '+977-9841234577',
    role: 'Super Admin',
    department: 'Administration',
    branch: 'Head Office',
    status: 'Active',
    createdDate: '2022-01-01',
    lastLogin: '2024-03-10 07:45:00',
    loginCount: 3245,
    passwordLastChanged: '2024-03-05',
    mfaEnabled: true,
    accountLocked: false,
    permissions: ['system:full_access'],
    supervisor: null,
    profilePicture: null,
    emergencyContact: {
      name: 'Radha Karki',
      relationship: 'Wife',
      phone: '+977-9841234578'
    },
    address: {
      district: 'Kathmandu',
      municipality: 'Kathmandu Metropolitan City',
      ward: 32,
      tole: 'Koteshwor'
    }
  }
];

// Role definitions with permissions
export const roleDefinitions = [
  {
    roleName: 'Super Admin',
    description: 'Full system access with all administrative privileges',
    level: 1,
    permissions: permissions.map(p => p.module + ':' + p.actions.join(',')),
    userCount: userAccountsData.filter(u => u.role === 'Super Admin').length,
    createdDate: '2022-01-01',
    modifiedDate: '2024-01-15',
    isSystemRole: true,
    canDelete: false
  },
  {
    roleName: 'System Admin',
    description: 'System administration and user management privileges',
    level: 2,
    permissions: ['system:view,configure', 'user_management:all', 'audit:view', 'reports:all'],
    userCount: userAccountsData.filter(u => u.role === 'System Admin').length,
    createdDate: '2022-01-01',
    modifiedDate: '2024-02-10',
    isSystemRole: true,
    canDelete: false
  },
  {
    roleName: 'Branch Manager',
    description: 'Branch operations management and oversight',
    level: 3,
    permissions: [
      'customer_management:all', 'loan_management:all', 'savings:all', 
      'teller:all', 'reports:all', 'branch:manage'
    ],
    userCount: userAccountsData.filter(u => u.role === 'Branch Manager').length,
    createdDate: '2022-01-01',
    modifiedDate: '2024-01-20',
    isSystemRole: false,
    canDelete: true
  },
  {
    roleName: 'Credit Officer',
    description: 'Credit assessment and loan management',
    level: 4,
    permissions: [
      'loan_management:create,edit,view', 'customer_management:view,edit', 
      'reports:credit', 'compliance:view'
    ],
    userCount: userAccountsData.filter(u => u.role === 'Credit Officer').length,
    createdDate: '2022-01-01',
    modifiedDate: '2023-12-15',
    isSystemRole: false,
    canDelete: true
  },
  {
    roleName: 'Cashier',
    description: 'Teller operations and cash handling',
    level: 5,
    permissions: [
      'teller:all', 'customer_management:view', 'savings:deposit,withdraw', 
      'reports:teller'
    ],
    userCount: userAccountsData.filter(u => u.role === 'Cashier').length,
    createdDate: '2022-01-01',
    modifiedDate: '2023-11-30',
    isSystemRole: false,
    canDelete: true
  },
  {
    roleName: 'Compliance Officer',
    description: 'Regulatory compliance and monitoring',
    level: 4,
    permissions: [
      'compliance:all', 'audit:view', 'reports:compliance', 
      'risk_management:view'
    ],
    userCount: userAccountsData.filter(u => u.role === 'Compliance Officer').length,
    createdDate: '2022-01-01',
    modifiedDate: '2024-02-01',
    isSystemRole: false,
    canDelete: true
  }
];

// Access control data with session management
export const accessControlData = [
  {
    id: 'SESSION001',
    userId: 'USER001',
    username: 'ramesh.sharma',
    sessionId: 'SES_2024031009152245',
    ipAddress: '192.168.1.105',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    loginTime: '2024-03-10 09:15:22',
    lastActivity: '2024-03-10 11:45:30',
    status: 'Active',
    location: 'Kathmandu, Nepal',
    device: 'Desktop - Windows 10',
    loginMethod: 'Username/Password + MFA',
    failedAttempts: 0,
    sessionDuration: '2h 30m',
    actions: ['Login', 'View Dashboard', 'Customer Search', 'Loan Approval', 'Report Generation']
  },
  {
    id: 'SESSION002',
    userId: 'USER002',
    username: 'sita.gurung',
    sessionId: 'SES_2024031011304598',
    ipAddress: '192.168.1.102',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120.0.0.0',
    loginTime: '2024-03-10 11:30:45',
    lastActivity: '2024-03-10 11:55:12',
    status: 'Active',
    location: 'Lalitpur, Nepal',
    device: 'Desktop - Windows 11',
    loginMethod: 'Username/Password + MFA',
    failedAttempts: 0,
    sessionDuration: '25m',
    actions: ['Login', 'User Management', 'System Configuration', 'Audit Review']
  },
  {
    id: 'SESSION003',
    userId: 'USER003',
    username: 'binod.thapa',
    sessionId: 'SES_2024030916451287',
    ipAddress: '192.168.2.110',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Firefox/122.0',
    loginTime: '2024-03-09 16:45:12',
    lastActivity: '2024-03-09 17:30:45',
    status: 'Ended',
    location: 'Pokhara, Nepal',
    device: 'Desktop - Windows 10',
    loginMethod: 'Username/Password',
    failedAttempts: 1,
    sessionDuration: '45m',
    actions: ['Login', 'Loan Application Review', 'Customer Verification', 'Logout']
  },
  {
    id: 'SESSION004',
    userId: 'USER004',
    username: 'gita.maharjan',
    sessionId: 'SES_2024031008203398',
    ipAddress: '192.168.3.115',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Edge/120.0.0.0',
    loginTime: '2024-03-10 08:20:33',
    lastActivity: '2024-03-10 12:15:20',
    status: 'Active',
    location: 'Bhaktapur, Nepal',
    device: 'Desktop - Windows 10',
    loginMethod: 'Username/Password + MFA',
    failedAttempts: 0,
    sessionDuration: '3h 55m',
    actions: ['Login', 'Cash Deposit', 'Cash Withdrawal', 'Balance Inquiry', 'Daily Closing']
  },
  {
    id: 'SESSION005',
    userId: 'USER006',
    username: 'krishna.karki',
    sessionId: 'SES_2024031007450012',
    ipAddress: '192.168.1.100',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/121.0.0.0',
    loginTime: '2024-03-10 07:45:00',
    lastActivity: '2024-03-10 12:00:15',
    status: 'Active',
    location: 'Kathmandu, Nepal',
    device: 'Desktop - Windows 11',
    loginMethod: 'Username/Password + MFA',
    failedAttempts: 0,
    sessionDuration: '4h 15m',
    actions: ['Login', 'System Monitoring', 'User Management', 'Security Review', 'Configuration Update']
  }
];

// Activity logs with comprehensive tracking
export const activityLogsData = [
  {
    id: 'LOG001',
    timestamp: '2024-03-10 11:45:30',
    userId: 'USER001',
    username: 'ramesh.sharma',
    action: 'Loan Approval',
    module: 'Loan Management',
    details: 'Approved loan application LA2024001245 for रू 500,000',
    ipAddress: '192.168.1.105',
    userAgent: 'Chrome 120.0.0.0',
    severity: 'High',
    category: 'Transaction',
    result: 'Success',
    affectedRecord: 'LA2024001245',
    oldValue: 'Status: Pending',
    newValue: 'Status: Approved',
    sessionId: 'SES_2024031009152245'
  },
  {
    id: 'LOG002',
    timestamp: '2024-03-10 11:30:45',
    userId: 'USER002',
    username: 'sita.gurung',
    action: 'User Creation',
    module: 'User Management',
    details: 'Created new user account for Maya Shrestha',
    ipAddress: '192.168.1.102',
    userAgent: 'Chrome 120.0.0.0',
    severity: 'Medium',
    category: 'Administrative',
    result: 'Success',
    affectedRecord: 'USER007',
    oldValue: 'N/A',
    newValue: 'User: maya.shrestha, Role: Field Officer',
    sessionId: 'SES_2024031011304598'
  },
  {
    id: 'LOG003',
    timestamp: '2024-03-10 10:15:22',
    userId: 'USER004',
    username: 'gita.maharjan',
    action: 'Cash Deposit',
    module: 'Teller Operations',
    details: 'Cash deposit of रू 25,000 to account ACC001245',
    ipAddress: '192.168.3.115',
    userAgent: 'Edge 120.0.0.0',
    severity: 'Medium',
    category: 'Transaction',
    result: 'Success',
    affectedRecord: 'ACC001245',
    oldValue: 'Balance: रू 75,000',
    newValue: 'Balance: रू 100,000',
    sessionId: 'SES_2024031008203398'
  },
  {
    id: 'LOG004',
    timestamp: '2024-03-10 09:45:15',
    userId: 'USER001',
    username: 'ramesh.sharma',
    action: 'Report Generation',
    module: 'Reports',
    details: 'Generated Branch Performance Report for February 2024',
    ipAddress: '192.168.1.105',
    userAgent: 'Chrome 120.0.0.0',
    severity: 'Low',
    category: 'Reporting',
    result: 'Success',
    affectedRecord: 'RPT_BRANCH_202402',
    oldValue: 'N/A',
    newValue: 'Report Generated: Branch_Performance_Feb2024.pdf',
    sessionId: 'SES_2024031009152245'
  },
  {
    id: 'LOG005',
    timestamp: '2024-03-10 08:30:12',
    userId: 'USER003',
    username: 'binod.thapa',
    action: 'Login Attempt Failed',
    module: 'Authentication',
    details: 'Failed login attempt - incorrect password',
    ipAddress: '192.168.2.110',
    userAgent: 'Firefox 122.0',
    severity: 'High',
    category: 'Security',
    result: 'Failed',
    affectedRecord: 'USER003',
    oldValue: 'Failed Attempts: 0',
    newValue: 'Failed Attempts: 1',
    sessionId: null
  },
  {
    id: 'LOG006',
    timestamp: '2024-03-09 17:20:45',
    userId: 'USER006',
    username: 'krishna.karki',
    action: 'System Configuration Update',
    module: 'System Settings',
    details: 'Updated interest rate parameters',
    ipAddress: '192.168.1.100',
    userAgent: 'Chrome 121.0.0.0',
    severity: 'High',
    category: 'Configuration',
    result: 'Success',
    affectedRecord: 'CONFIG_INTEREST_RATES',
    oldValue: 'Savings Rate: 8.5%, Loan Rate: 15%',
    newValue: 'Savings Rate: 9%, Loan Rate: 15.5%',
    sessionId: 'SES_2024030917203412'
  }
];

// User management statistics
export const userManagementStats = {
  totalUsers: userAccountsData.length,
  activeUsers: userAccountsData.filter(u => u.status === 'Active').length,
  inactiveUsers: userAccountsData.filter(u => u.status === 'Inactive').length,
  lockedUsers: userAccountsData.filter(u => u.accountLocked).length,
  mfaEnabledUsers: userAccountsData.filter(u => u.mfaEnabled).length,
  totalRoles: roleDefinitions.length,
  systemRoles: roleDefinitions.filter(r => r.isSystemRole).length,
  customRoles: roleDefinitions.filter(r => !r.isSystemRole).length,
  activeSessions: accessControlData.filter(s => s.status === 'Active').length,
  totalSessions: accessControlData.length,
  failedLogins: activityLogsData.filter(log => log.action === 'Login Attempt Failed').length,
  securityIncidents: activityLogsData.filter(log => log.severity === 'High' && log.category === 'Security').length
};

// Security metrics for dashboard
export const securityMetrics = {
  passwordStrength: {
    strong: 4,
    medium: 1,
    weak: 1
  },
  loginActivity: [
    { date: '2024-03-06', logins: 25, failed: 2 },
    { date: '2024-03-07', logins: 28, failed: 1 },
    { date: '2024-03-08', logins: 22, failed: 3 },
    { date: '2024-03-09', logins: 26, failed: 1 },
    { date: '2024-03-10', logins: 31, failed: 1 }
  ],
  accessPatterns: [
    { hour: '08:00', count: 15 },
    { hour: '09:00', count: 25 },
    { hour: '10:00', count: 20 },
    { hour: '11:00', count: 18 },
    { hour: '12:00', count: 10 },
    { hour: '13:00', count: 8 },
    { hour: '14:00', count: 22 },
    { hour: '15:00', count: 19 },
    { hour: '16:00', count: 16 },
    { hour: '17:00', count: 12 }
  ]
};

// Utility functions
export const getUserById = (userId) => {
  return userAccountsData.find(user => user.id === userId);
};

export const getRolePermissions = (roleName) => {
  const role = roleDefinitions.find(r => r.roleName === roleName);
  return role ? role.permissions : [];
};

export const getActiveSessionsForUser = (userId) => {
  return accessControlData.filter(session => 
    session.userId === userId && session.status === 'Active'
  );
};

export const getUserActivityLogs = (userId, limit = 10) => {
  return activityLogsData
    .filter(log => log.userId === userId)
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
    .slice(0, limit);
};

export const getSecurityAlerts = () => {
  const alerts = [];
  
  // Check for failed login attempts
  const recentFailedLogins = activityLogsData.filter(log => 
    log.action === 'Login Attempt Failed' && 
    new Date(log.timestamp) > new Date(Date.now() - 24 * 60 * 60 * 1000)
  );
  
  if (recentFailedLogins.length > 5) {
    alerts.push({
      type: 'warning',
      message: `${recentFailedLogins.length} failed login attempts in last 24 hours`,
      severity: 'Medium'
    });
  }
  
  // Check for users without MFA
  const usersWithoutMFA = userAccountsData.filter(u => !u.mfaEnabled && u.status === 'Active');
  if (usersWithoutMFA.length > 0) {
    alerts.push({
      type: 'info',
      message: `${usersWithoutMFA.length} active users without MFA enabled`,
      severity: 'Low'
    });
  }
  
  // Check for long sessions
  const longSessions = accessControlData.filter(s => 
    s.status === 'Active' && 
    parseInt(s.sessionDuration.split('h')[0]) > 6
  );
  
  if (longSessions.length > 0) {
    alerts.push({
      type: 'warning',
      message: `${longSessions.length} sessions active for more than 6 hours`,
      severity: 'Medium'
    });
  }
  
  return alerts;
};