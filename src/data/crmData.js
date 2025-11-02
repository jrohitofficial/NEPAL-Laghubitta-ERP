// CRM Data for Nepal Microfinance
import { addDays, subDays, format } from 'date-fns';

// Customer Profiles Data with Nepal features
export const customerProfilesData = [
  {
    id: 'CRM001',
    customerId: 'CUST001245',
    firstName: 'Ram Bahadur',
    lastName: 'Thapa',
    fullName: 'Ram Bahadur Thapa',
    email: 'ram.thapa@gmail.com',
    phone: '+977-9841234567',
    address: {
      street: 'Thamel Marg',
      ward: 'Ward 29',
      municipality: 'Kathmandu Metropolitan City',
      district: 'Kathmandu',
      province: 'Bagmati Province',
      postalCode: '44600'
    },
    citizenship: '15-01-65-12345',
    panNumber: 'PAN123456789',
    dateOfBirth: '1985-05-15',
    gender: 'Male',
    maritalStatus: 'Married',
    occupation: 'Business Owner',
    monthlyIncome: 85000,
    customerType: 'Premium',
    registrationDate: '2022-03-15',
    lastContact: '2024-03-10 14:30:00',
    status: 'Active',
    kycStatus: 'Completed',
    creditScore: 750,
    riskCategory: 'Low',
    preferredLanguage: 'Nepali',
    products: [
      { type: 'Savings Account', accountNumber: 'SAV001245', balance: 125000 },
      { type: 'Fixed Deposit', accountNumber: 'FD001245', balance: 500000 },
      { type: 'Micro Loan', accountNumber: 'ML001245', balance: 150000 }
    ],
    interactions: [
      { date: '2024-03-10', type: 'Phone Call', purpose: 'Loan Inquiry', duration: '15 min', officer: 'Sita Sharma' },
      { date: '2024-03-05', type: 'Branch Visit', purpose: 'Account Opening', duration: '45 min', officer: 'Hari Poudel' },
      { date: '2024-02-28', type: 'Email', purpose: 'Statement Request', duration: '5 min', officer: 'Maya Gurung' }
    ],
    notes: 'Regular customer with good payment history. Interested in home loan products.',
    tags: ['VIP Customer', 'Home Loan Prospect', 'Digital Banking User'],
    assignedOfficer: 'Sita Sharma',
    branch: 'New Baneshwor Branch'
  },
  {
    id: 'CRM002',
    customerId: 'CUST001246',
    firstName: 'Sita Devi',
    lastName: 'Sharma',
    fullName: 'Sita Devi Sharma',
    email: 'sita.sharma@yahoo.com',
    phone: '+977-9841234568',
    address: {
      street: 'Lakeside Road',
      ward: 'Ward 6',
      municipality: 'Pokhara Metropolitan City',
      district: 'Kaski',
      province: 'Gandaki Province',
      postalCode: '33700'
    },
    citizenship: '23-02-70-23456',
    panNumber: 'PAN234567890',
    dateOfBirth: '1982-08-22',
    gender: 'Female',
    maritalStatus: 'Single',
    occupation: 'Teacher',
    monthlyIncome: 45000,
    customerType: 'Standard',
    registrationDate: '2023-01-20',
    lastContact: '2024-03-08 11:15:00',
    status: 'Active',
    kycStatus: 'Pending',
    creditScore: 680,
    riskCategory: 'Medium',
    preferredLanguage: 'English',
    products: [
      { type: 'Savings Account', accountNumber: 'SAV001246', balance: 65000 },
      { type: 'Education Loan', accountNumber: 'EL001246', balance: 200000 }
    ],
    interactions: [
      { date: '2024-03-08', type: 'Branch Visit', purpose: 'KYC Update', duration: '30 min', officer: 'Binod Chaudhary' },
      { date: '2024-02-25', type: 'Phone Call', purpose: 'Loan Status', duration: '10 min', officer: 'Kamala Rai' }
    ],
    notes: 'Teacher seeking education loan for higher studies. KYC documentation pending.',
    tags: ['Education Loan', 'KYC Pending', 'Government Employee'],
    assignedOfficer: 'Binod Chaudhary',
    branch: 'Pokhara Branch'
  },
  {
    id: 'CRM003',
    customerId: 'CUST001247',
    firstName: 'Hari Prasad',
    lastName: 'Poudel',
    fullName: 'Hari Prasad Poudel',
    email: 'hari.poudel@hotmail.com',
    phone: '+977-9841234569',
    address: {
      street: 'Durbar Square Area',
      ward: 'Ward 8',
      municipality: 'Bhaktapur Municipality',
      district: 'Bhaktapur',
      province: 'Bagmati Province',
      postalCode: '44800'
    },
    citizenship: '20-03-68-34567',
    panNumber: 'PAN345678901',
    dateOfBirth: '1978-12-10',
    gender: 'Male',
    maritalStatus: 'Married',
    occupation: 'Farmer',
    monthlyIncome: 35000,
    customerType: 'Basic',
    registrationDate: '2023-06-10',
    lastContact: '2024-02-15 09:45:00',
    status: 'Inactive',
    kycStatus: 'Completed',
    creditScore: 620,
    riskCategory: 'Medium',
    preferredLanguage: 'Nepali',
    products: [
      { type: 'Savings Account', accountNumber: 'SAV001247', balance: 25000 },
      { type: 'Agriculture Loan', accountNumber: 'AL001247', balance: 100000 }
    ],
    interactions: [
      { date: '2024-02-15', type: 'Phone Call', purpose: 'Follow up', duration: '8 min', officer: 'Sita Sharma' },
      { date: '2024-01-20', type: 'Branch Visit', purpose: 'Loan Payment', duration: '20 min', officer: 'Maya Gurung' }
    ],
    notes: 'Agriculture loan customer. Last contact was 2 months ago. Needs follow-up.',
    tags: ['Agriculture Loan', 'Follow-up Required', 'Rural Customer'],
    assignedOfficer: 'Maya Gurung',
    branch: 'Bhaktapur Branch'
  },
  {
    id: 'CRM004',
    customerId: 'CUST001248',
    firstName: 'Maya',
    lastName: 'Gurung',
    fullName: 'Maya Gurung',
    email: 'maya.gurung@gmail.com',
    phone: '+977-9841234570',
    address: {
      street: 'Ratna Chowk',
      ward: 'Ward 10',
      municipality: 'Bharatpur Metropolitan City',
      district: 'Chitwan',
      province: 'Bagmati Province',
      postalCode: '44200'
    },
    citizenship: '11-04-72-45678',
    panNumber: 'PAN456789012',
    dateOfBirth: '1990-03-18',
    gender: 'Female',
    maritalStatus: 'Married',
    occupation: 'Entrepreneur',
    monthlyIncome: 125000,
    customerType: 'Premium',
    registrationDate: '2021-11-08',
    lastContact: '2024-03-10 16:20:00',
    status: 'Active',
    kycStatus: 'Completed',
    creditScore: 780,
    riskCategory: 'Low',
    preferredLanguage: 'English',
    products: [
      { type: 'Current Account', accountNumber: 'CUR001248', balance: 185000 },
      { type: 'Business Loan', accountNumber: 'BL001248', balance: 750000 },
      { type: 'Fixed Deposit', accountNumber: 'FD001248', balance: 300000 }
    ],
    interactions: [
      { date: '2024-03-10', type: 'Video Call', purpose: 'Business Consultation', duration: '25 min', officer: 'Hari Poudel' },
      { date: '2024-03-05', type: 'Email', purpose: 'Loan Renewal', duration: '10 min', officer: 'Sita Sharma' },
      { date: '2024-02-28', type: 'Branch Visit', purpose: 'Investment Planning', duration: '60 min', officer: 'Binod Chaudhary' }
    ],
    notes: 'Successful entrepreneur with multiple business ventures. High-value customer with expansion plans.',
    tags: ['VIP Customer', 'Business Loan', 'Investment Planning', 'High Net Worth'],
    assignedOfficer: 'Hari Poudel',
    branch: 'Chitwan Branch'
  },
  {
    id: 'CRM005',
    customerId: 'CUST001249',
    firstName: 'Binod',
    lastName: 'Chaudhary',
    fullName: 'Binod Chaudhary',
    email: 'binod.chaudhary@outlook.com',
    phone: '+977-9841234571',
    address: {
      street: 'Airport Road',
      ward: 'Ward 15',
      municipality: 'Biratnagar Metropolitan City',
      district: 'Morang',
      province: 'Province 1',
      postalCode: '56613'
    },
    citizenship: '12-05-75-56789',
    panNumber: 'PAN567890123',
    dateOfBirth: '1988-07-25',
    gender: 'Male',
    maritalStatus: 'Single',
    occupation: 'IT Professional',
    monthlyIncome: 95000,
    customerType: 'Standard',
    registrationDate: '2022-09-12',
    lastContact: '2024-03-09 13:45:00',
    status: 'Active',
    kycStatus: 'Completed',
    creditScore: 720,
    riskCategory: 'Low',
    preferredLanguage: 'English',
    products: [
      { type: 'Savings Account', accountNumber: 'SAV001249', balance: 145000 },
      { type: 'Personal Loan', accountNumber: 'PL001249', balance: 250000 }
    ],
    interactions: [
      { date: '2024-03-09', type: 'Digital Chat', purpose: 'Digital Banking Setup', duration: '12 min', officer: 'Kamala Rai' },
      { date: '2024-03-01', type: 'Phone Call', purpose: 'Product Inquiry', duration: '15 min', officer: 'Maya Gurung' }
    ],
    notes: 'Tech-savvy customer interested in digital banking services. Potential for premium upgrade.',
    tags: ['Digital Banking', 'Tech Professional', 'Premium Prospect'],
    assignedOfficer: 'Kamala Rai',
    branch: 'Biratnagar Branch'
  }
];

// Lead Management Data
export const leadManagementData = [
  {
    id: 'LEAD001',
    leadId: 'LD2024001',
    firstName: 'Priya',
    lastName: 'Shrestha',
    fullName: 'Priya Shrestha',
    email: 'priya.shrestha@email.com',
    phone: '+977-9841234572',
    source: 'Website Inquiry',
    leadType: 'Home Loan',
    status: 'Hot Lead',
    priority: 'High',
    score: 85,
    assignedTo: 'Sita Sharma',
    createdDate: '2024-03-08',
    lastFollowUp: '2024-03-10 10:30:00',
    nextFollowUp: '2024-03-12 14:00:00',
    estimatedValue: 2500000,
    probability: 75,
    stage: 'Proposal',
    address: {
      district: 'Kathmandu',
      municipality: 'Kathmandu Metropolitan City'
    },
    occupation: 'Doctor',
    monthlyIncome: 150000,
    requirements: 'Home loan for property purchase in Kathmandu',
    activities: [
      { date: '2024-03-10', activity: 'Follow-up call', notes: 'Interested in 20-year tenure loan', officer: 'Sita Sharma' },
      { date: '2024-03-08', activity: 'Initial inquiry', notes: 'Website form submission for home loan', officer: 'System' }
    ],
    documents: ['Salary Certificate', 'Property Valuation'],
    tags: ['Home Loan', 'High Income', 'Kathmandu'],
    conversionProbability: 'High'
  },
  {
    id: 'LEAD002',
    leadId: 'LD2024002',
    firstName: 'Rajesh',
    lastName: 'Maharjan',
    fullName: 'Rajesh Maharjan',
    email: 'rajesh.maharjan@gmail.com',
    phone: '+977-9841234573',
    source: 'Referral',
    leadType: 'Business Loan',
    status: 'Warm Lead',
    priority: 'Medium',
    score: 68,
    assignedTo: 'Hari Poudel',
    createdDate: '2024-03-05',
    lastFollowUp: '2024-03-09 15:20:00',
    nextFollowUp: '2024-03-13 11:00:00',
    estimatedValue: 1200000,
    probability: 60,
    stage: 'Needs Analysis',
    address: {
      district: 'Lalitpur',
      municipality: 'Lalitpur Metropolitan City'
    },
    occupation: 'Restaurant Owner',
    monthlyIncome: 80000,
    requirements: 'Business expansion loan for restaurant chain',
    activities: [
      { date: '2024-03-09', activity: 'Business site visit', notes: 'Visited restaurant, good location and footfall', officer: 'Hari Poudel' },
      { date: '2024-03-06', activity: 'Phone consultation', notes: 'Discussed loan requirements and eligibility', officer: 'Hari Poudel' },
      { date: '2024-03-05', activity: 'Referral received', notes: 'Referred by existing customer Ram Thapa', officer: 'System' }
    ],
    documents: ['Business License', 'Tax Returns', 'Financial Statements'],
    tags: ['Business Loan', 'Restaurant', 'Referral'],
    conversionProbability: 'Medium'
  },
  {
    id: 'LEAD003',
    leadId: 'LD2024003',
    firstName: 'Sunita',
    lastName: 'Karki',
    fullName: 'Sunita Karki',
    email: 'sunita.karki@yahoo.com',
    phone: '+977-9841234574',
    source: 'Branch Walk-in',
    leadType: 'Personal Loan',
    status: 'Cold Lead',
    priority: 'Low',
    score: 42,
    assignedTo: 'Maya Gurung',
    createdDate: '2024-03-01',
    lastFollowUp: '2024-03-03 09:15:00',
    nextFollowUp: '2024-03-15 10:00:00',
    estimatedValue: 300000,
    probability: 30,
    stage: 'Initial Contact',
    address: {
      district: 'Bhaktapur',
      municipality: 'Madhyapur Thimi Municipality'
    },
    occupation: 'Housewife',
    monthlyIncome: 25000,
    requirements: 'Personal loan for household expenses',
    activities: [
      { date: '2024-03-03', activity: 'Follow-up call', notes: 'No response, will try again later', officer: 'Maya Gurung' },
      { date: '2024-03-01', activity: 'Branch visit', notes: 'Inquired about personal loan, took application form', officer: 'Maya Gurung' }
    ],
    documents: ['Citizenship Copy'],
    tags: ['Personal Loan', 'Walk-in', 'Low Income'],
    conversionProbability: 'Low'
  },
  {
    id: 'LEAD004',
    leadId: 'LD2024004',
    firstName: 'Deepak',
    lastName: 'Tamang',
    fullName: 'Deepak Tamang',
    email: 'deepak.tamang@outlook.com',
    phone: '+977-9841234575',
    source: 'Digital Marketing',
    leadType: 'Education Loan',
    status: 'Hot Lead',
    priority: 'High',
    score: 78,
    assignedTo: 'Binod Chaudhary',
    createdDate: '2024-03-07',
    lastFollowUp: '2024-03-10 16:45:00',
    nextFollowUp: '2024-03-11 14:30:00',
    estimatedValue: 800000,
    probability: 70,
    stage: 'Documentation',
    address: {
      district: 'Pokhara',
      municipality: 'Pokhara Metropolitan City'
    },
    occupation: 'Student',
    monthlyIncome: 0,
    requirements: 'Education loan for engineering studies abroad',
    activities: [
      { date: '2024-03-10', activity: 'Document review', notes: 'All documents submitted, processing for approval', officer: 'Binod Chaudhary' },
      { date: '2024-03-08', activity: 'Video consultation', notes: 'Explained loan terms and conditions', officer: 'Binod Chaudhary' },
      { date: '2024-03-07', activity: 'Online inquiry', notes: 'Submitted inquiry through Facebook ad campaign', officer: 'System' }
    ],
    documents: ['Admission Letter', 'Academic Transcripts', 'Guarantor Documents', 'Passport Copy'],
    tags: ['Education Loan', 'Foreign Studies', 'Student', 'Digital Lead'],
    conversionProbability: 'High'
  }
];

// Campaign Management Data
export const campaignManagementData = [
  {
    id: 'CAM001',
    campaignId: 'CAMP2024001',
    name: 'Dashain Festival Home Loan Campaign',
    type: 'Seasonal',
    channel: 'Multi-channel',
    status: 'Active',
    startDate: '2024-09-15',
    endDate: '2024-10-31',
    budget: 500000,
    spent: 285000,
    targetAudience: 'Home Buyers',
    objective: 'Lead Generation',
    description: 'Special home loan offers during Dashain festival with reduced interest rates',
    offers: [
      'Interest rate starting from 8.5% per annum',
      'Processing fee waiver',
      'Free property valuation',
      'Quick approval within 7 days'
    ],
    channels: ['Radio', 'Facebook', 'Google Ads', 'Branch Display', 'SMS'],
    metrics: {
      impressions: 125000,
      clicks: 3250,
      leads: 89,
      conversions: 12,
      ctr: 2.6,
      conversionRate: 13.48,
      costPerLead: 3202,
      roi: 340
    },
    demographics: {
      ageGroup: '25-45 years',
      location: ['Kathmandu Valley', 'Pokhara', 'Chitwan'],
      income: '50,000 - 200,000 NPR'
    },
    assignedTeam: ['Sita Sharma', 'Hari Poudel', 'Maya Gurung'],
    createdBy: 'Marketing Manager',
    createdDate: '2024-08-20'
  },
  {
    id: 'CAM002',
    campaignId: 'CAMP2024002',
    name: 'Digital Banking Awareness Campaign',
    type: 'Product Launch',
    channel: 'Digital',
    status: 'Completed',
    startDate: '2024-02-01',
    endDate: '2024-02-29',
    budget: 200000,
    spent: 198500,
    targetAudience: 'Tech-savvy Customers',
    objective: 'Product Awareness',
    description: 'Promoting new mobile banking app features and digital services',
    offers: [
      'Free mobile banking registration',
      'Cashback on digital transactions',
      'Free debit card for new users',
      '24/7 customer support'
    ],
    channels: ['Facebook', 'Instagram', 'Google Ads', 'YouTube', 'Website Banner'],
    metrics: {
      impressions: 89500,
      clicks: 4200,
      leads: 156,
      conversions: 67,
      ctr: 4.69,
      conversionRate: 42.95,
      costPerLead: 1272,
      roi: 285
    },
    demographics: {
      ageGroup: '18-40 years',
      location: ['Urban Areas', 'Kathmandu', 'Pokhara', 'Biratnagar'],
      income: '30,000+ NPR'
    },
    assignedTeam: ['Binod Chaudhary', 'Kamala Rai'],
    createdBy: 'Digital Marketing Head',
    createdDate: '2024-01-15'
  },
  {
    id: 'CAM003',
    campaignId: 'CAMP2024003',
    name: 'Women Entrepreneur Loan Scheme',
    type: 'Targeted',
    channel: 'Community',
    status: 'Active',
    startDate: '2024-03-01',
    endDate: '2024-05-31',
    budget: 300000,
    spent: 125000,
    targetAudience: 'Women Entrepreneurs',
    objective: 'Social Impact',
    description: 'Special loan scheme for women starting or expanding their businesses',
    offers: [
      'Collateral-free loans up to NPR 500,000',
      'Interest rate concession of 2%',
      'Free business training workshops',
      'Flexible repayment options'
    ],
    channels: ['Community Events', 'Women Groups', 'Radio', 'Local Newspapers', 'Branch Network'],
    metrics: {
      impressions: 45000,
      clicks: 890,
      leads: 45,
      conversions: 18,
      ctr: 1.98,
      conversionRate: 40.0,
      costPerLead: 2777,
      roi: 450
    },
    demographics: {
      ageGroup: '25-55 years',
      location: ['Rural Areas', 'Semi-urban Areas'],
      income: '20,000 - 80,000 NPR'
    },
    assignedTeam: ['Maya Gurung', 'Sita Sharma', 'Community Officers'],
    createdBy: 'CSR Manager',
    createdDate: '2024-02-10'
  },
  {
    id: 'CAM004',
    campaignId: 'CAMP2024004',
    name: 'Youth Savings Account Drive',
    type: 'Acquisition',
    channel: 'Educational Institutions',
    status: 'Planning',
    startDate: '2024-04-01',
    endDate: '2024-06-30',
    budget: 250000,
    spent: 0,
    targetAudience: 'Students & Young Professionals',
    objective: 'Customer Acquisition',
    description: 'Targeting students and young professionals for savings account opening',
    offers: [
      'Zero minimum balance for first year',
      'Free debit card',
      'Educational scholarships',
      'Financial literacy workshops'
    ],
    channels: ['Colleges', 'Universities', 'Social Media', 'Campus Events', 'Student Organizations'],
    metrics: {
      impressions: 0,
      clicks: 0,
      leads: 0,
      conversions: 0,
      ctr: 0,
      conversionRate: 0,
      costPerLead: 0,
      roi: 0
    },
    demographics: {
      ageGroup: '16-25 years',
      location: ['Educational Hubs', 'Kathmandu', 'Pokhara', 'Chitwan'],
      income: '0 - 50,000 NPR'
    },
    assignedTeam: ['Kamala Rai', 'Binod Chaudhary'],
    createdBy: 'Youth Banking Head',
    createdDate: '2024-03-01'
  }
];

// Customer Analytics Data
export const customerAnalyticsData = {
  overview: {
    totalCustomers: customerProfilesData.length,
    activeCustomers: customerProfilesData.filter(c => c.status === 'Active').length,
    newCustomersThisMonth: 15,
    customerGrowthRate: 12.5,
    averageCustomerValue: 285000,
    customerRetentionRate: 94.2
  },
  segmentation: [
    { segment: 'Premium Customers', count: 2, percentage: 40, avgValue: 425000, color: '#10B981' },
    { segment: 'Standard Customers', count: 2, percentage: 40, avgValue: 187500, color: '#3B82F6' },
    { segment: 'Basic Customers', count: 1, percentage: 20, avgValue: 62500, color: '#F59E0B' }
  ],
  demographics: {
    ageGroups: [
      { group: '18-25', count: 1, percentage: 20 },
      { group: '26-35', count: 2, percentage: 40 },
      { group: '36-45', count: 1, percentage: 20 },
      { group: '46-60', count: 1, percentage: 20 }
    ],
    gender: [
      { gender: 'Male', count: 3, percentage: 60 },
      { gender: 'Female', count: 2, percentage: 40 }
    ],
    geography: [
      { province: 'Bagmati Province', customers: 3, percentage: 60 },
      { province: 'Gandaki Province', customers: 1, percentage: 20 },
      { province: 'Province 1', customers: 1, percentage: 20 }
    ]
  },
  products: [
    { product: 'Savings Account', customers: 4, percentage: 80, totalBalance: 360000 },
    { product: 'Fixed Deposit', customers: 2, percentage: 40, totalBalance: 800000 },
    { product: 'Loans', customers: 4, percentage: 80, totalBalance: 1250000 },
    { product: 'Current Account', customers: 1, percentage: 20, totalBalance: 185000 }
  ],
  satisfaction: {
    overall: 4.3,
    categories: [
      { category: 'Service Quality', score: 4.5 },
      { category: 'Product Variety', score: 4.2 },
      { category: 'Digital Experience', score: 4.1 },
      { category: 'Branch Experience', score: 4.4 },
      { category: 'Loan Process', score: 4.0 }
    ]
  },
  churnAnalysis: {
    riskCategories: [
      { category: 'High Risk', customers: 1, percentage: 20, factors: ['Long inactivity', 'Low engagement'] },
      { category: 'Medium Risk', customers: 2, percentage: 40, factors: ['Irregular transactions', 'Support complaints'] },
      { category: 'Low Risk', customers: 2, percentage: 40, factors: ['Regular activity', 'Multiple products'] }
    ],
    retentionActions: [
      'Personalized offers for high-risk customers',
      'Proactive customer support outreach',
      'Product cross-selling opportunities',
      'Loyalty program enrollment'
    ]
  },
  trends: [
    { month: 'Sep 2023', newCustomers: 12, churnedCustomers: 2, netGrowth: 10 },
    { month: 'Oct 2023', newCustomers: 15, churnedCustomers: 3, netGrowth: 12 },
    { month: 'Nov 2023', newCustomers: 18, churnedCustomers: 1, netGrowth: 17 },
    { month: 'Dec 2023', newCustomers: 22, churnedCustomers: 4, netGrowth: 18 },
    { month: 'Jan 2024', newCustomers: 19, churnedCustomers: 2, netGrowth: 17 },
    { month: 'Feb 2024', newCustomers: 16, churnedCustomers: 3, netGrowth: 13 },
    { month: 'Mar 2024', newCustomers: 21, churnedCustomers: 1, netGrowth: 20 }
  ]
};

// CRM Statistics
export const crmStats = {
  customers: {
    total: customerProfilesData.length,
    active: customerProfilesData.filter(c => c.status === 'Active').length,
    inactive: customerProfilesData.filter(c => c.status === 'Inactive').length,
    premium: customerProfilesData.filter(c => c.customerType === 'Premium').length,
    kycPending: customerProfilesData.filter(c => c.kycStatus === 'Pending').length
  },
  leads: {
    total: leadManagementData.length,
    hot: leadManagementData.filter(l => l.status === 'Hot Lead').length,
    warm: leadManagementData.filter(l => l.status === 'Warm Lead').length,
    cold: leadManagementData.filter(l => l.status === 'Cold Lead').length,
    conversionRate: 18.5
  },
  campaigns: {
    total: campaignManagementData.length,
    active: campaignManagementData.filter(c => c.status === 'Active').length,
    completed: campaignManagementData.filter(c => c.status === 'Completed').length,
    planning: campaignManagementData.filter(c => c.status === 'Planning').length,
    totalBudget: campaignManagementData.reduce((sum, c) => sum + c.budget, 0),
    totalSpent: campaignManagementData.reduce((sum, c) => sum + c.spent, 0)
  }
};

// Utility functions
export const getCustomerById = (customerId) => {
  return customerProfilesData.find(customer => customer.id === customerId);
};

export const getLeadById = (leadId) => {
  return leadManagementData.find(lead => lead.id === leadId);
};

export const getCampaignById = (campaignId) => {
  return campaignManagementData.find(campaign => campaign.id === campaignId);
};

export const getCustomersByOfficer = (officerName) => {
  return customerProfilesData.filter(customer => customer.assignedOfficer === officerName);
};

export const getLeadsByStatus = (status) => {
  return leadManagementData.filter(lead => lead.status === status);
};

export const getCampaignPerformance = () => {
  const activeCampaigns = campaignManagementData.filter(c => c.status === 'Active');
  const totalBudget = activeCampaigns.reduce((sum, c) => sum + c.budget, 0);
  const totalSpent = activeCampaigns.reduce((sum, c) => sum + c.spent, 0);
  const totalLeads = activeCampaigns.reduce((sum, c) => sum + c.metrics.leads, 0);
  const totalConversions = activeCampaigns.reduce((sum, c) => sum + c.metrics.conversions, 0);
  
  return {
    totalBudget,
    totalSpent,
    budgetUtilization: (totalSpent / totalBudget) * 100,
    totalLeads,
    totalConversions,
    conversionRate: totalLeads > 0 ? (totalConversions / totalLeads) * 100 : 0,
    avgCostPerLead: totalLeads > 0 ? totalSpent / totalLeads : 0
  };
};

export const getCustomerInsights = () => {
  const insights = [];
  
  // High-value customers without recent contact
  const highValueNoContact = customerProfilesData.filter(c => 
    c.customerType === 'Premium' && 
    new Date(c.lastContact) < new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
  );
  
  if (highValueNoContact.length > 0) {
    insights.push({
      type: 'warning',
      title: 'High-Value Customers Need Attention',
      message: `${highValueNoContact.length} premium customers haven't been contacted in 30+ days`,
      action: 'Schedule follow-up calls',
      priority: 'High'
    });
  }
  
  // KYC pending customers
  const kycPending = customerProfilesData.filter(c => c.kycStatus === 'Pending');
  if (kycPending.length > 0) {
    insights.push({
      type: 'info',
      title: 'KYC Completion Required',
      message: `${kycPending.length} customers have pending KYC verification`,
      action: 'Complete KYC process',
      priority: 'Medium'
    });
  }
  
  // Hot leads requiring follow-up
  const hotLeads = leadManagementData.filter(l => 
    l.status === 'Hot Lead' && 
    new Date(l.nextFollowUp) <= new Date()
  );
  
  if (hotLeads.length > 0) {
    insights.push({
      type: 'success',
      title: 'Hot Leads Ready for Follow-up',
      message: `${hotLeads.length} hot leads are due for immediate follow-up`,
      action: 'Contact immediately',
      priority: 'High'
    });
  }
  
  return insights;
};