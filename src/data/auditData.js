// Audit & Risk Management Data
import { addDays, subDays, format } from 'date-fns';

// Generate realistic audit data
const auditTypes = ['Internal Audit', 'External Audit', 'Compliance Review', 'Risk Assessment', 'Operational Audit', 'IT Audit'];
const auditStatuses = ['Scheduled', 'In Progress', 'Completed', 'Overdue', 'Pending Review'];
const riskCategories = ['Operational', 'Credit', 'Market', 'Liquidity', 'Compliance', 'Strategic', 'Technology', 'Reputational'];
const riskLevels = ['Low', 'Medium', 'High', 'Critical'];
const auditFindings = ['Minor', 'Moderate', 'Major', 'Critical'];

// Generate audit schedule data
export const auditScheduleData = [
  {
    id: 'AUD2024001',
    auditTitle: 'Q4 Internal Audit - Credit Operations',
    auditType: 'Internal Audit',
    department: 'Credit Department',
    auditor: 'Ramesh Shrestha',
    scheduledDate: '2024-03-15',
    endDate: '2024-03-30',
    status: 'In Progress',
    priority: 'High',
    scope: 'Credit appraisal process, documentation, and compliance',
    resources: ['Ramesh Shrestha', 'Sita Gurung'],
    estimatedHours: 120,
    actualHours: 85,
    completionPercentage: 70,
    findings: 3,
    recommendations: 5
  },
  {
    id: 'AUD2024002',
    auditTitle: 'NRB Compliance Audit 2024',
    auditType: 'External Audit',
    department: 'Compliance',
    auditor: 'Nepal Rastra Bank',
    scheduledDate: '2024-04-01',
    endDate: '2024-04-15',
    status: 'Scheduled',
    priority: 'Critical',
    scope: 'NRB directives compliance, regulatory requirements',
    resources: ['All Departments'],
    estimatedHours: 200,
    actualHours: 0,
    completionPercentage: 0,
    findings: 0,
    recommendations: 0
  },
  {
    id: 'AUD2024003',
    auditTitle: 'IT Security Assessment',
    auditType: 'IT Audit',
    department: 'IT Department',
    auditor: 'Krishna Karki',
    scheduledDate: '2024-02-20',
    endDate: '2024-03-05',
    status: 'Completed',
    priority: 'High',
    scope: 'Cybersecurity, data protection, system vulnerabilities',
    resources: ['Krishna Karki', 'Binod Thapa'],
    estimatedHours: 80,
    actualHours: 95,
    completionPercentage: 100,
    findings: 8,
    recommendations: 12
  },
  {
    id: 'AUD2024004',
    auditTitle: 'Branch Operations Audit - Kathmandu',
    auditType: 'Operational Audit',
    department: 'Branch Operations',
    auditor: 'Gita Maharjan',
    scheduledDate: '2024-01-15',
    endDate: '2024-02-15',
    status: 'Completed',
    priority: 'Medium',
    scope: 'Cash handling, customer service, operational procedures',
    resources: ['Gita Maharjan', 'Raj Kumar Shahi'],
    estimatedHours: 150,
    actualHours: 160,
    completionPercentage: 100,
    findings: 5,
    recommendations: 8
  },
  {
    id: 'AUD2024005',
    auditTitle: 'Annual Financial Audit',
    auditType: 'External Audit',
    department: 'Finance',
    auditor: 'XYZ & Associates',
    scheduledDate: '2024-03-01',
    endDate: '2024-03-31',
    status: 'Overdue',
    priority: 'Critical',
    scope: 'Financial statements, accounting procedures, internal controls',
    resources: ['Finance Team'],
    estimatedHours: 300,
    actualHours: 180,
    completionPercentage: 60,
    findings: 4,
    recommendations: 6
  }
];

// Risk assessment data with Nepal microfinance specific risks
export const riskAssessmentData = [
  {
    id: 'RISK2024001',
    riskTitle: 'Credit Concentration Risk',
    category: 'Credit',
    description: 'High concentration of loans in agricultural sector',
    identifiedBy: 'Ramesh Bhatta',
    identifiedDate: '2024-02-15',
    riskLevel: 'High',
    probabilityScore: 7,
    impactScore: 8,
    riskScore: 56,
    mitigation: 'Diversify loan portfolio across sectors',
    owner: 'Credit Manager',
    reviewDate: '2024-04-15',
    status: 'Active',
    controls: ['Sector-wise lending limits', 'Portfolio monitoring'],
    indicators: ['Sector concentration ratio', 'Portfolio diversity index'],
    lastReviewDate: '2024-02-28',
    actionPlan: 'Increase lending to SMEs and service sectors',
    residualRisk: 'Medium'
  },
  {
    id: 'RISK2024002',
    riskTitle: 'Liquidity Risk in Remote Areas',
    category: 'Liquidity',
    description: 'Insufficient cash availability in remote branch locations',
    identifiedBy: 'Sita Gurung',
    identifiedDate: '2024-02-10',
    riskLevel: 'Medium',
    probabilityScore: 6,
    impactScore: 6,
    riskScore: 36,
    mitigation: 'Implement cash forecasting and management system',
    owner: 'Operations Manager',
    reviewDate: '2024-03-31',
    status: 'Active',
    controls: ['Daily cash monitoring', 'Inter-branch transfers'],
    indicators: ['Cash ratio', 'ATM downtime'],
    lastReviewDate: '2024-02-25',
    actionPlan: 'Install additional ATMs and improve cash logistics',
    residualRisk: 'Low'
  },
  {
    id: 'RISK2024003',
    riskTitle: 'Regulatory Compliance Risk',
    category: 'Compliance',
    description: 'Changes in NRB regulations and directives',
    identifiedBy: 'Compliance Officer',
    identifiedDate: '2024-01-20',
    riskLevel: 'High',
    probabilityScore: 8,
    impactScore: 9,
    riskScore: 72,
    mitigation: 'Regular monitoring of regulatory updates',
    owner: 'Compliance Head',
    reviewDate: '2024-03-20',
    status: 'Active',
    controls: ['Regulatory monitoring', 'Compliance training'],
    indicators: ['Compliance violations', 'Regulatory penalties'],
    lastReviewDate: '2024-02-20',
    actionPlan: 'Enhance compliance monitoring system',
    residualRisk: 'Medium'
  },
  {
    id: 'RISK2024004',
    riskTitle: 'Cybersecurity Threats',
    category: 'Technology',
    description: 'Increasing cyber attacks on financial institutions',
    identifiedBy: 'IT Security Team',
    identifiedDate: '2024-02-01',
    riskLevel: 'Critical',
    probabilityScore: 9,
    impactScore: 9,
    riskScore: 81,
    mitigation: 'Implement advanced security measures and monitoring',
    owner: 'IT Manager',
    reviewDate: '2024-03-15',
    status: 'Active',
    controls: ['Firewall protection', 'Intrusion detection', 'Security training'],
    indicators: ['Security incidents', 'Vulnerability assessments'],
    lastReviewDate: '2024-02-28',
    actionPlan: 'Upgrade security infrastructure and conduct penetration testing',
    residualRisk: 'High'
  },
  {
    id: 'RISK2024005',
    riskTitle: 'Natural Disaster Risk',
    category: 'Operational',
    description: 'Earthquake, flood, and landslide risks in Nepal',
    identifiedBy: 'Risk Committee',
    identifiedDate: '2024-01-10',
    riskLevel: 'High',
    probabilityScore: 7,
    impactScore: 8,
    riskScore: 56,
    mitigation: 'Develop comprehensive disaster recovery plan',
    owner: 'Operations Head',
    reviewDate: '2024-06-10',
    status: 'Active',
    controls: ['Insurance coverage', 'Backup facilities', 'Emergency procedures'],
    indicators: ['Insurance claims', 'Business continuity tests'],
    lastReviewDate: '2024-02-10',
    actionPlan: 'Conduct disaster preparedness training and update BCP',
    residualRisk: 'Medium'
  }
];

// Compliance monitoring data
export const complianceData = [
  {
    id: 'COMP2024001',
    regulation: 'NRB Directive No. 14 (Credit Information)',
    requirement: 'Submit credit information to CIB within 15 days',
    department: 'Credit Department',
    frequency: 'Monthly',
    lastSubmission: '2024-02-28',
    nextDueDate: '2024-03-15',
    status: 'Compliant',
    responsible: 'Hari Prasad Sharma',
    documents: ['CIB Report', 'Submission Receipt'],
    penalties: 0,
    comments: 'Submitted on time with accurate information'
  },
  {
    id: 'COMP2024002',
    regulation: 'NRB Directive No. 2 (Licensing)',
    requirement: 'Maintain minimum capital adequacy ratio of 11%',
    department: 'Finance',
    frequency: 'Quarterly',
    lastSubmission: '2024-01-31',
    nextDueDate: '2024-04-30',
    status: 'Compliant',
    responsible: 'Finance Manager',
    documents: ['CAR Calculation', 'Financial Statements'],
    penalties: 0,
    comments: 'Current CAR is 13.5%, well above minimum requirement'
  },
  {
    id: 'COMP2024003',
    regulation: 'NRB Directive No. 7 (Interest Rate)',
    requirement: 'Maintain interest spread within prescribed limits',
    department: 'Treasury',
    frequency: 'Monthly',
    lastSubmission: '2024-02-29',
    nextDueDate: '2024-03-31',
    status: 'Pending',
    responsible: 'Treasury Head',
    documents: ['Interest Rate Report'],
    penalties: 0,
    comments: 'Report preparation in progress'
  },
  {
    id: 'COMP2024004',
    regulation: 'Anti-Money Laundering Act',
    requirement: 'File STR/CTR reports for suspicious transactions',
    department: 'Compliance',
    frequency: 'As Required',
    lastSubmission: '2024-02-20',
    nextDueDate: 'Ongoing',
    status: 'Compliant',
    responsible: 'Compliance Officer',
    documents: ['STR Reports', 'Training Records'],
    penalties: 0,
    comments: '3 STR reports filed in February 2024'
  },
  {
    id: 'COMP2024005',
    regulation: 'NRB Directive No. 16 (Corporate Governance)',
    requirement: 'Conduct board meetings at least 6 times per year',
    department: 'Corporate Secretary',
    frequency: 'Bi-monthly',
    lastSubmission: '2024-02-15',
    nextDueDate: '2024-04-15',
    status: 'Overdue',
    responsible: 'Company Secretary',
    documents: ['Board Minutes', 'Attendance Records'],
    penalties: 1,
    comments: 'February meeting postponed, penalty of रू 25,000 imposed'
  }
];

// Audit findings and reports data
export const auditFindingsData = [
  {
    id: 'FIND2024001',
    auditId: 'AUD2024003',
    auditTitle: 'IT Security Assessment',
    finding: 'Weak password policies',
    category: 'Security',
    severity: 'Major',
    description: 'Current password policy allows weak passwords, no complexity requirements',
    recommendation: 'Implement strong password policy with complexity requirements',
    managementResponse: 'Accepted - Will implement within 30 days',
    targetDate: '2024-04-05',
    responsible: 'IT Manager',
    status: 'Open',
    implementationDate: null,
    evidence: ['Password policy document', 'User account analysis'],
    riskRating: 'High',
    businessImpact: 'Potential unauthorized system access'
  },
  {
    id: 'FIND2024002',
    auditId: 'AUD2024003',
    auditTitle: 'IT Security Assessment',
    finding: 'Outdated antivirus software',
    category: 'Security',
    severity: 'Moderate',
    description: 'Some workstations running outdated antivirus definitions',
    recommendation: 'Update all antivirus software to latest versions',
    managementResponse: 'Accepted - Already in progress',
    targetDate: '2024-03-20',
    responsible: 'IT Support Team',
    status: 'In Progress',
    implementationDate: null,
    evidence: ['Antivirus status report', 'System scan results'],
    riskRating: 'Medium',
    businessImpact: 'Increased malware vulnerability'
  },
  {
    id: 'FIND2024003',
    auditId: 'AUD2024004',
    auditTitle: 'Branch Operations Audit - Kathmandu',
    finding: 'Incomplete customer KYC documentation',
    category: 'Compliance',
    severity: 'Major',
    description: '15% of customer files missing required KYC documents',
    recommendation: 'Complete missing KYC documentation and implement verification checklist',
    managementResponse: 'Partially Accepted - Will complete within 60 days',
    targetDate: '2024-04-15',
    responsible: 'Branch Manager',
    status: 'Open',
    implementationDate: null,
    evidence: ['KYC file review', 'Compliance checklist'],
    riskRating: 'High',
    businessImpact: 'Regulatory non-compliance, potential penalties'
  },
  {
    id: 'FIND2024004',
    auditId: 'AUD2024004',
    auditTitle: 'Branch Operations Audit - Kathmandu',
    finding: 'Cash counting discrepancies',
    category: 'Operations',
    severity: 'Minor',
    description: 'Minor discrepancies in daily cash counts, no proper documentation',
    recommendation: 'Implement dual verification for cash counting and proper documentation',
    managementResponse: 'Accepted - Process already revised',
    targetDate: '2024-03-01',
    responsible: 'Cashier',
    status: 'Closed',
    implementationDate: '2024-03-01',
    evidence: ['Cash count sheets', 'Vault inspection report'],
    riskRating: 'Low',
    businessImpact: 'Minor operational inefficiency'
  },
  {
    id: 'FIND2024005',
    auditId: 'AUD2024001',
    auditTitle: 'Q4 Internal Audit - Credit Operations',
    finding: 'Loan approval documentation gaps',
    category: 'Credit',
    severity: 'Major',
    description: 'Credit committee meeting minutes incomplete for 8 loan approvals',
    recommendation: 'Ensure complete documentation of all credit decisions',
    managementResponse: 'Accepted - Will implement standardized templates',
    targetDate: '2024-04-01',
    responsible: 'Credit Manager',
    status: 'Open',
    implementationDate: null,
    evidence: ['Credit files review', 'Committee minutes analysis'],
    riskRating: 'High',
    businessImpact: 'Audit trail deficiency, regulatory risk'
  }
];

// Audit statistics and metrics
export const auditMetrics = {
  totalAudits: auditScheduleData.length,
  completedAudits: auditScheduleData.filter(audit => audit.status === 'Completed').length,
  inProgressAudits: auditScheduleData.filter(audit => audit.status === 'In Progress').length,
  overdueAudits: auditScheduleData.filter(audit => audit.status === 'Overdue').length,
  totalFindings: auditFindingsData.length,
  criticalFindings: auditFindingsData.filter(finding => finding.severity === 'Critical').length,
  majorFindings: auditFindingsData.filter(finding => finding.severity === 'Major').length,
  openFindings: auditFindingsData.filter(finding => finding.status === 'Open').length,
  closedFindings: auditFindingsData.filter(finding => finding.status === 'Closed').length,
  totalRisks: riskAssessmentData.length,
  criticalRisks: riskAssessmentData.filter(risk => risk.riskLevel === 'Critical').length,
  highRisks: riskAssessmentData.filter(risk => risk.riskLevel === 'High').length,
  complianceItems: complianceData.length,
  compliantItems: complianceData.filter(item => item.status === 'Compliant').length,
  overdueCompliance: complianceData.filter(item => item.status === 'Overdue').length
};

// Risk dashboard data for charts
export const riskDashboardData = {
  riskByCategory: riskCategories.map(category => ({
    category,
    count: riskAssessmentData.filter(risk => risk.category === category).length,
    avgScore: Math.round(riskAssessmentData
      .filter(risk => risk.category === category)
      .reduce((sum, risk) => sum + risk.riskScore, 0) / 
      riskAssessmentData.filter(risk => risk.category === category).length || 0)
  })),
  
  riskTrend: [
    { month: 'Oct 2023', identified: 8, mitigated: 5, residual: 3 },
    { month: 'Nov 2023', identified: 12, mitigated: 7, residual: 8 },
    { month: 'Dec 2023', identified: 15, mitigated: 10, residual: 13 },
    { month: 'Jan 2024', identified: 18, mitigated: 12, residual: 19 },
    { month: 'Feb 2024', identified: 22, mitigated: 15, residual: 26 },
    { month: 'Mar 2024', identified: 25, mitigated: 18, residual: 33 }
  ],
  
  auditEffectiveness: [
    { quarter: 'Q1 2023', planned: 12, completed: 11, findings: 45, resolved: 38 },
    { quarter: 'Q2 2023', planned: 15, completed: 14, findings: 52, resolved: 47 },
    { quarter: 'Q3 2023', planned: 18, completed: 16, findings: 61, resolved: 55 },
    { quarter: 'Q4 2023', planned: 20, completed: 18, findings: 68, resolved: 62 },
    { quarter: 'Q1 2024', planned: 22, completed: 20, findings: 71, resolved: 65 }
  ],
  
  complianceStatus: [
    { regulation: 'NRB Directives', compliant: 85, nonCompliant: 15 },
    { regulation: 'AML/CFT', compliant: 92, nonCompliant: 8 },
    { regulation: 'Corporate Governance', compliant: 78, nonCompliant: 22 },
    { regulation: 'Consumer Protection', compliant: 88, nonCompliant: 12 },
    { regulation: 'Data Protection', compliant: 75, nonCompliant: 25 }
  ]
};

// Utility functions for audit calculations
export const calculateAuditMetrics = () => {
  const totalPlannedHours = auditScheduleData.reduce((sum, audit) => sum + audit.estimatedHours, 0);
  const totalActualHours = auditScheduleData.reduce((sum, audit) => sum + audit.actualHours, 0);
  const averageCompletion = Math.round(
    auditScheduleData.reduce((sum, audit) => sum + audit.completionPercentage, 0) / auditScheduleData.length
  );
  
  return {
    totalPlannedHours,
    totalActualHours,
    averageCompletion,
    efficiencyRatio: Math.round((totalActualHours / totalPlannedHours) * 100),
    findingsPerAudit: Math.round(
      auditScheduleData.reduce((sum, audit) => sum + audit.findings, 0) / auditScheduleData.length
    )
  };
};

export const calculateRiskMetrics = () => {
  const totalRiskScore = riskAssessmentData.reduce((sum, risk) => sum + risk.riskScore, 0);
  const averageRiskScore = Math.round(totalRiskScore / riskAssessmentData.length);
  
  const riskDistribution = riskLevels.map(level => ({
    level,
    count: riskAssessmentData.filter(risk => risk.riskLevel === level).length,
    percentage: Math.round(
      (riskAssessmentData.filter(risk => risk.riskLevel === level).length / riskAssessmentData.length) * 100
    )
  }));
  
  return {
    totalRiskScore,
    averageRiskScore,
    riskDistribution,
    activeRisks: riskAssessmentData.filter(risk => risk.status === 'Active').length,
    mitigatedRisks: riskAssessmentData.filter(risk => risk.residualRisk === 'Low').length
  };
};

export const getComplianceScore = () => {
  const totalItems = complianceData.length;
  const compliantItems = complianceData.filter(item => item.status === 'Compliant').length;
  
  return {
    score: Math.round((compliantItems / totalItems) * 100),
    compliantItems,
    totalItems,
    overdueItems: complianceData.filter(item => item.status === 'Overdue').length,
    pendingItems: complianceData.filter(item => item.status === 'Pending').length
  };
};

export const generateAuditReport = (auditId) => {
  const audit = auditScheduleData.find(a => a.id === auditId);
  const findings = auditFindingsData.filter(f => f.auditId === auditId);
  
  if (!audit) return null;
  
  return {
    audit,
    findings,
    summary: {
      totalFindings: findings.length,
      criticalFindings: findings.filter(f => f.severity === 'Critical').length,
      majorFindings: findings.filter(f => f.severity === 'Major').length,
      openFindings: findings.filter(f => f.status === 'Open').length,
      effectivenessScore: Math.round(
        ((findings.filter(f => f.status === 'Closed').length) / findings.length) * 100
      ) || 0
    }
  };
};