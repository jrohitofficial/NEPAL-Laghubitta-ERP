// Static dashboard data
export const dashboardStats = {
  totalCustomers: 5255,
  totalBranches: 5,
  totalSavings: 228000000,
  totalLoans: 635000000,
  totalInsurance: 4600000,
  activeLoans: 142,
  pendingApplications: 23,
  monthlyRevenue: 12500000,
  customerGrowth: 8.5,
  loanGrowth: 12.3,
  savingsGrowth: 6.7,
  revenueGrowth: 15.2
};

export const monthlyData = [
  { month: 'Baisakh', savings: 180000000, loans: 520000000, revenue: 9500000 },
  { month: 'Jestha', savings: 195000000, loans: 545000000, revenue: 10200000 },
  { month: 'Ashadh', savings: 202000000, loans: 570000000, revenue: 10800000 },
  { month: 'Shrawan', savings: 208000000, loans: 590000000, revenue: 11200000 },
  { month: 'Bhadra', savings: 215000000, loans: 610000000, revenue: 11800000 },
  { month: 'Ashwin', savings: 228000000, loans: 635000000, revenue: 12500000 }
];

export const loanDistribution = [
  { name: 'Business Loan', value: 45, amount: 285750000 },
  { name: 'Agriculture Loan', value: 25, amount: 158750000 },
  { name: 'Personal Loan', value: 15, amount: 95250000 },
  { name: 'Home Loan', value: 10, amount: 63500000 },
  { name: 'Education Loan', value: 5, amount: 31750000 }
];

export const savingsDistribution = [
  { name: 'Regular Savings', value: 40, amount: 91200000 },
  { name: 'Fixed Deposit', value: 35, amount: 79800000 },
  { name: 'Recurring Deposit', value: 15, amount: 34200000 },
  { name: 'High Yield Savings', value: 10, amount: 22800000 }
];

export const branchPerformance = [
  {
    branchName: 'Kathmandu Branch',
    customers: 2100,
    savings: 78000000,
    loans: 215000000,
    revenue: 5250000,
    growth: 15.2
  },
  {
    branchName: 'Pokhara Main Branch',
    customers: 1250,
    savings: 45000000,
    loans: 125000000,
    revenue: 3100000,
    growth: 12.8
  },
  {
    branchName: 'Biratnagar Branch',
    customers: 1150,
    savings: 42000000,
    loans: 115000000,
    revenue: 2850000,
    growth: 10.5
  },
  {
    branchName: 'Chitwan Branch',
    customers: 980,
    savings: 35000000,
    loans: 98000000,
    revenue: 2450000,
    growth: 8.3
  },
  {
    branchName: 'Butwal Branch',
    customers: 875,
    savings: 28000000,
    loans: 82000000,
    revenue: 2050000,
    growth: 7.2
  }
];

export const customerSegmentation = [
  { segment: 'Business Owners', count: 1575, percentage: 30 },
  { segment: 'Farmers', count: 1313, percentage: 25 },
  { segment: 'Salaried', count: 1050, percentage: 20 },
  { segment: 'Self Employed', count: 788, percentage: 15 },
  { segment: 'Others', count: 525, percentage: 10 }
];

export const recentTransactions = [
  {
    id: 'TXN20241030001',
    date: '2024-10-30',
    type: 'Loan Disbursement',
    customer: 'Ram Bahadur',
    amount: 500000,
    status: 'Completed',
    branch: 'Pokhara Main Branch'
  },
  {
    id: 'TXN20241030002',
    date: '2024-10-30',
    type: 'Savings Deposit',
    customer: 'Sita Sharma',
    amount: 50000,
    status: 'Completed',
    branch: 'Pokhara Main Branch'
  },
  {
    id: 'TXN20241029001',
    date: '2024-10-29',
    type: 'Loan Payment',
    customer: 'Krishna Adhikari',
    amount: 22042,
    status: 'Completed',
    branch: 'Butwal Branch'
  },
  {
    id: 'TXN20241029002',
    date: '2024-10-29',
    type: 'Insurance Premium',
    customer: 'Maya Tamang',
    amount: 12000,
    status: 'Completed',
    branch: 'Chitwan Branch'
  },
  {
    id: 'TXN20241028001',
    date: '2024-10-28',
    type: 'Fixed Deposit',
    customer: 'Hari Prasad',
    amount: 200000,
    status: 'Completed',
    branch: 'Kathmandu Branch'
  }
];

export const pendingActions = [
  {
    id: 'ACT001',
    type: 'Loan Application',
    customer: 'Gopal Sharma',
    description: 'Business loan application pending approval',
    priority: 'High',
    dueDate: '2024-11-02',
    assignedTo: 'Loan Officer 1'
  },
  {
    id: 'ACT002',
    type: 'KYC Verification',
    customer: 'Lakshmi Thapa',
    description: 'Customer KYC documents pending verification',
    priority: 'Medium',
    dueDate: '2024-11-03',
    assignedTo: 'Branch Manager'
  },
  {
    id: 'ACT003',
    type: 'Insurance Claim',
    customer: 'Ramesh Gurung',
    description: 'Health insurance claim pending review',
    priority: 'High',
    dueDate: '2024-11-01',
    assignedTo: 'Insurance Officer'
  },
  {
    id: 'ACT004',
    type: 'Account Closure',
    customer: 'Bishnu Karki',
    description: 'Savings account closure request',
    priority: 'Low',
    dueDate: '2024-11-05',
    assignedTo: 'Branch Officer'
  }
];

export const complianceAlerts = [
  {
    id: 'COMP001',
    type: 'NRB Reporting',
    description: 'Quarterly report submission due',
    severity: 'High',
    dueDate: '2024-11-15',
    status: 'Pending'
  },
  {
    id: 'COMP002',
    type: 'KYC Update',
    description: '45 customer KYC documents expiring this month',
    severity: 'Medium',
    dueDate: '2024-10-31',
    status: 'In Progress'
  },
  {
    id: 'COMP003',
    type: 'Audit Trail',
    description: 'System audit log review pending',
    severity: 'Low',
    dueDate: '2024-11-10',
    status: 'Pending'
  }
];

export const getDashboardStats = () => dashboardStats;
export const getMonthlyData = () => monthlyData;
export const getLoanDistribution = () => loanDistribution;
export const getSavingsDistribution = () => savingsDistribution;
export const getBranchPerformance = () => branchPerformance;
export const getCustomerSegmentation = () => customerSegmentation;
export const getRecentTransactions = () => recentTransactions;
export const getPendingActions = () => pendingActions;
export const getComplianceAlerts = () => complianceAlerts;
