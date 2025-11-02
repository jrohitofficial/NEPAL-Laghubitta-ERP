// MIS Analytics Data Layer

// Branch performance data
export const branchData = [
  {
    id: 1,
    branchName: "Main Branch",
    branchCode: "NMB001",
    manager: "Mr. Ramesh Sharma",
    location: "Kathmandu",
    region: "Central",
    totalCustomers: 2456,
    activeLoans: 1234,
    totalDeposits: 125000000,
    totalLoanAmount: 89000000,
    parAmount: 4500000,
    parPercentage: 5.06,
    profitability: 8500000,
    expenses: 3200000,
    netIncome: 5300000,
    roi: 4.24,
    staffCount: 25,
    lastUpdated: "2024-01-15"
  },
  {
    id: 2,
    branchName: "Pokhara Branch",
    branchCode: "NMB002",
    manager: "Mrs. Sita Thapa",
    location: "Pokhara",
    region: "Western",
    totalCustomers: 1876,
    activeLoans: 956,
    totalDeposits: 89000000,
    totalLoanAmount: 65000000,
    parAmount: 2800000,
    parPercentage: 4.31,
    profitability: 6200000,
    expenses: 2800000,
    netIncome: 3400000,
    roi: 3.82,
    staffCount: 18,
    lastUpdated: "2024-01-15"
  },
  {
    id: 3,
    branchName: "Chitwan Branch",
    branchCode: "NMB003",
    manager: "Mr. Kumar Gurung",
    location: "Bharatpur",
    region: "Central",
    totalCustomers: 1654,
    activeLoans: 789,
    totalDeposits: 78000000,
    totalLoanAmount: 56000000,
    parAmount: 3400000,
    parPercentage: 6.07,
    profitability: 5100000,
    expenses: 2200000,
    netIncome: 2900000,
    roi: 3.72,
    staffCount: 16,
    lastUpdated: "2024-01-15"
  },
  {
    id: 4,
    branchName: "Biratnagar Branch",
    branchCode: "NMB004",
    manager: "Mrs. Maya Rai",
    location: "Biratnagar",
    region: "Eastern",
    totalCustomers: 1432,
    activeLoans: 678,
    totalDeposits: 67000000,
    totalLoanAmount: 48000000,
    parAmount: 2100000,
    parPercentage: 4.38,
    profitability: 4300000,
    expenses: 1900000,
    netIncome: 2400000,
    roi: 3.58,
    staffCount: 14,
    lastUpdated: "2024-01-15"
  },
  {
    id: 5,
    branchName: "Dhangadhi Branch",
    branchCode: "NMB005",
    manager: "Mr. Tek Bahadur",
    location: "Dhangadhi",
    region: "Far Western",
    totalCustomers: 1123,
    activeLoans: 534,
    totalDeposits: 45000000,
    totalLoanAmount: 32000000,
    parAmount: 1800000,
    parPercentage: 5.63,
    profitability: 3100000,
    expenses: 1500000,
    netIncome: 1600000,
    roi: 3.56,
    staffCount: 12,
    lastUpdated: "2024-01-15"
  }
];

// Performance KPI data
export const kpiData = {
  financial: {
    totalAssets: 450000000,
    totalLiabilities: 380000000,
    netWorth: 70000000,
    totalDeposits: 404000000,
    totalLoans: 290000000,
    loanToDepositRatio: 71.78,
    capitalAdequacyRatio: 15.56,
    returnOnAssets: 3.21,
    returnOnEquity: 20.71,
    netInterestMargin: 4.85,
    costOfFunds: 7.25,
    yieldOnEarningAssets: 12.10
  },
  operational: {
    totalBranches: 5,
    totalCustomers: 8541,
    activeCustomers: 7892,
    totalStaff: 85,
    staffProductivity: 100.49,
    customerGrowthRate: 15.2,
    digitalAdoptionRate: 68.5,
    customerSatisfactionScore: 4.2,
    averageTransactionSize: 45000,
    transactionVolume: 156789,
    branchUtilization: 78.5
  },
  riskMetrics: {
    totalPAR: 14600000,
    par30: 8900000,
    par60: 3200000,
    par90: 2500000,
    overallPARRate: 5.03,
    writeOffRate: 1.2,
    creditRiskRating: "Low",
    liquidityRatio: 25.8,
    riskWeightedAssets: 310000000,
    provisionCoverage: 65.2
  }
};

// PAR Analysis data
export const parAnalysisData = [
  {
    id: 1,
    branchName: "Main Branch",
    totalLoanPortfolio: 89000000,
    par1_30: 2200000,
    par31_60: 1300000,
    par61_90: 800000,
    par90Plus: 200000,
    totalPAR: 4500000,
    parRate: 5.06,
    provisionsRequired: 2925000,
    provisionsHeld: 3100000,
    provisionCoverage: 68.89
  },
  {
    id: 2,
    branchName: "Pokhara Branch",
    totalLoanPortfolio: 65000000,
    par1_30: 1600000,
    par31_60: 800000,
    par61_90: 300000,
    par90Plus: 100000,
    totalPAR: 2800000,
    parRate: 4.31,
    provisionsRequired: 1820000,
    provisionsHeld: 1950000,
    provisionCoverage: 69.64
  },
  {
    id: 3,
    branchName: "Chitwan Branch",
    totalLoanPortfolio: 56000000,
    par1_30: 1800000,
    par31_60: 1100000,
    par61_90: 350000,
    par90Plus: 150000,
    totalPAR: 3400000,
    parRate: 6.07,
    provisionsRequired: 2210000,
    provisionsHeld: 2150000,
    provisionCoverage: 63.24
  },
  {
    id: 4,
    branchName: "Biratnagar Branch",
    totalLoanPortfolio: 48000000,
    par1_30: 1200000,
    par31_60: 600000,
    par61_90: 200000,
    par90Plus: 100000,
    totalPAR: 2100000,
    parRate: 4.38,
    provisionsRequired: 1365000,
    provisionsHeld: 1420000,
    provisionCoverage: 67.62
  },
  {
    id: 5,
    branchName: "Dhangadhi Branch",
    totalLoanPortfolio: 32000000,
    par1_30: 1000000,
    par31_60: 500000,
    par61_90: 200000,
    par90Plus: 100000,
    totalPAR: 1800000,
    parRate: 5.63,
    provisionsRequired: 1170000,
    provisionsHeld: 1250000,
    provisionCoverage: 69.44
  }
];

// Loan aging data
export const loanAgingData = [
  {
    id: 1,
    customerName: "Raj Kumar Sharma",
    loanAccount: "LN2024001234",
    loanType: "Business Loan",
    principalAmount: 500000,
    outstandingAmount: 450000,
    daysOverdue: 45,
    overdueAmount: 25000,
    agingBucket: "31-60 Days",
    branch: "Main Branch",
    loanOfficer: "Bishnu Prasad",
    lastPaymentDate: "2023-11-30",
    nextDueDate: "2024-01-15",
    riskCategory: "Medium"
  },
  {
    id: 2,
    customerName: "Sunita Thapa",
    loanAccount: "LN2024001567",
    loanType: "Agriculture Loan",
    principalAmount: 300000,
    outstandingAmount: 280000,
    daysOverdue: 15,
    overdueAmount: 12000,
    agingBucket: "1-30 Days",
    branch: "Pokhara Branch",
    loanOfficer: "Ramesh Ghimire",
    lastPaymentDate: "2023-12-20",
    nextDueDate: "2024-01-20",
    riskCategory: "Low"
  },
  {
    id: 3,
    customerName: "Mohan Bahadur KC",
    loanAccount: "LN2024001890",
    loanType: "SME Loan",
    principalAmount: 800000,
    outstandingAmount: 720000,
    daysOverdue: 75,
    overdueAmount: 45000,
    agingBucket: "61-90 Days",
    branch: "Chitwan Branch",
    loanOfficer: "Sita Gurung",
    lastPaymentDate: "2023-11-05",
    nextDueDate: "2024-01-05",
    riskCategory: "High"
  },
  {
    id: 4,
    customerName: "Kamala Devi Yadav",
    loanAccount: "LN2024002123",
    loanType: "Women Entrepreneur",
    principalAmount: 200000,
    outstandingAmount: 190000,
    daysOverdue: 8,
    overdueAmount: 8000,
    agingBucket: "1-30 Days",
    branch: "Biratnagar Branch",
    loanOfficer: "Krishna Rai",
    lastPaymentDate: "2024-01-07",
    nextDueDate: "2024-01-25",
    riskCategory: "Low"
  },
  {
    id: 5,
    customerName: "Tek Singh Tharu",
    loanAccount: "LN2024002456",
    loanType: "Livestock Loan",
    principalAmount: 150000,
    outstandingAmount: 145000,
    daysOverdue: 120,
    overdueAmount: 18000,
    agingBucket: "90+ Days",
    branch: "Dhangadhi Branch",
    loanOfficer: "Laxmi Chaudhary",
    lastPaymentDate: "2023-09-20",
    nextDueDate: "2023-12-20",
    riskCategory: "Very High"
  }
];

// Analytics charts data
export const analyticsChartData = {
  monthlyTrend: [
    { month: "Jul", deposits: 380000000, loans: 275000000, par: 4.8 },
    { month: "Aug", deposits: 385000000, loans: 278000000, par: 4.9 },
    { month: "Sep", deposits: 390000000, loans: 282000000, par: 5.1 },
    { month: "Oct", deposits: 395000000, loans: 285000000, par: 5.2 },
    { month: "Nov", deposits: 400000000, loans: 287000000, par: 5.1 },
    { month: "Dec", deposits: 404000000, loans: 290000000, par: 5.0 }
  ],
  branchComparison: [
    { branch: "Main", deposits: 125, loans: 89, customers: 2456 },
    { branch: "Pokhara", deposits: 89, loans: 65, customers: 1876 },
    { branch: "Chitwan", deposits: 78, loans: 56, customers: 1654 },
    { branch: "Biratnagar", deposits: 67, loans: 48, customers: 1432 },
    { branch: "Dhangadhi", deposits: 45, loans: 32, customers: 1123 }
  ],
  portfolioComposition: [
    { name: "Business Loans", value: 35, amount: 101500000 },
    { name: "Agriculture Loans", value: 25, amount: 72500000 },
    { name: "SME Loans", value: 20, amount: 58000000 },
    { name: "Personal Loans", value: 12, amount: 34800000 },
    { name: "Others", value: 8, amount: 23200000 }
  ],
  riskDistribution: [
    { category: "Low Risk", count: 65, percentage: 65 },
    { category: "Medium Risk", count: 25, percentage: 25 },
    { category: "High Risk", count: 8, percentage: 8 },
    { category: "Very High Risk", count: 2, percentage: 2 }
  ]
};

// Utility functions
export const calculateBranchMetrics = (branchId) => {
  const branch = branchData.find(b => b.id === branchId);
  if (!branch) return null;

  return {
    loanToDepositRatio: ((branch.totalLoanAmount / branch.totalDeposits) * 100).toFixed(2),
    customerPerStaff: (branch.totalCustomers / branch.staffCount).toFixed(0),
    avgLoanSize: (branch.totalLoanAmount / branch.activeLoans).toFixed(0),
    profitMargin: ((branch.netIncome / branch.profitability) * 100).toFixed(2)
  };
};

export const calculateOverallMetrics = () => {
  const totalDeposits = branchData.reduce((sum, branch) => sum + branch.totalDeposits, 0);
  const totalLoans = branchData.reduce((sum, branch) => sum + branch.totalLoanAmount, 0);
  const totalPAR = branchData.reduce((sum, branch) => sum + branch.parAmount, 0);
  const totalCustomers = branchData.reduce((sum, branch) => sum + branch.totalCustomers, 0);
  const totalStaff = branchData.reduce((sum, branch) => sum + branch.staffCount, 0);

  return {
    totalDeposits,
    totalLoans,
    totalPAR,
    totalCustomers,
    totalStaff,
    overallPARRate: ((totalPAR / totalLoans) * 100).toFixed(2),
    loanToDepositRatio: ((totalLoans / totalDeposits) * 100).toFixed(2),
    avgCustomersPerBranch: (totalCustomers / branchData.length).toFixed(0)
  };
};

export const getPARTrendData = () => {
  return [
    { month: "Jul", par1_30: 2.1, par31_60: 1.5, par61_90: 0.8, par90Plus: 0.4 },
    { month: "Aug", par1_30: 2.2, par31_60: 1.6, par61_90: 0.7, par90Plus: 0.4 },
    { month: "Sep", par1_30: 2.4, par31_60: 1.7, par61_90: 0.7, par90Plus: 0.3 },
    { month: "Oct", par1_30: 2.5, par31_60: 1.6, par61_90: 0.8, par90Plus: 0.3 },
    { month: "Nov", par1_30: 2.3, par31_60: 1.7, par61_90: 0.8, par90Plus: 0.3 },
    { month: "Dec", par1_30: 2.4, par31_60: 1.6, par61_90: 0.7, par90Plus: 0.3 }
  ];
};

export const getTopPerformingBranches = (metric = 'profitability') => {
  return [...branchData]
    .sort((a, b) => b[metric] - a[metric])
    .slice(0, 3);
};

export const getBranchRankings = () => {
  return branchData.map(branch => ({
    ...branch,
    performanceScore: (
      (branch.roi * 0.3) +
      ((10 - branch.parPercentage) * 0.3) +
      ((branch.totalCustomers / 100) * 0.2) +
      ((branch.netIncome / 1000000) * 0.2)
    ).toFixed(2)
  })).sort((a, b) => b.performanceScore - a.performanceScore);
};

export const generateMISReport = (reportType, dateRange) => {
  const timestamp = new Date().toLocaleString();
  
  switch (reportType) {
    case 'branch_performance':
      return {
        title: 'Branch Performance Report',
        generatedAt: timestamp,
        period: dateRange,
        data: branchData,
        summary: calculateOverallMetrics()
      };
      
    case 'par_analysis':
      return {
        title: 'Portfolio at Risk Analysis',
        generatedAt: timestamp,
        period: dateRange,
        data: parAnalysisData,
        trendData: getPARTrendData()
      };
      
    case 'kpi_dashboard':
      return {
        title: 'Key Performance Indicators',
        generatedAt: timestamp,
        period: dateRange,
        financial: kpiData.financial,
        operational: kpiData.operational,
        risk: kpiData.riskMetrics
      };
      
    default:
      return {
        title: 'Comprehensive MIS Report',
        generatedAt: timestamp,
        period: dateRange,
        branches: branchData,
        kpis: kpiData,
        parAnalysis: parAnalysisData
      };
  }
};

export default {
  branchData,
  kpiData,
  parAnalysisData,
  loanAgingData,
  analyticsChartData,
  calculateBranchMetrics,
  calculateOverallMetrics,
  getPARTrendData,
  getTopPerformingBranches,
  getBranchRankings,
  generateMISReport
};