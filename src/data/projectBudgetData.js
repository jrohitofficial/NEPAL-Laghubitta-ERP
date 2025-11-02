// Project & Budget Management Data
export const projectsData = [
  {
    id: 'PRJ001',
    name: 'Rural Financial Inclusion Initiative',
    type: 'Development Project',
    status: 'Active',
    priority: 'High',
    startDate: '2024-01-15',
    endDate: '2024-12-31',
    budget: {
      allocated: 5000000,
      spent: 2800000,
      remaining: 2200000,
      utilizationPercent: 56
    },
    progress: 65,
    manager: 'Rajesh Shrestha',
    department: 'Business Development',
    location: 'Sindhupalchok District',
    description: 'Expanding microfinance services to remote rural areas with focus on women empowerment and agricultural lending',
    milestones: [
      { name: 'Branch Setup', status: 'Completed', date: '2024-03-15', budget: 800000 },
      { name: 'Staff Recruitment', status: 'Completed', date: '2024-04-30', budget: 600000 },
      { name: 'Community Outreach', status: 'In Progress', date: '2024-08-31', budget: 1200000 },
      { name: 'Loan Disbursement', status: 'Planned', date: '2024-11-30', budget: 2400000 }
    ],
    beneficiaries: 2500,
    targetBeneficiaries: 4000
  },
  {
    id: 'PRJ002',
    name: 'Digital Banking Platform',
    type: 'Technology Project',
    status: 'Active',
    priority: 'High',
    startDate: '2024-03-01',
    endDate: '2024-10-31',
    budget: {
      allocated: 3500000,
      spent: 1950000,
      remaining: 1550000,
      utilizationPercent: 55.7
    },
    progress: 70,
    manager: 'Anita Gurung',
    department: 'IT & Digital Services',
    location: 'Kathmandu Office',
    description: 'Implementation of mobile banking and digital payment solutions for enhanced customer service',
    milestones: [
      { name: 'System Design', status: 'Completed', date: '2024-04-15', budget: 500000 },
      { name: 'Development Phase 1', status: 'Completed', date: '2024-06-30', budget: 1200000 },
      { name: 'Testing & QA', status: 'In Progress', date: '2024-08-31', budget: 800000 },
      { name: 'Deployment', status: 'Planned', date: '2024-10-31', budget: 1000000 }
    ],
    beneficiaries: 0,
    targetBeneficiaries: 15000
  },
  {
    id: 'PRJ003',
    name: 'Staff Training & Capacity Building',
    type: 'HR Development',
    status: 'Planning',
    priority: 'Medium',
    startDate: '2024-05-01',
    endDate: '2024-12-31',
    budget: {
      allocated: 1200000,
      spent: 180000,
      remaining: 1020000,
      utilizationPercent: 15
    },
    progress: 25,
    manager: 'Bikash Thapa',
    department: 'Human Resources',
    location: 'All Branches',
    description: 'Comprehensive training program for staff development in microfinance best practices and digital literacy',
    milestones: [
      { name: 'Training Curriculum Design', status: 'Completed', date: '2024-06-15', budget: 150000 },
      { name: 'Trainer Recruitment', status: 'In Progress', date: '2024-07-31', budget: 200000 },
      { name: 'Training Delivery', status: 'Planned', date: '2024-11-30', budget: 600000 },
      { name: 'Assessment & Certification', status: 'Planned', date: '2024-12-31', budget: 250000 }
    ],
    beneficiaries: 25,
    targetBeneficiaries: 150
  }
];

export const budgetCategoriesData = [
  {
    id: 1,
    category: 'Personnel Costs',
    subCategories: ['Salaries', 'Benefits', 'Training', 'Overtime'],
    budgetAllocated: 12000000,
    budgetSpent: 8400000,
    utilizationPercent: 70,
    variance: -600000,
    lastUpdated: '2024-10-30'
  },
  {
    id: 2,
    category: 'Infrastructure',
    subCategories: ['Office Rent', 'Utilities', 'Maintenance', 'Equipment'],
    budgetAllocated: 4500000,
    budgetSpent: 3200000,
    utilizationPercent: 71.1,
    variance: -300000,
    lastUpdated: '2024-10-30'
  },
  {
    id: 3,
    category: 'Technology',
    subCategories: ['Software Licenses', 'Hardware', 'Cloud Services', 'Support'],
    budgetAllocated: 2800000,
    budgetSpent: 1950000,
    utilizationPercent: 69.6,
    variance: -150000,
    lastUpdated: '2024-10-30'
  },
  {
    id: 4,
    category: 'Marketing & Outreach',
    subCategories: ['Advertising', 'Community Programs', 'Events', 'Materials'],
    budgetAllocated: 1500000,
    budgetSpent: 890000,
    utilizationPercent: 59.3,
    variance: 110000,
    lastUpdated: '2024-10-30'
  },
  {
    id: 5,
    category: 'Administrative',
    subCategories: ['Office Supplies', 'Communication', 'Travel', 'Legal'],
    budgetAllocated: 800000,
    budgetSpent: 520000,
    utilizationPercent: 65,
    variance: 30000,
    lastUpdated: '2024-10-30'
  }
];

export const resourceAllocationData = [
  {
    id: 'RES001',
    resourceType: 'Human Resources',
    resourceName: 'Senior Credit Officers',
    totalAvailable: 25,
    allocated: 20,
    utilization: 80,
    projects: [
      { projectId: 'PRJ001', allocated: 8, percentage: 40 },
      { projectId: 'PRJ002', allocated: 3, percentage: 15 },
      { projectId: 'PRJ003', allocated: 2, percentage: 10 }
    ],
    costPerUnit: 45000,
    monthlyBudget: 1125000
  },
  {
    id: 'RES002',
    resourceType: 'Technology',
    resourceName: 'Development Team',
    totalAvailable: 12,
    allocated: 10,
    utilization: 83.3,
    projects: [
      { projectId: 'PRJ002', allocated: 8, percentage: 80 },
      { projectId: 'PRJ001', allocated: 2, percentage: 20 }
    ],
    costPerUnit: 65000,
    monthlyBudget: 780000
  },
  {
    id: 'RES003',
    resourceType: 'Equipment',
    resourceName: 'Vehicles',
    totalAvailable: 15,
    allocated: 12,
    utilization: 80,
    projects: [
      { projectId: 'PRJ001', allocated: 8, percentage: 66.7 },
      { projectId: 'PRJ003', allocated: 4, percentage: 33.3 }
    ],
    costPerUnit: 25000,
    monthlyBudget: 375000
  }
];

export const budgetVarianceData = [
  {
    month: 'Jan 2024',
    planned: 2200000,
    actual: 2150000,
    variance: -50000,
    variancePercent: -2.3
  },
  {
    month: 'Feb 2024',
    planned: 2300000,
    actual: 2420000,
    variance: 120000,
    variancePercent: 5.2
  },
  {
    month: 'Mar 2024',
    planned: 2400000,
    actual: 2380000,
    variance: -20000,
    variancePercent: -0.8
  },
  {
    month: 'Apr 2024',
    planned: 2350000,
    actual: 2290000,
    variance: -60000,
    variancePercent: -2.6
  },
  {
    month: 'May 2024',
    planned: 2450000,
    actual: 2510000,
    variance: 60000,
    variancePercent: 2.4
  },
  {
    month: 'Jun 2024',
    planned: 2500000,
    actual: 2480000,
    variance: -20000,
    variancePercent: -0.8
  }
];

// Utility functions
export const getProjectsByStatus = (status) => {
  return projectsData.filter(project => project.status === status);
};

export const getTotalBudgetUtilization = () => {
  const totalAllocated = budgetCategoriesData.reduce((sum, cat) => sum + cat.budgetAllocated, 0);
  const totalSpent = budgetCategoriesData.reduce((sum, cat) => sum + cat.budgetSpent, 0);
  return {
    allocated: totalAllocated,
    spent: totalSpent,
    utilization: (totalSpent / totalAllocated) * 100,
    remaining: totalAllocated - totalSpent
  };
};

export const getResourceUtilizationSummary = () => {
  return resourceAllocationData.map(resource => ({
    name: resource.resourceName,
    utilization: resource.utilization,
    monthlyBudget: resource.monthlyBudget,
    efficiency: resource.utilization > 80 ? 'High' : resource.utilization > 60 ? 'Medium' : 'Low'
  }));
};

export const getProjectROI = (projectId) => {
  const project = projectsData.find(p => p.id === projectId);
  if (!project) return null;
  
  const investmentPerBeneficiary = project.budget.allocated / project.targetBeneficiaries;
  const currentROI = (project.beneficiaries / project.targetBeneficiaries) * 100;
  
  return {
    investmentPerBeneficiary,
    currentROI,
    projectedBeneficiaries: project.targetBeneficiaries,
    actualBeneficiaries: project.beneficiaries
  };
};