// Static compliance and reporting data
export const complianceData = [
  {
    id: 'COMP001',
    complianceType: 'NRB Quarterly Report',
    reportingPeriod: 'Q3 2024',
    submissionDate: '2024-10-15',
    status: 'Submitted',
    submittedBy: 'Shyam Thapa',
    approvedBy: 'Anand Pandey',
    remarks: 'All requirements met',
    documents: ['Financial Statement', 'Loan Portfolio', 'Risk Assessment']
  },
  {
    id: 'COMP002',
    complianceType: 'KYC Compliance Audit',
    reportingPeriod: 'September 2024',
    submissionDate: '2024-10-05',
    status: 'Approved',
    submittedBy: 'Prakash Rawal',
    approvedBy: 'Krishna Dutta Bhattarai',
    remarks: 'Minor issues resolved',
    documents: ['KYC Register', 'Verification Reports', 'Customer Database']
  },
  {
    id: 'COMP003',
    complianceType: 'Anti-Money Laundering Report',
    reportingPeriod: 'Q3 2024',
    submissionDate: null,
    status: 'Pending',
    submittedBy: null,
    approvedBy: null,
    remarks: 'Due by November 15, 2024',
    documents: ['Transaction Monitoring', 'Suspicious Activity Reports']
  },
  {
    id: 'COMP004',
    complianceType: 'Capital Adequacy Report',
    reportingPeriod: 'Q2 2024',
    submissionDate: '2024-07-20',
    status: 'Approved',
    submittedBy: 'Shyam Thapa',
    approvedBy: 'Anand Pandey',
    remarks: 'CAR ratio maintained above minimum requirement',
    documents: ['Balance Sheet', 'Risk Weighted Assets', 'Capital Calculation']
  },
  {
    id: 'COMP005',
    complianceType: 'Loan Classification Report',
    reportingPeriod: 'October 2024',
    submissionDate: '2024-10-25',
    status: 'Under Review',
    submittedBy: 'Sajal Khadka',
    approvedBy: null,
    remarks: 'Awaiting NRB review',
    documents: ['Loan Portfolio', 'NPL Report', 'Provisioning Statement']
  }
];

export const auditTrail = [
  {
    id: 'AUD001',
    timestamp: '2024-10-30 10:45:23',
    userId: 'USR001',
    userName: 'Anand Pandey',
    action: 'Loan Approval',
    module: 'Loans',
    entityId: 'LOAN005',
    entityType: 'Loan Application',
    details: 'Approved loan application NMB-LOAN-2024-0001 for Rs. 1,500,000',
    ipAddress: '192.168.1.45',
    status: 'Success'
  },
  {
    id: 'AUD002',
    timestamp: '2024-10-30 09:30:15',
    userId: 'USR002',
    userName: 'Shyam Thapa',
    action: 'Customer Creation',
    module: 'Customers',
    entityId: 'CUS006',
    entityType: 'Customer Profile',
    details: 'Created new customer profile for Gopal Sharma',
    ipAddress: '192.168.1.23',
    status: 'Success'
  },
  {
    id: 'AUD003',
    timestamp: '2024-10-29 16:20:45',
    userId: 'USR003',
    userName: 'Prakash Rawal',
    action: 'Settings Update',
    module: 'Settings',
    entityId: 'SET001',
    entityType: 'System Settings',
    details: 'Updated interest rate parameters',
    ipAddress: '192.168.1.67',
    status: 'Success'
  },
  {
    id: 'AUD004',
    timestamp: '2024-10-29 14:15:30',
    userId: 'USR004',
    userName: 'Sajal Khadka',
    action: 'Report Generation',
    module: 'Reports',
    entityId: 'REP001',
    entityType: 'Branch Performance Report',
    details: 'Generated branch performance report for Q3 2024',
    ipAddress: '192.168.1.89',
    status: 'Success'
  },
  {
    id: 'AUD005',
    timestamp: '2024-10-29 11:05:12',
    userId: 'USR002',
    userName: 'Shyam Thapa',
    action: 'Failed Login Attempt',
    module: 'Authentication',
    entityId: null,
    entityType: 'Login',
    details: 'Failed login attempt - Invalid password',
    ipAddress: '192.168.1.23',
    status: 'Failed'
  },
  {
    id: 'AUD006',
    timestamp: '2024-10-28 15:40:55',
    userId: 'USR001',
    userName: 'Anand Pandey',
    action: 'Branch Update',
    module: 'Branches',
    entityId: 'BR001',
    entityType: 'Branch Information',
    details: 'Updated Pokhara Main Branch contact information',
    ipAddress: '192.168.1.45',
    status: 'Success'
  },
  {
    id: 'AUD007',
    timestamp: '2024-10-28 13:25:18',
    userId: 'USR005',
    userName: 'Ram Bahadur Thapa',
    action: 'Transaction Processing',
    module: 'Savings',
    entityId: 'SAV001',
    entityType: 'Savings Transaction',
    details: 'Processed deposit of Rs. 25,000',
    ipAddress: '192.168.1.102',
    status: 'Success'
  }
];

export const nrbReports = [
  {
    id: 'NRB001',
    reportType: 'Branch Network Report',
    fiscalYear: '2080/81',
    quarter: 'Q3',
    submissionDeadline: '2024-11-15',
    status: 'Pending',
    preparedBy: null,
    lastUpdated: '2024-10-25'
  },
  {
    id: 'NRB002',
    reportType: 'Financial Performance Report',
    fiscalYear: '2080/81',
    quarter: 'Q3',
    submissionDeadline: '2024-11-15',
    status: 'In Progress',
    preparedBy: 'Shyam Thapa',
    lastUpdated: '2024-10-28'
  },
  {
    id: 'NRB003',
    reportType: 'Loan Portfolio Quality',
    fiscalYear: '2080/81',
    quarter: 'Q3',
    submissionDeadline: '2024-11-15',
    status: 'Draft',
    preparedBy: 'Sajal Khadka',
    lastUpdated: '2024-10-29'
  },
  {
    id: 'NRB004',
    reportType: 'Customer Grievance Report',
    fiscalYear: '2080/81',
    quarter: 'Q2',
    submissionDeadline: '2024-08-15',
    status: 'Submitted',
    preparedBy: 'Prakash Rawal',
    lastUpdated: '2024-08-10'
  },
  {
    id: 'NRB005',
    reportType: 'Risk Management Report',
    fiscalYear: '2080/81',
    quarter: 'Q2',
    submissionDeadline: '2024-08-15',
    status: 'Approved',
    preparedBy: 'Shyam Thapa',
    lastUpdated: '2024-08-05'
  }
];

export const riskAssessment = [
  {
    id: 'RISK001',
    riskCategory: 'Credit Risk',
    riskLevel: 'Medium',
    description: 'Increasing NPL ratio in agriculture sector',
    impact: 'Medium',
    likelihood: 'High',
    mitigationPlan: 'Enhanced monitoring and early warning system',
    owner: 'Anand Pandey',
    status: 'Active',
    lastReview: '2024-10-15'
  },
  {
    id: 'RISK002',
    riskCategory: 'Operational Risk',
    riskLevel: 'Low',
    description: 'System downtime risk',
    impact: 'High',
    likelihood: 'Low',
    mitigationPlan: 'Regular backup and disaster recovery drills',
    owner: 'Shyam Thapa',
    status: 'Active',
    lastReview: '2024-10-20'
  },
  {
    id: 'RISK003',
    riskCategory: 'Compliance Risk',
    riskLevel: 'Low',
    description: 'Regulatory changes impact',
    impact: 'Medium',
    likelihood: 'Medium',
    mitigationPlan: 'Regular compliance training and monitoring',
    owner: 'Prakash Rawal',
    status: 'Active',
    lastReview: '2024-10-25'
  },
  {
    id: 'RISK004',
    riskCategory: 'Liquidity Risk',
    riskLevel: 'Medium',
    description: 'Seasonal cash flow variations',
    impact: 'Medium',
    likelihood: 'Medium',
    mitigationPlan: 'Maintain adequate reserves and credit lines',
    owner: 'Anand Pandey',
    status: 'Active',
    lastReview: '2024-10-18'
  }
];

export const getComplianceData = () => complianceData;
export const getAuditTrail = () => auditTrail;
export const getNRBReports = () => nrbReports;
export const getRiskAssessment = () => riskAssessment;
