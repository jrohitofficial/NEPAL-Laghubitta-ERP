// Reports Data Management
let reportsData = {
  branchPerformance: [
    { branch: 'Kathmandu Main', customers: 450, deposits: 12500000, loans: 8500000 },
    { branch: 'Pokhara', customers: 320, deposits: 9800000, loans: 6200000 },
    { branch: 'Lalitpur', customers: 280, deposits: 8200000, loans: 5800000 },
    { branch: 'Bhaktapur', customers: 210, deposits: 6500000, loans: 4200000 },
    { branch: 'Chitwan', customers: 195, deposits: 5800000, loans: 3900000 }
  ],
  
  customerDistribution: [
    { name: 'Savings Account', value: 580, color: '#0088FE' },
    { name: 'Current Account', value: 320, color: '#00C49F' },
    { name: 'Fixed Deposit', value: 280, color: '#FFBB28' },
    { name: 'Recurring Deposit', value: 175, color: '#FF8042' }
  ],
  
  loanPortfolio: [
    { month: 'Baisakh', disbursed: 3500000, collected: 2800000 },
    { month: 'Jestha', disbursed: 4200000, collected: 3100000 },
    { month: 'Ashar', disbursed: 3800000, collected: 3500000 },
    { month: 'Shrawan', disbursed: 4500000, collected: 3800000 },
    { month: 'Bhadra', disbursed: 4100000, collected: 4200000 },
    { month: 'Ashwin', disbursed: 4800000, collected: 4500000 }
  ],
  
  savingsGrowth: [
    { month: 'Baisakh', amount: 15000000 },
    { month: 'Jestha', amount: 17500000 },
    { month: 'Ashar', amount: 19200000 },
    { month: 'Shrawan', amount: 21800000 },
    { month: 'Bhadra', amount: 24500000 },
    { month: 'Ashwin', amount: 27300000 }
  ],
  
  nrbCompliance: [
    { report: 'Quarterly Returns', dueDate: '2078-06-31', status: 'Submitted', submittedDate: '2078-06-28' },
    { report: 'Monthly Statement', dueDate: '2078-07-05', status: 'Submitted', submittedDate: '2078-07-03' },
    { report: 'AML/CFT Report', dueDate: '2078-07-15', status: 'Pending', submittedDate: null },
    { report: 'Capital Adequacy', dueDate: '2078-08-01', status: 'In Progress', submittedDate: null }
  ],
  
  summary: {
    totalCustomers: 1355,
    totalLoansDisbursed: 24900000,
    totalSavings: 27300000,
    activeBranches: 5,
    loanRecoveryRate: 92.5,
    nplRatio: 2.8
  }
};

// Export functions
export const getReports = () => {
  return reportsData;
};

export const getBranchPerformance = () => {
  return reportsData.branchPerformance;
};

export const getCustomerDistribution = () => {
  return reportsData.customerDistribution;
};

export const getLoanPortfolio = () => {
  return reportsData.loanPortfolio;
};

export const getSavingsGrowth = () => {
  return reportsData.savingsGrowth;
};

export const getNRBCompliance = () => {
  return reportsData.nrbCompliance;
};

export const getReportsSummary = () => {
  return reportsData.summary;
};

export const updateReportsData = (newData) => {
  reportsData = { ...reportsData, ...newData };
  return reportsData;
};
