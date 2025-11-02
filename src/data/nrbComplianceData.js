// NRB Compliance Data
export const nrbReportsData = [
  {
    id: 'B1',
    reportName: 'Balance Sheet (B1)',
    description: 'Quarterly balance sheet submission to NRB',
    frequency: 'Quarterly',
    lastSubmission: '2024-07-15',
    nextDue: '2024-10-15',
    status: 'Pending',
    priority: 'High',
    category: 'Financial Statement',
    regulatoryRequirement: 'Mandatory',
    penaltyAmount: 50000,
    submissionMethod: 'Online Portal',
    responsibleOfficer: 'Chief Accountant',
    sections: [
      { name: 'Assets', completed: true, items: 15 },
      { name: 'Liabilities', completed: true, items: 12 },
      { name: 'Equity', completed: false, items: 8 },
      { name: 'Notes', completed: false, items: 5 }
    ]
  },
  {
    id: 'B2',
    reportName: 'Profit & Loss Statement (B2)',
    description: 'Quarterly profit and loss statement',
    frequency: 'Quarterly',
    lastSubmission: '2024-07-15',
    nextDue: '2024-10-15',
    status: 'In Progress',
    priority: 'High',
    category: 'Financial Statement',
    regulatoryRequirement: 'Mandatory',
    penaltyAmount: 50000,
    submissionMethod: 'Online Portal',
    responsibleOfficer: 'Chief Accountant',
    sections: [
      { name: 'Income', completed: true, items: 8 },
      { name: 'Expenses', completed: true, items: 12 },
      { name: 'Non-Operating Items', completed: false, items: 4 },
      { name: 'Tax Provisions', completed: false, items: 3 }
    ]
  },
  {
    id: 'B3',
    reportName: 'Cash Flow Statement (B3)',
    description: 'Quarterly cash flow statement',
    frequency: 'Quarterly',
    lastSubmission: '2024-07-15',
    nextDue: '2024-10-15',
    status: 'Draft',
    priority: 'High',
    category: 'Financial Statement',
    regulatoryRequirement: 'Mandatory',
    penaltyAmount: 50000,
    submissionMethod: 'Online Portal',
    responsibleOfficer: 'Chief Accountant',
    sections: [
      { name: 'Operating Activities', completed: false, items: 10 },
      { name: 'Investing Activities', completed: false, items: 6 },
      { name: 'Financing Activities', completed: false, items: 8 }
    ]
  },
  {
    id: 'B4',
    reportName: 'Loan Portfolio Analysis (B4)',
    description: 'Detailed loan portfolio and risk analysis',
    frequency: 'Monthly',
    lastSubmission: '2024-09-30',
    nextDue: '2024-10-31',
    status: 'Submitted',
    priority: 'Medium',
    category: 'Portfolio Management',
    regulatoryRequirement: 'Mandatory',
    penaltyAmount: 25000,
    submissionMethod: 'Email & Portal',
    responsibleOfficer: 'Credit Manager',
    sections: [
      { name: 'Loan Classification', completed: true, items: 6 },
      { name: 'Provisioning', completed: true, items: 4 },
      { name: 'Recovery Analysis', completed: true, items: 5 },
      { name: 'Risk Metrics', completed: true, items: 8 }
    ]
  },
  {
    id: 'B5',
    reportName: 'Liquidity Report (B5)',
    description: 'Monthly liquidity and cash management report',
    frequency: 'Monthly',
    lastSubmission: '2024-09-30',
    nextDue: '2024-10-31',
    status: 'In Progress',
    priority: 'Medium',
    category: 'Risk Management',
    regulatoryRequirement: 'Mandatory',
    penaltyAmount: 25000,
    submissionMethod: 'Online Portal',
    responsibleOfficer: 'Treasury Manager',
    sections: [
      { name: 'Cash Reserves', completed: true, items: 4 },
      { name: 'Credit Facilities', completed: false, items: 6 },
      { name: 'Maturity Analysis', completed: false, items: 5 }
    ]
  },
  {
    id: 'B6',
    reportName: 'Capital Adequacy Report (B6)',
    description: 'Quarterly capital adequacy ratio calculation',
    frequency: 'Quarterly',
    lastSubmission: '2024-07-15',
    nextDue: '2024-10-15',
    status: 'Overdue',
    priority: 'Critical',
    category: 'Capital Management',
    regulatoryRequirement: 'Mandatory',
    penaltyAmount: 100000,
    submissionMethod: 'Online Portal',
    responsibleOfficer: 'Chief Risk Officer',
    sections: [
      { name: 'Tier 1 Capital', completed: false, items: 5 },
      { name: 'Tier 2 Capital', completed: false, items: 3 },
      { name: 'Risk Weighted Assets', completed: false, items: 8 }
    ]
  }
];

export const complianceChecklistData = [
  {
    id: 'CL001',
    category: 'KYC Compliance',
    description: 'Customer Know Your Customer documentation',
    items: [
      { 
        id: 'KYC001', 
        requirement: 'Customer Identity Verification', 
        status: 'Compliant', 
        lastCheck: '2024-10-25',
        riskLevel: 'Low',
        documentation: ['Citizenship Copy', 'Photo', 'Signature Card'],
        responsibleDept: 'Customer Service'
      },
      { 
        id: 'KYC002', 
        requirement: 'Address Verification', 
        status: 'Partial', 
        lastCheck: '2024-10-20',
        riskLevel: 'Medium',
        documentation: ['Utility Bill', 'Tax Certificate'],
        responsibleDept: 'Customer Service'
      },
      { 
        id: 'KYC003', 
        requirement: 'Source of Income Verification', 
        status: 'Non-Compliant', 
        lastCheck: '2024-10-15',
        riskLevel: 'High',
        documentation: ['Salary Certificate', 'Business License'],
        responsibleDept: 'Credit Department'
      }
    ]
  },
  {
    id: 'CL002',
    category: 'AML (Anti-Money Laundering)',
    description: 'Anti-money laundering compliance measures',
    items: [
      { 
        id: 'AML001', 
        requirement: 'Transaction Monitoring System', 
        status: 'Compliant', 
        lastCheck: '2024-10-28',
        riskLevel: 'Low',
        documentation: ['System Reports', 'Alert Logs'],
        responsibleDept: 'Compliance'
      },
      { 
        id: 'AML002', 
        requirement: 'Suspicious Transaction Reporting', 
        status: 'Compliant', 
        lastCheck: '2024-10-25',
        riskLevel: 'Medium',
        documentation: ['STR Reports', 'Investigation Records'],
        responsibleDept: 'Compliance'
      },
      { 
        id: 'AML003', 
        requirement: 'Staff Training on AML', 
        status: 'Partial', 
        lastCheck: '2024-10-01',
        riskLevel: 'Medium',
        documentation: ['Training Records', 'Certificates'],
        responsibleDept: 'Human Resources'
      }
    ]
  },
  {
    id: 'CL003',
    category: 'Data Protection',
    description: 'Customer data protection and privacy compliance',
    items: [
      { 
        id: 'DP001', 
        requirement: 'Data Encryption Standards', 
        status: 'Compliant', 
        lastCheck: '2024-10-26',
        riskLevel: 'Low',
        documentation: ['Security Audit', 'Encryption Certificates'],
        responsibleDept: 'IT Security'
      },
      { 
        id: 'DP002', 
        requirement: 'Access Control Mechanisms', 
        status: 'Compliant', 
        lastCheck: '2024-10-24',
        riskLevel: 'Low',
        documentation: ['Access Logs', 'User Permissions'],
        responsibleDept: 'IT Security'
      },
      { 
        id: 'DP003', 
        requirement: 'Data Retention Policy', 
        status: 'Non-Compliant', 
        lastCheck: '2024-09-15',
        riskLevel: 'High',
        documentation: ['Policy Document', 'Retention Schedule'],
        responsibleDept: 'Compliance'
      }
    ]
  }
];

export const documentVerificationData = [
  {
    id: 'DV001',
    documentType: 'Customer Citizenship',
    totalDocuments: 1250,
    verified: 1180,
    pending: 45,
    rejected: 25,
    verificationRate: 94.4,
    avgProcessingTime: 2.5,
    lastUpdate: '2024-10-30',
    riskFlags: 12,
    automationLevel: 85
  },
  {
    id: 'DV002',
    documentType: 'Income Certificates',
    totalDocuments: 890,
    verified: 798,
    pending: 67,
    rejected: 25,
    verificationRate: 89.7,
    avgProcessingTime: 4.2,
    lastUpdate: '2024-10-30',
    riskFlags: 18,
    automationLevel: 60
  },
  {
    id: 'DV003',
    documentType: 'Property Documents',
    totalDocuments: 456,
    verified: 402,
    pending: 38,
    rejected: 16,
    verificationRate: 88.2,
    avgProcessingTime: 6.8,
    lastUpdate: '2024-10-30',
    riskFlags: 8,
    automationLevel: 40
  },
  {
    id: 'DV004',
    documentType: 'Business Licenses',
    totalDocuments: 234,
    verified: 218,
    pending: 12,
    rejected: 4,
    verificationRate: 93.2,
    avgProcessingTime: 3.1,
    lastUpdate: '2024-10-30',
    riskFlags: 3,
    automationLevel: 75
  }
];

export const auditTrailData = [
  {
    id: 'AT001',
    timestamp: '2024-10-30 14:32:15',
    userId: 'admin@nmb.com',
    userName: 'System Administrator',
    action: 'NRB Report Generated',
    module: 'NRB Compliance',
    details: 'Balance Sheet (B1) report generated for Q3 2024',
    ipAddress: '192.168.1.100',
    sessionId: 'SES-2024-10-30-001',
    riskLevel: 'Low',
    status: 'Success'
  },
  {
    id: 'AT002',
    timestamp: '2024-10-30 11:15:42',
    userId: 'compliance@nmb.com',
    userName: 'Compliance Officer',
    action: 'Document Verification',
    module: 'Document Management',
    details: 'Verified 15 customer citizenship documents',
    ipAddress: '192.168.1.105',
    sessionId: 'SES-2024-10-30-002',
    riskLevel: 'Low',
    status: 'Success'
  },
  {
    id: 'AT003',
    timestamp: '2024-10-30 09:28:33',
    userId: 'credit@nmb.com',
    userName: 'Credit Manager',
    action: 'Risk Assessment Update',
    module: 'Risk Management',
    details: 'Updated portfolio risk metrics for loan classification',
    ipAddress: '192.168.1.108',
    sessionId: 'SES-2024-10-30-003',
    riskLevel: 'Medium',
    status: 'Success'
  },
  {
    id: 'AT004',
    timestamp: '2024-10-29 16:45:21',
    userId: 'teller@nmb.com',
    userName: 'Branch Teller',
    action: 'Large Transaction Alert',
    module: 'Transaction Monitoring',
    details: 'Transaction exceeding NPR 500,000 flagged for review',
    ipAddress: '192.168.1.112',
    sessionId: 'SES-2024-10-29-015',
    riskLevel: 'High',
    status: 'Alert Generated'
  }
];

export const riskMatrixData = [
  {
    category: 'Credit Risk',
    subcategory: 'Loan Default Risk',
    likelihood: 'Medium',
    impact: 'High',
    riskScore: 12,
    riskLevel: 'High',
    mitigationMeasures: ['Credit Scoring', 'Collateral Requirements', 'Regular Monitoring'],
    owner: 'Credit Department',
    lastReview: '2024-10-15',
    nextReview: '2024-11-15'
  },
  {
    category: 'Operational Risk',
    subcategory: 'System Downtime',
    likelihood: 'Low',
    impact: 'High',
    riskScore: 8,
    riskLevel: 'Medium',
    mitigationMeasures: ['Backup Systems', 'Regular Maintenance', 'Disaster Recovery Plan'],
    owner: 'IT Department',
    lastReview: '2024-10-20',
    nextReview: '2024-11-20'
  },
  {
    category: 'Compliance Risk',
    subcategory: 'Regulatory Violations',
    likelihood: 'Low',
    impact: 'Critical',
    riskScore: 16,
    riskLevel: 'Critical',
    mitigationMeasures: ['Regular Training', 'Compliance Monitoring', 'Policy Updates'],
    owner: 'Compliance Department',
    lastReview: '2024-10-25',
    nextReview: '2024-11-25'
  },
  {
    category: 'Market Risk',
    subcategory: 'Interest Rate Risk',
    likelihood: 'Medium',
    impact: 'Medium',
    riskScore: 9,
    riskLevel: 'Medium',
    mitigationMeasures: ['Rate Hedging', 'Portfolio Diversification', 'Regular Review'],
    owner: 'Treasury Department',
    lastReview: '2024-10-10',
    nextReview: '2024-11-10'
  }
];

// Utility functions
export const getOverdueReports = () => {
  const today = new Date();
  return nrbReportsData.filter(report => {
    const dueDate = new Date(report.nextDue);
    return dueDate < today && report.status !== 'Submitted';
  });
};

export const getUpcomingReports = (days = 7) => {
  const today = new Date();
  const futureDate = new Date();
  futureDate.setDate(today.getDate() + days);
  
  return nrbReportsData.filter(report => {
    const dueDate = new Date(report.nextDue);
    return dueDate >= today && dueDate <= futureDate && report.status !== 'Submitted';
  });
};

export const getComplianceScore = () => {
  const totalItems = complianceChecklistData.reduce((sum, cat) => sum + cat.items.length, 0);
  const compliantItems = complianceChecklistData.reduce((sum, cat) => 
    sum + cat.items.filter(item => item.status === 'Compliant').length, 0
  );
  
  return {
    score: ((compliantItems / totalItems) * 100).toFixed(1),
    compliant: compliantItems,
    total: totalItems,
    nonCompliant: totalItems - compliantItems
  };
};

export const getRiskSummary = () => {
  const riskCounts = riskMatrixData.reduce((acc, risk) => {
    acc[risk.riskLevel] = (acc[risk.riskLevel] || 0) + 1;
    return acc;
  }, {});
  
  return {
    total: riskMatrixData.length,
    critical: riskCounts.Critical || 0,
    high: riskCounts.High || 0,
    medium: riskCounts.Medium || 0,
    low: riskCounts.Low || 0
  };
};

export const getVerificationSummary = () => {
  const total = documentVerificationData.reduce((sum, doc) => sum + doc.totalDocuments, 0);
  const verified = documentVerificationData.reduce((sum, doc) => sum + doc.verified, 0);
  const pending = documentVerificationData.reduce((sum, doc) => sum + doc.pending, 0);
  const rejected = documentVerificationData.reduce((sum, doc) => sum + doc.rejected, 0);
  
  return {
    total,
    verified,
    pending,
    rejected,
    verificationRate: ((verified / total) * 100).toFixed(1)
  };
};