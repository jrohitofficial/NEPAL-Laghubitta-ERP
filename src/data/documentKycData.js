// Document & KYC Management Data for Nepal Microfinance
import { addDays, subDays, format } from 'date-fns';

// Document Management Data
export const documentManagementData = [
  {
    id: 'DOC001',
    documentId: 'KYC-2024-001',
    customerId: 'CUST001245',
    customerName: 'Ram Bahadur Thapa',
    documentType: 'KYC Documents',
    category: 'Identity Verification',
    title: 'Complete KYC Package - Ram Bahadur Thapa',
    description: 'Comprehensive KYC documentation including citizenship, photos, and verification forms',
    status: 'Verified',
    priority: 'High',
    createdDate: '2024-03-01',
    verifiedDate: '2024-03-05',
    expiryDate: '2025-03-01',
    uploadedBy: 'Sita Sharma',
    verifiedBy: 'Maya Gurung',
    branch: 'New Baneshwor Branch',
    fileSize: '2.5 MB',
    fileCount: 8,
    documents: [
      { name: 'Citizenship Certificate', type: 'PDF', size: '512 KB', status: 'Verified', uploadDate: '2024-03-01' },
      { name: 'Passport Size Photo', type: 'JPG', size: '256 KB', status: 'Verified', uploadDate: '2024-03-01' },
      { name: 'Signature Specimen', type: 'JPG', size: '128 KB', status: 'Verified', uploadDate: '2024-03-01' },
      { name: 'Address Verification', type: 'PDF', size: '384 KB', status: 'Verified', uploadDate: '2024-03-02' },
      { name: 'Income Certificate', type: 'PDF', size: '256 KB', status: 'Verified', uploadDate: '2024-03-02' },
      { name: 'Bank Statement', type: 'PDF', size: '512 KB', status: 'Verified', uploadDate: '2024-03-03' },
      { name: 'PAN Certificate', type: 'PDF', size: '256 KB', status: 'Verified', uploadDate: '2024-03-03' },
      { name: 'KYC Form', type: 'PDF', size: '384 KB', status: 'Verified', uploadDate: '2024-03-04' }
    ],
    tags: ['KYC', 'Identity', 'Verified', 'Complete'],
    notes: 'All documents verified and compliant with Nepal Rastra Bank guidelines.',
    complianceChecks: {
      citizenshipVerified: true,
      addressVerified: true,
      incomeVerified: true,
      panVerified: true,
      photoMatched: true,
      signatureVerified: true,
      nrbCompliant: true
    }
  },
  {
    id: 'DOC002',
    documentId: 'LOAN-2024-002',
    customerId: 'CUST001246',
    customerName: 'Sita Devi Sharma',
    documentType: 'Loan Documents',
    category: 'Credit Documentation',
    title: 'Education Loan Documentation - Sita Sharma',
    description: 'Complete education loan application with supporting documents and guarantor information',
    status: 'Under Review',
    priority: 'Medium',
    createdDate: '2024-03-08',
    verifiedDate: null,
    expiryDate: '2024-06-08',
    uploadedBy: 'Binod Chaudhary',
    verifiedBy: null,
    branch: 'Pokhara Branch',
    fileSize: '4.2 MB',
    fileCount: 12,
    documents: [
      { name: 'Loan Application Form', type: 'PDF', size: '512 KB', status: 'Under Review', uploadDate: '2024-03-08' },
      { name: 'Admission Letter', type: 'PDF', size: '256 KB', status: 'Verified', uploadDate: '2024-03-08' },
      { name: 'Academic Transcripts', type: 'PDF', size: '384 KB', status: 'Verified', uploadDate: '2024-03-08' },
      { name: 'Fee Structure', type: 'PDF', size: '256 KB', status: 'Verified', uploadDate: '2024-03-09' },
      { name: 'Guarantor KYC', type: 'PDF', size: '1.2 MB', status: 'Under Review', uploadDate: '2024-03-09' },
      { name: 'Property Valuation', type: 'PDF', size: '512 KB', status: 'Pending', uploadDate: '2024-03-10' },
      { name: 'Income Statement', type: 'PDF', size: '256 KB', status: 'Under Review', uploadDate: '2024-03-10' },
      { name: 'Character Certificate', type: 'PDF', size: '128 KB', status: 'Verified', uploadDate: '2024-03-10' }
    ],
    tags: ['Loan', 'Education', 'Under Review', 'Guarantor Required'],
    notes: 'Pending property valuation report. Guarantor documentation under verification.',
    complianceChecks: {
      applicationComplete: true,
      academicDocuments: true,
      guarantorKyc: false,
      propertyValuation: false,
      incomeVerification: false,
      nrbCompliant: false
    }
  },
  {
    id: 'DOC003',
    documentId: 'BUS-2024-003',
    customerId: 'CUST001247',
    customerName: 'Hari Prasad Poudel',
    documentType: 'Business Documents',
    category: 'Commercial Documentation',
    title: 'Agriculture Business Registration - Hari Poudel',
    description: 'Business registration documents for agriculture venture and loan application',
    status: 'Rejected',
    priority: 'Low',
    createdDate: '2024-02-15',
    verifiedDate: '2024-02-20',
    expiryDate: '2024-05-15',
    uploadedBy: 'Maya Gurung',
    verifiedBy: 'Hari Poudel',
    branch: 'Bhaktapur Branch',
    fileSize: '1.8 MB',
    fileCount: 6,
    documents: [
      { name: 'Business Registration', type: 'PDF', size: '256 KB', status: 'Rejected', uploadDate: '2024-02-15' },
      { name: 'Tax Registration', type: 'PDF', size: '128 KB', status: 'Rejected', uploadDate: '2024-02-15' },
      { name: 'Land Certificate', type: 'PDF', size: '512 KB', status: 'Verified', uploadDate: '2024-02-16' },
      { name: 'Agriculture Plan', type: 'PDF', size: '384 KB', status: 'Under Review', uploadDate: '2024-02-16' },
      { name: 'Financial Projections', type: 'PDF', size: '256 KB', status: 'Rejected', uploadDate: '2024-02-17' },
      { name: 'Market Analysis', type: 'PDF', size: '256 KB', status: 'Under Review', uploadDate: '2024-02-17' }
    ],
    tags: ['Business', 'Agriculture', 'Rejected', 'Incomplete'],
    notes: 'Business registration documents incomplete. Tax registration number invalid. Requires resubmission.',
    complianceChecks: {
      businessRegistration: false,
      taxRegistration: false,
      landOwnership: true,
      businessPlan: true,
      financialProjections: false,
      nrbCompliant: false
    }
  },
  {
    id: 'DOC004',
    documentId: 'INS-2024-004',
    customerId: 'CUST001248',
    customerName: 'Maya Gurung',
    documentType: 'Insurance Documents',
    category: 'Risk Management',
    title: 'Life Insurance Policy Documentation - Maya Gurung',
    description: 'Life insurance policy documents and beneficiary information',
    status: 'Active',
    priority: 'Medium',
    createdDate: '2024-01-20',
    verifiedDate: '2024-01-25',
    expiryDate: '2025-01-20',
    uploadedBy: 'Kamala Rai',
    verifiedBy: 'Sita Sharma',
    branch: 'Chitwan Branch',
    fileSize: '3.1 MB',
    fileCount: 7,
    documents: [
      { name: 'Insurance Application', type: 'PDF', size: '512 KB', status: 'Verified', uploadDate: '2024-01-20' },
      { name: 'Medical Certificate', type: 'PDF', size: '384 KB', status: 'Verified', uploadDate: '2024-01-20' },
      { name: 'Beneficiary Forms', type: 'PDF', size: '256 KB', status: 'Verified', uploadDate: '2024-01-21' },
      { name: 'Premium Payment Receipt', type: 'PDF', size: '128 KB', status: 'Verified', uploadDate: '2024-01-22' },
      { name: 'Policy Terms', type: 'PDF', size: '1.2 MB', status: 'Verified', uploadDate: '2024-01-22' },
      { name: 'Nominee KYC', type: 'PDF', size: '512 KB', status: 'Verified', uploadDate: '2024-01-23' },
      { name: 'Agent Agreement', type: 'PDF', size: '256 KB', status: 'Verified', uploadDate: '2024-01-24' }
    ],
    tags: ['Insurance', 'Life Policy', 'Active', 'Verified'],
    notes: 'All documentation complete. Policy active and premium payments up to date.',
    complianceChecks: {
      medicalClearance: true,
      beneficiaryComplete: true,
      premiumPaid: true,
      agentVerified: true,
      policyTermsAccepted: true,
      nrbCompliant: true
    }
  }
];

// KYC Verification Data
export const kycVerificationData = [
  {
    id: 'KYC001',
    customerId: 'CUST001245',
    customerName: 'Ram Bahadur Thapa',
    kycId: 'KYC-VER-2024-001',
    verificationLevel: 'Full KYC',
    status: 'Verified',
    initiatedDate: '2024-03-01',
    completedDate: '2024-03-05',
    expiryDate: '2025-03-05',
    verifierName: 'Maya Gurung',
    branch: 'New Baneshwor Branch',
    riskScore: 'Low',
    complianceStatus: 'Compliant',
    verificationSteps: [
      { step: 'Identity Verification', status: 'Completed', date: '2024-03-01', notes: 'Citizenship verified against government database' },
      { step: 'Address Verification', status: 'Completed', date: '2024-03-02', notes: 'Ward office verification completed' },
      { step: 'Income Verification', status: 'Completed', date: '2024-03-03', notes: 'Salary certificate and bank statements verified' },
      { step: 'Reference Check', status: 'Completed', date: '2024-03-04', notes: 'Character references contacted and verified' },
      { step: 'Final Review', status: 'Completed', date: '2024-03-05', notes: 'All verification steps completed successfully' }
    ],
    documents: {
      citizenship: { verified: true, issueDate: '2010-05-15', issueOffice: 'Kathmandu CDO' },
      panCard: { verified: true, number: 'PAN123456789', issueDate: '2015-08-20' },
      bankStatement: { verified: true, period: '6 months', averageBalance: 125000 },
      incomeProof: { verified: true, type: 'Salary Certificate', monthlyIncome: 85000 },
      addressProof: { verified: true, type: 'Ward Certificate', issueDate: '2024-02-28' },
      photograph: { verified: true, matched: true, uploadDate: '2024-03-01' }
    },
    biometricData: {
      fingerprint: { captured: true, matched: true, quality: 'Excellent' },
      signature: { captured: true, matched: true, quality: 'Good' },
      faceRecognition: { captured: true, matched: true, quality: 'Excellent' }
    },
    riskAssessment: {
      politicalExposure: 'No',
      sanctionListCheck: 'Clear',
      adverseMediaCheck: 'Clear',
      creditHistoryCheck: 'Good',
      transactionPattern: 'Normal',
      overallRisk: 'Low'
    }
  },
  {
    id: 'KYC002',
    customerId: 'CUST001246',
    customerName: 'Sita Devi Sharma',
    kycId: 'KYC-VER-2024-002',
    verificationLevel: 'Basic KYC',
    status: 'Pending',
    initiatedDate: '2024-03-08',
    completedDate: null,
    expiryDate: '2024-06-08',
    verifierName: 'Binod Chaudhary',
    branch: 'Pokhara Branch',
    riskScore: 'Medium',
    complianceStatus: 'In Progress',
    verificationSteps: [
      { step: 'Identity Verification', status: 'Completed', date: '2024-03-08', notes: 'Citizenship document submitted and verified' },
      { step: 'Address Verification', status: 'Pending', date: null, notes: 'Ward office verification in progress' },
      { step: 'Income Verification', status: 'Pending', date: null, notes: 'Awaiting salary certificate from employer' },
      { step: 'Reference Check', status: 'Not Started', date: null, notes: 'Pending completion of address verification' },
      { step: 'Final Review', status: 'Not Started', date: null, notes: 'Awaiting completion of all previous steps' }
    ],
    documents: {
      citizenship: { verified: true, issueDate: '2008-08-22', issueOffice: 'Kaski CDO' },
      panCard: { verified: false, number: 'PAN234567890', issueDate: '2016-12-10' },
      bankStatement: { verified: false, period: null, averageBalance: null },
      incomeProof: { verified: false, type: 'Pending', monthlyIncome: null },
      addressProof: { verified: false, type: 'Pending', issueDate: null },
      photograph: { verified: true, matched: true, uploadDate: '2024-03-08' }
    },
    biometricData: {
      fingerprint: { captured: true, matched: true, quality: 'Good' },
      signature: { captured: true, matched: false, quality: 'Poor' },
      faceRecognition: { captured: true, matched: true, quality: 'Good' }
    },
    riskAssessment: {
      politicalExposure: 'No',
      sanctionListCheck: 'Clear',
      adverseMediaCheck: 'Clear',
      creditHistoryCheck: 'Pending',
      transactionPattern: 'Not Available',
      overallRisk: 'Medium'
    }
  }
];

// Document Templates Data
export const documentTemplatesData = [
  {
    id: 'TEMP001',
    templateId: 'KYC-FORM-V1',
    name: 'KYC Application Form',
    category: 'KYC Forms',
    type: 'PDF Template',
    description: 'Standard KYC application form for new customer onboarding',
    version: '1.2',
    status: 'Active',
    createdDate: '2024-01-15',
    lastModified: '2024-02-20',
    createdBy: 'System Administrator',
    approvedBy: 'Maya Gurung',
    usage: 'Customer Onboarding',
    language: 'English/Nepali',
    fields: [
      { name: 'Customer Name', type: 'Text', required: true, validation: 'Name format' },
      { name: 'Date of Birth', type: 'Date', required: true, validation: 'Age > 18' },
      { name: 'Citizenship Number', type: 'Text', required: true, validation: 'Nepal citizenship format' },
      { name: 'PAN Number', type: 'Text', required: true, validation: 'PAN format' },
      { name: 'Address', type: 'Textarea', required: true, validation: 'Complete address' },
      { name: 'Phone Number', type: 'Text', required: true, validation: 'Nepal phone format' },
      { name: 'Email', type: 'Email', required: false, validation: 'Email format' },
      { name: 'Occupation', type: 'Select', required: true, validation: 'Valid occupation' },
      { name: 'Monthly Income', type: 'Number', required: true, validation: 'Positive number' },
      { name: 'Signature', type: 'Signature', required: true, validation: 'Valid signature' }
    ],
    fileSize: '256 KB',
    downloadCount: 156,
    tags: ['KYC', 'Customer', 'Onboarding', 'Required']
  },
  {
    id: 'TEMP002',
    templateId: 'LOAN-APP-V2',
    name: 'Loan Application Form',
    category: 'Loan Forms',
    type: 'PDF Template',
    description: 'General loan application form for all loan products',
    version: '2.1',
    status: 'Active',
    createdDate: '2024-01-10',
    lastModified: '2024-03-01',
    createdBy: 'Loan Department',
    approvedBy: 'Hari Poudel',
    usage: 'Loan Processing',
    language: 'English/Nepali',
    fields: [
      { name: 'Loan Type', type: 'Select', required: true, validation: 'Valid loan type' },
      { name: 'Loan Amount', type: 'Number', required: true, validation: 'Within limit' },
      { name: 'Loan Purpose', type: 'Textarea', required: true, validation: 'Detailed purpose' },
      { name: 'Repayment Period', type: 'Number', required: true, validation: 'Valid tenure' },
      { name: 'Collateral Details', type: 'Textarea', required: false, validation: 'Collateral info' },
      { name: 'Guarantor Information', type: 'Section', required: true, validation: 'Complete guarantor KYC' },
      { name: 'Income Documentation', type: 'File Upload', required: true, validation: 'Valid income proof' },
      { name: 'Business Plan', type: 'File Upload', required: false, validation: 'Business loans only' }
    ],
    fileSize: '384 KB',
    downloadCount: 89,
    tags: ['Loan', 'Application', 'Credit', 'Financial']
  },
  {
    id: 'TEMP003',
    templateId: 'ADDR-PROOF-V1',
    name: 'Address Verification Form',
    category: 'Verification Forms',
    type: 'PDF Template',
    description: 'Address verification form for KYC compliance',
    version: '1.0',
    status: 'Active',
    createdDate: '2024-02-01',
    lastModified: '2024-02-01',
    createdBy: 'Compliance Team',
    approvedBy: 'Sita Sharma',
    usage: 'Address Verification',
    language: 'Nepali',
    fields: [
      { name: 'Ward Number', type: 'Number', required: true, validation: 'Valid ward number' },
      { name: 'Municipality/VDC', type: 'Text', required: true, validation: 'Valid municipality' },
      { name: 'District', type: 'Select', required: true, validation: 'Nepal districts' },
      { name: 'Province', type: 'Select', required: true, validation: 'Nepal provinces' },
      { name: 'Landmark', type: 'Text', required: false, validation: 'Local landmark' },
      { name: 'Verification Officer', type: 'Text', required: true, validation: 'Authorized officer' },
      { name: 'Verification Date', type: 'Date', required: true, validation: 'Current date' },
      { name: 'Office Seal', type: 'Image', required: true, validation: 'Official seal' }
    ],
    fileSize: '128 KB',
    downloadCount: 234,
    tags: ['Address', 'Verification', 'KYC', 'Compliance']
  },
  {
    id: 'TEMP004',
    templateId: 'CHAR-CERT-V1',
    name: 'Character Certificate Format',
    category: 'Certificates',
    type: 'PDF Template',
    description: 'Character certificate template for loan guarantors',
    version: '1.1',
    status: 'Active',
    createdDate: '2024-01-25',
    lastModified: '2024-02-15',
    createdBy: 'Legal Department',
    approvedBy: 'Maya Gurung',
    usage: 'Loan Guarantee',
    language: 'English/Nepali',
    fields: [
      { name: 'Certificate Number', type: 'Text', required: true, validation: 'Unique number' },
      { name: 'Applicant Name', type: 'Text', required: true, validation: 'Full name' },
      { name: 'Father Name', type: 'Text', required: true, validation: 'Father full name' },
      { name: 'Citizenship Number', type: 'Text', required: true, validation: 'Valid citizenship' },
      { name: 'Character Assessment', type: 'Textarea', required: true, validation: 'Character details' },
      { name: 'Issuing Authority', type: 'Text', required: true, validation: 'Authorized office' },
      { name: 'Issue Date', type: 'Date', required: true, validation: 'Valid date' },
      { name: 'Validity Period', type: 'Number', required: true, validation: '3-6 months' }
    ],
    fileSize: '192 KB',
    downloadCount: 67,
    tags: ['Character', 'Certificate', 'Guarantor', 'Legal']
  }
];

// Document Reports Data
export const documentReportsData = {
  overview: {
    totalDocuments: documentManagementData.length,
    verifiedDocuments: documentManagementData.filter(d => d.status === 'Verified').length,
    pendingDocuments: documentManagementData.filter(d => d.status === 'Under Review').length,
    rejectedDocuments: documentManagementData.filter(d => d.status === 'Rejected').length,
    kycCompleted: kycVerificationData.filter(k => k.status === 'Verified').length,
    kycPending: kycVerificationData.filter(k => k.status === 'Pending').length,
    templatesActive: documentTemplatesData.filter(t => t.status === 'Active').length
  },
  documentTypes: [
    { type: 'KYC Documents', count: 1, percentage: 25, verificationRate: 100 },
    { type: 'Loan Documents', count: 1, percentage: 25, verificationRate: 60 },
    { type: 'Business Documents', count: 1, percentage: 25, verificationRate: 30 },
    { type: 'Insurance Documents', count: 1, percentage: 25, verificationRate: 100 }
  ],
  verificationTrends: [
    { month: 'Oct 2023', submitted: 45, verified: 38, rejected: 5, pending: 2 },
    { month: 'Nov 2023', submitted: 52, verified: 44, rejected: 6, pending: 2 },
    { month: 'Dec 2023', submitted: 48, verified: 41, rejected: 4, pending: 3 },
    { month: 'Jan 2024', submitted: 56, verified: 48, rejected: 5, pending: 3 },
    { month: 'Feb 2024', submitted: 62, verified: 52, rejected: 7, pending: 3 },
    { month: 'Mar 2024', submitted: 58, verified: 49, rejected: 6, pending: 3 }
  ],
  complianceMetrics: {
    kycComplianceRate: 85.5,
    documentVerificationRate: 78.2,
    nrbComplianceScore: 92.3,
    averageProcessingTime: 4.2,
    errorRate: 2.8,
    customerSatisfaction: 4.3
  },
  expiringDocuments: [
    { customerId: 'CUST001245', documentType: 'KYC Documents', expiryDate: '2025-03-01', daysRemaining: 121 },
    { customerId: 'CUST001246', documentType: 'Loan Documents', expiryDate: '2024-06-08', daysRemaining: 69 },
    { customerId: 'CUST001248', documentType: 'Insurance Documents', expiryDate: '2025-01-20', daysRemaining: 81 }
  ],
  riskAnalysis: {
    lowRisk: 2,
    mediumRisk: 1,
    highRisk: 0,
    averageRiskScore: 'Low-Medium',
    complianceIssues: 1,
    fraudDetected: 0,
    suspiciousActivities: 0
  }
};

// Document Statistics
export const documentStats = {
  documents: {
    total: documentManagementData.length,
    verified: documentManagementData.filter(d => d.status === 'Verified').length,
    pending: documentManagementData.filter(d => d.status === 'Under Review').length,
    rejected: documentManagementData.filter(d => d.status === 'Rejected').length,
    active: documentManagementData.filter(d => d.status === 'Active').length
  },
  kyc: {
    total: kycVerificationData.length,
    verified: kycVerificationData.filter(k => k.status === 'Verified').length,
    pending: kycVerificationData.filter(k => k.status === 'Pending').length,
    expired: kycVerificationData.filter(k => new Date(k.expiryDate) < new Date()).length
  },
  templates: {
    total: documentTemplatesData.length,
    active: documentTemplatesData.filter(t => t.status === 'Active').length,
    totalDownloads: documentTemplatesData.reduce((sum, t) => sum + t.downloadCount, 0)
  }
};

// Utility functions
export const getDocumentById = (documentId) => {
  return documentManagementData.find(doc => doc.id === documentId);
};

export const getKYCById = (kycId) => {
  return kycVerificationData.find(kyc => kyc.id === kycId);
};

export const getTemplateById = (templateId) => {
  return documentTemplatesData.find(template => template.id === templateId);
};

export const getDocumentsByCustomer = (customerId) => {
  return documentManagementData.filter(doc => doc.customerId === customerId);
};

export const getDocumentsByStatus = (status) => {
  return documentManagementData.filter(doc => doc.status === status);
};

export const getExpiringDocuments = (days = 30) => {
  const futureDate = new Date();
  futureDate.setDate(futureDate.getDate() + days);
  
  return documentManagementData.filter(doc => 
    doc.expiryDate && new Date(doc.expiryDate) <= futureDate && new Date(doc.expiryDate) >= new Date()
  );
};

export const getKYCComplianceRate = () => {
  const verified = kycVerificationData.filter(k => k.status === 'Verified').length;
  const total = kycVerificationData.length;
  return total > 0 ? (verified / total) * 100 : 0;
};

export const getDocumentInsights = () => {
  const insights = [];
  
  // Pending KYC verifications
  const pendingKyc = kycVerificationData.filter(k => k.status === 'Pending');
  if (pendingKyc.length > 0) {
    insights.push({
      type: 'warning',
      title: 'KYC Verifications Pending',
      message: `${pendingKyc.length} KYC verifications require immediate attention`,
      action: 'Complete pending verifications',
      priority: 'High'
    });
  }
  
  // Expiring documents
  const expiring = getExpiringDocuments();
  if (expiring.length > 0) {
    insights.push({
      type: 'info',
      title: 'Documents Expiring Soon',
      message: `${expiring.length} documents will expire within 30 days`,
      action: 'Renewal required',
      priority: 'Medium'
    });
  }
  
  // Rejected documents
  const rejected = documentManagementData.filter(d => d.status === 'Rejected');
  if (rejected.length > 0) {
    insights.push({
      type: 'error',
      title: 'Rejected Documents Need Attention',
      message: `${rejected.length} documents have been rejected and need resubmission`,
      action: 'Contact customers for resubmission',
      priority: 'High'
    });
  }
  
  return insights;
};