// Digital Channels Data for Nepal Microfinance
import { addDays, subDays, format } from 'date-fns';

// Online Banking Data with Nepal features
export const onlineBankingData = [
  {
    id: 'OB001',
    customerId: 'CUST001245',
    customerName: 'Ram Bahadur Thapa',
    username: 'ram.thapa123',
    email: 'ram.thapa@gmail.com',
    phone: '+977-9841234567',
    accountNumber: 'ACC001245',
    registrationDate: '2023-05-15',
    lastLogin: '2024-03-10 09:15:22',
    status: 'Active',
    services: ['Fund Transfer', 'Balance Inquiry', 'Statement Download', 'Bill Payment', 'Loan Status'],
    deviceRegistered: ['Mobile - Android', 'Desktop - Chrome'],
    transactionLimit: {
      daily: 100000,
      monthly: 2000000,
      used: 25000
    },
    securitySettings: {
      mfaEnabled: true,
      loginNotifications: true,
      transactionAlerts: true,
      sessionTimeout: 15
    },
    lastTransactions: [
      { date: '2024-03-10', type: 'Fund Transfer', amount: 15000, status: 'Success' },
      { date: '2024-03-09', type: 'Bill Payment', amount: 5000, status: 'Success' },
      { date: '2024-03-08', type: 'Balance Inquiry', amount: 0, status: 'Success' }
    ]
  },
  {
    id: 'OB002',
    customerId: 'CUST001246',
    customerName: 'Sita Devi Sharma',
    username: 'sita.sharma456',
    email: 'sita.sharma@yahoo.com',
    phone: '+977-9841234568',
    accountNumber: 'ACC001246',
    registrationDate: '2023-08-20',
    lastLogin: '2024-03-09 14:30:45',
    status: 'Active',
    services: ['Fund Transfer', 'Balance Inquiry', 'Statement Download', 'Mobile Recharge'],
    deviceRegistered: ['Mobile - iOS'],
    transactionLimit: {
      daily: 50000,
      monthly: 1000000,
      used: 12000
    },
    securitySettings: {
      mfaEnabled: false,
      loginNotifications: true,
      transactionAlerts: true,
      sessionTimeout: 10
    },
    lastTransactions: [
      { date: '2024-03-09', type: 'Mobile Recharge', amount: 500, status: 'Success' },
      { date: '2024-03-07', type: 'Fund Transfer', amount: 8000, status: 'Success' }
    ]
  },
  {
    id: 'OB003',
    customerId: 'CUST001247',
    customerName: 'Hari Prasad Poudel',
    username: 'hari.poudel789',
    email: 'hari.poudel@hotmail.com',
    phone: '+977-9841234569',
    accountNumber: 'ACC001247',
    registrationDate: '2023-12-10',
    lastLogin: '2024-02-25 16:45:12',
    status: 'Suspended',
    services: ['Balance Inquiry', 'Statement Download'],
    deviceRegistered: ['Desktop - Firefox'],
    transactionLimit: {
      daily: 25000,
      monthly: 500000,
      used: 0
    },
    securitySettings: {
      mfaEnabled: false,
      loginNotifications: false,
      transactionAlerts: true,
      sessionTimeout: 5
    },
    lastTransactions: [
      { date: '2024-02-25', type: 'Balance Inquiry', amount: 0, status: 'Success' }
    ]
  },
  {
    id: 'OB004',
    customerId: 'CUST001248',
    customerName: 'Maya Gurung',
    username: 'maya.gurung321',
    email: 'maya.gurung@gmail.com',
    phone: '+977-9841234570',
    accountNumber: 'ACC001248',
    registrationDate: '2024-01-08',
    lastLogin: '2024-03-10 11:20:33',
    status: 'Active',
    services: ['Fund Transfer', 'Balance Inquiry', 'Statement Download', 'Bill Payment', 'QR Payment'],
    deviceRegistered: ['Mobile - Android', 'Tablet - Android'],
    transactionLimit: {
      daily: 150000,
      monthly: 3000000,
      used: 45000
    },
    securitySettings: {
      mfaEnabled: true,
      loginNotifications: true,
      transactionAlerts: true,
      sessionTimeout: 20
    },
    lastTransactions: [
      { date: '2024-03-10', type: 'QR Payment', amount: 2500, status: 'Success' },
      { date: '2024-03-10', type: 'Fund Transfer', amount: 25000, status: 'Success' },
      { date: '2024-03-09', type: 'Bill Payment', amount: 12000, status: 'Success' }
    ]
  }
];

// Mobile Banking Data
export const mobileBankingData = [
  {
    id: 'MB001',
    customerId: 'CUST001245',
    customerName: 'Ram Bahadur Thapa',
    phoneNumber: '+977-9841234567',
    appVersion: '2.1.5',
    deviceModel: 'Samsung Galaxy A54',
    osVersion: 'Android 13',
    registrationDate: '2023-06-01',
    lastActive: '2024-03-10 12:30:15',
    status: 'Active',
    features: ['Balance Check', 'Fund Transfer', 'QR Payment', 'Bill Payment', 'Mobile Recharge', 'Loan EMI'],
    pushNotifications: true,
    biometricEnabled: true,
    locationServices: true,
    transactionPin: true,
    monthlyTransactions: 45,
    totalTransactionAmount: 125000,
    securityIncidents: 0,
    lastUpdate: '2024-02-15'
  },
  {
    id: 'MB002',
    customerId: 'CUST001246',
    customerName: 'Sita Devi Sharma',
    phoneNumber: '+977-9841234568',
    appVersion: '2.1.3',
    deviceModel: 'iPhone 13',
    osVersion: 'iOS 16.5',
    registrationDate: '2023-08-25',
    lastActive: '2024-03-09 18:45:22',
    status: 'Active',
    features: ['Balance Check', 'Fund Transfer', 'QR Payment', 'Mobile Recharge'],
    pushNotifications: true,
    biometricEnabled: true,
    locationServices: false,
    transactionPin: true,
    monthlyTransactions: 22,
    totalTransactionAmount: 65000,
    securityIncidents: 0,
    lastUpdate: '2024-01-20'
  },
  {
    id: 'MB003',
    customerId: 'CUST001249',
    customerName: 'Binod Chaudhary',
    phoneNumber: '+977-9841234571',
    appVersion: '2.0.8',
    deviceModel: 'Xiaomi Redmi Note 12',
    osVersion: 'Android 12',
    registrationDate: '2023-10-12',
    lastActive: '2024-03-08 08:15:33',
    status: 'Inactive',
    features: ['Balance Check', 'Fund Transfer'],
    pushNotifications: false,
    biometricEnabled: false,
    locationServices: true,
    transactionPin: true,
    monthlyTransactions: 8,
    totalTransactionAmount: 15000,
    securityIncidents: 1,
    lastUpdate: '2023-12-10'
  },
  {
    id: 'MB004',
    customerId: 'CUST001250',
    customerName: 'Kamala Rai',
    phoneNumber: '+977-9841234572',
    appVersion: '2.1.5',
    deviceModel: 'OnePlus Nord CE 3',
    osVersion: 'Android 13',
    registrationDate: '2024-02-05',
    lastActive: '2024-03-10 16:20:11',
    status: 'Active',
    features: ['Balance Check', 'Fund Transfer', 'QR Payment', 'Bill Payment', 'Mobile Recharge', 'Insurance Premium'],
    pushNotifications: true,
    biometricEnabled: true,
    locationServices: true,
    transactionPin: true,
    monthlyTransactions: 35,
    totalTransactionAmount: 95000,
    securityIncidents: 0,
    lastUpdate: '2024-02-05'
  }
];

// ATM Management Data
export const atmData = [
  {
    id: 'ATM001',
    atmId: 'NMB_KTM_001',
    location: 'New Baneshwor, Kathmandu',
    address: 'New Baneshwor Chowk, Ward 32, Kathmandu',
    branchCode: 'KTM001',
    installationDate: '2022-05-15',
    manufacturer: 'NCR Corporation',
    model: 'NCR SelfServ 84',
    status: 'Active',
    cashCapacity: 2000000,
    currentCash: 1450000,
    lastRefill: '2024-03-08 10:30:00',
    nextRefillDue: '2024-03-12',
    dailyTransactionLimit: 500000,
    monthlyTransactions: 1245,
    uptime: 98.5,
    lastMaintenance: '2024-02-20',
    nextMaintenance: '2024-04-20',
    networkProvider: 'Nepal Telecom',
    powerBackup: 'UPS + Generator',
    securityFeatures: ['CCTV', 'Alarm System', 'Vibration Sensor'],
    transactions: {
      today: 45,
      week: 312,
      month: 1245
    },
    denominations: [
      { value: 1000, count: 800 },
      { value: 500, count: 600 },
      { value: 100, count: 450 }
    ]
  },
  {
    id: 'ATM002',
    atmId: 'NMB_PKR_001',
    location: 'Lakeside, Pokhara',
    address: 'Lakeside Road, Ward 6, Pokhara',
    branchCode: 'PKR001',
    installationDate: '2022-08-20',
    manufacturer: 'Diebold Nixdorf',
    model: 'DN Series CINEO C4060',
    status: 'Active',
    cashCapacity: 1500000,
    currentCash: 950000,
    lastRefill: '2024-03-09 14:15:00',
    nextRefillDue: '2024-03-13',
    dailyTransactionLimit: 400000,
    monthlyTransactions: 956,
    uptime: 96.2,
    lastMaintenance: '2024-02-15',
    nextMaintenance: '2024-04-15',
    networkProvider: 'Ncell',
    powerBackup: 'UPS',
    securityFeatures: ['CCTV', 'Alarm System'],
    transactions: {
      today: 32,
      week: 198,
      month: 956
    },
    denominations: [
      { value: 1000, count: 500 },
      { value: 500, count: 400 },
      { value: 100, count: 350 }
    ]
  },
  {
    id: 'ATM003',
    atmId: 'NMB_BKT_001',
    location: 'Durbar Square, Bhaktapur',
    address: 'Durbar Square Area, Ward 8, Bhaktapur',
    branchCode: 'BKT001',
    installationDate: '2023-01-10',
    manufacturer: 'Wincor Nixdorf',
    model: 'ProCash 2050xe',
    status: 'Out of Service',
    cashCapacity: 1200000,
    currentCash: 0,
    lastRefill: '2024-03-05 09:00:00',
    nextRefillDue: '2024-03-11',
    dailyTransactionLimit: 300000,
    monthlyTransactions: 654,
    uptime: 85.3,
    lastMaintenance: '2024-03-06',
    nextMaintenance: '2024-03-15',
    networkProvider: 'Smart Telecom',
    powerBackup: 'UPS',
    securityFeatures: ['CCTV', 'Alarm System', 'Motion Detector'],
    transactions: {
      today: 0,
      week: 45,
      month: 654
    },
    denominations: [
      { value: 1000, count: 0 },
      { value: 500, count: 0 },
      { value: 100, count: 0 }
    ]
  },
  {
    id: 'ATM004',
    atmId: 'NMB_CHT_001',
    location: 'Ratna Park, Chitwan',
    address: 'Ratna Chowk, Bharatpur-10, Chitwan',
    branchCode: 'CHT001',
    installationDate: '2023-06-05',
    manufacturer: 'Hyosung',
    model: 'Hyosung 2700CE',
    status: 'Active',
    cashCapacity: 1800000,
    currentCash: 1200000,
    lastRefill: '2024-03-07 11:45:00',
    nextRefillDue: '2024-03-14',
    dailyTransactionLimit: 450000,
    monthlyTransactions: 1105,
    uptime: 97.8,
    lastMaintenance: '2024-02-25',
    nextMaintenance: '2024-04-25',
    networkProvider: 'Nepal Telecom',
    powerBackup: 'UPS + Solar',
    securityFeatures: ['CCTV', 'Alarm System', 'GPS Tracking'],
    transactions: {
      today: 38,
      week: 245,
      month: 1105
    },
    denominations: [
      { value: 1000, count: 700 },
      { value: 500, count: 500 },
      { value: 100, count: 400 }
    ]
  }
];

// Channel Reports Data
export const channelReportsData = {
  overview: {
    totalUsers: onlineBankingData.length + mobileBankingData.length,
    activeUsers: onlineBankingData.filter(u => u.status === 'Active').length + 
                 mobileBankingData.filter(u => u.status === 'Active').length,
    totalATMs: atmData.length,
    activeATMs: atmData.filter(atm => atm.status === 'Active').length,
    monthlyTransactions: 15467,
    totalTransactionValue: 45600000
  },
  channelUsage: [
    { channel: 'Mobile Banking', users: 2845, transactions: 8965, percentage: 58 },
    { channel: 'Online Banking', users: 1567, transactions: 4502, percentage: 29 },
    { channel: 'ATM', users: 3245, transactions: 2000, percentage: 13 }
  ],
  transactionTrends: [
    { month: 'Oct 2023', mobile: 6500, online: 3200, atm: 1800 },
    { month: 'Nov 2023', mobile: 7200, online: 3500, atm: 1750 },
    { month: 'Dec 2023', mobile: 7800, online: 3800, atm: 1900 },
    { month: 'Jan 2024', mobile: 8200, online: 4000, atm: 1850 },
    { month: 'Feb 2024', mobile: 8600, online: 4200, atm: 1950 },
    { month: 'Mar 2024', mobile: 8965, online: 4502, atm: 2000 }
  ],
  deviceAnalytics: [
    { device: 'Android Mobile', users: 1856, percentage: 45.2 },
    { device: 'iOS Mobile', users: 989, percentage: 24.1 },
    { device: 'Desktop/Laptop', users: 1045, percentage: 25.4 },
    { device: 'Tablet', users: 215, percentage: 5.3 }
  ],
  serviceUsage: [
    { service: 'Balance Inquiry', count: 3456, percentage: 22.3 },
    { service: 'Fund Transfer', count: 2890, percentage: 18.7 },
    { service: 'Bill Payment', count: 2345, percentage: 15.1 },
    { service: 'QR Payment', count: 1998, percentage: 12.9 },
    { service: 'Mobile Recharge', count: 1654, percentage: 10.7 },
    { service: 'Statement Download', count: 1432, percentage: 9.2 },
    { service: 'Loan EMI', count: 1123, percentage: 7.2 },
    { service: 'Others', count: 569, percentage: 3.9 }
  ]
};

// Digital Channel Statistics
export const digitalChannelStats = {
  onlineBanking: {
    totalUsers: onlineBankingData.length,
    activeUsers: onlineBankingData.filter(u => u.status === 'Active').length,
    suspendedUsers: onlineBankingData.filter(u => u.status === 'Suspended').length,
    newRegistrations: 25,
    monthlyLogins: 1245,
    averageSessionTime: '12 minutes'
  },
  mobileBanking: {
    totalUsers: mobileBankingData.length,
    activeUsers: mobileBankingData.filter(u => u.status === 'Active').length,
    inactiveUsers: mobileBankingData.filter(u => u.status === 'Inactive').length,
    appDownloads: 156,
    monthlyActiveUsers: mobileBankingData.filter(u => u.status === 'Active').length,
    averageTransactionsPerUser: 27.5
  },
  atm: {
    totalATMs: atmData.length,
    activeATMs: atmData.filter(atm => atm.status === 'Active').length,
    outOfServiceATMs: atmData.filter(atm => atm.status === 'Out of Service').length,
    totalCashCapacity: atmData.reduce((sum, atm) => sum + atm.cashCapacity, 0),
    currentCashLevel: atmData.reduce((sum, atm) => sum + atm.currentCash, 0),
    averageUptime: 94.45
  }
};

// Utility functions
export const getChannelUserById = (userId) => {
  return onlineBankingData.find(user => user.id === userId) || 
         mobileBankingData.find(user => user.id === userId);
};

export const getATMById = (atmId) => {
  return atmData.find(atm => atm.id === atmId);
};

export const getChannelTransactionSummary = () => {
  const totalTransactions = onlineBankingData.reduce((sum, user) => 
    sum + user.lastTransactions.length, 0) +
    mobileBankingData.reduce((sum, user) => sum + user.monthlyTransactions, 0);
    
  return {
    total: totalTransactions,
    online: onlineBankingData.reduce((sum, user) => sum + user.lastTransactions.length, 0),
    mobile: mobileBankingData.reduce((sum, user) => sum + user.monthlyTransactions, 0),
    atm: atmData.reduce((sum, atm) => sum + atm.transactions.month, 0)
  };
};

export const getChannelPerformanceMetrics = () => {
  return {
    onlineBankingUptime: 99.2,
    mobileBankingUptime: 98.8,
    atmNetworkUptime: digitalChannelStats.atm.averageUptime,
    customerSatisfaction: 4.3,
    transactionSuccessRate: 97.8,
    averageResponseTime: '2.3 seconds'
  };
};

export const getSecurityAlerts = () => {
  const alerts = [];
  
  // Check for users without MFA
  const onlineUsersWithoutMFA = onlineBankingData.filter(u => 
    u.status === 'Active' && !u.securitySettings.mfaEnabled
  );
  
  if (onlineUsersWithoutMFA.length > 0) {
    alerts.push({
      type: 'warning',
      message: `${onlineUsersWithoutMFA.length} online banking users without MFA enabled`,
      severity: 'Medium',
      channel: 'Online Banking'
    });
  }
  
  // Check for outdated mobile app versions
  const outdatedMobileUsers = mobileBankingData.filter(u => 
    u.status === 'Active' && u.appVersion < '2.1.0'
  );
  
  if (outdatedMobileUsers.length > 0) {
    alerts.push({
      type: 'info',
      message: `${outdatedMobileUsers.length} users using outdated mobile app versions`,
      severity: 'Low',
      channel: 'Mobile Banking'
    });
  }
  
  // Check for ATMs with low cash
  const lowCashATMs = atmData.filter(atm => 
    atm.status === 'Active' && (atm.currentCash / atm.cashCapacity) < 0.2
  );
  
  if (lowCashATMs.length > 0) {
    alerts.push({
      type: 'error',
      message: `${lowCashATMs.length} ATMs have low cash levels (below 20%)`,
      severity: 'High',
      channel: 'ATM Network'
    });
  }
  
  // Check for ATMs requiring maintenance
  const maintenanceDueATMs = atmData.filter(atm => {
    const nextMaintenance = new Date(atm.nextMaintenance);
    const today = new Date();
    const daysDiff = (nextMaintenance - today) / (1000 * 60 * 60 * 24);
    return daysDiff <= 7;
  });
  
  if (maintenanceDueATMs.length > 0) {
    alerts.push({
      type: 'warning',
      message: `${maintenanceDueATMs.length} ATMs require maintenance within 7 days`,
      severity: 'Medium',
      channel: 'ATM Network'
    });
  }
  
  return alerts;
};