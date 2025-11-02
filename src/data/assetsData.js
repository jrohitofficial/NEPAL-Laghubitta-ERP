// Fixed Assets Data Layer
import { v4 as uuidv4 } from 'uuid';

// Static data for Fixed Assets Management
export const assetCategories = [
  { id: 'LAND', name: 'Land & Building', depreciationRate: 5, method: 'Straight Line' },
  { id: 'FURNITURE', name: 'Furniture & Fixtures', depreciationRate: 10, method: 'Straight Line' },
  { id: 'VEHICLE', name: 'Motor Vehicles', depreciationRate: 20, method: 'Straight Line' },
  { id: 'COMPUTER', name: 'Computer & IT Equipment', depreciationRate: 25, method: 'Straight Line' },
  { id: 'OFFICE', name: 'Office Equipment', depreciationRate: 15, method: 'Straight Line' },
  { id: 'MACHINERY', name: 'Machinery & Equipment', depreciationRate: 15, method: 'Straight Line' },
  { id: 'GENERATOR', name: 'Generator & UPS', depreciationRate: 20, method: 'Straight Line' }
];

export const depreciationMethods = [
  { id: 'straight_line', name: 'Straight Line Method' },
  { id: 'declining_balance', name: 'Declining Balance Method' },
  { id: 'sum_of_years', name: 'Sum of Years Digits Method' },
  { id: 'units_of_production', name: 'Units of Production Method' }
];

export const assetLocations = [
  'Head Office - Kathmandu',
  'Branch Office - Pokhara',
  'Branch Office - Chitwan',
  'Branch Office - Butwal',
  'Branch Office - Dharan',
  'Branch Office - Nepalgunj',
  'Regional Office - Biratnagar'
];

export const assetConditions = [
  { id: 'excellent', name: 'Excellent', color: 'success' },
  { id: 'good', name: 'Good', color: 'primary' },
  { id: 'fair', name: 'Fair', color: 'warning' },
  { id: 'poor', name: 'Poor', color: 'danger' },
  { id: 'under_repair', name: 'Under Repair', color: 'info' }
];

// Sample Fixed Assets
let fixedAssets = [
  {
    id: 'FA001',
    assetCode: 'LAND001',
    assetName: 'Head Office Building',
    category: 'LAND',
    purchaseDate: '2020-01-15',
    purchasePrice: 15000000,
    currentValue: 14250000,
    accumulatedDepreciation: 750000,
    location: 'Head Office - Kathmandu',
    condition: 'excellent',
    status: 'Active',
    supplier: 'Nepal Property Dealers Pvt. Ltd.',
    warrantyExpiry: '2025-01-15',
    lastMaintenanceDate: '2024-10-01',
    nextMaintenanceDate: '2025-01-01',
    assignedTo: 'Admin Department',
    depreciationMethod: 'straight_line',
    depreciationRate: 5,
    usefulLife: 20,
    salvageValue: 5000000,
    insuranceDetails: {
      policyNumber: 'INS-LAND-001',
      provider: 'Nepal Insurance Company',
      coverage: 20000000,
      expiryDate: '2025-12-31'
    }
  },
  {
    id: 'FA002',
    assetCode: 'VEH001',
    assetName: 'Toyota Hiace - Management Vehicle',
    category: 'VEHICLE',
    purchaseDate: '2022-03-20',
    purchasePrice: 3500000,
    currentValue: 2450000,
    accumulatedDepreciation: 1050000,
    location: 'Head Office - Kathmandu',
    condition: 'good',
    status: 'Active',
    supplier: 'United Traders Syndicate',
    warrantyExpiry: '2025-03-20',
    lastMaintenanceDate: '2024-09-15',
    nextMaintenanceDate: '2024-12-15',
    assignedTo: 'Management Team',
    depreciationMethod: 'straight_line',
    depreciationRate: 20,
    usefulLife: 5,
    salvageValue: 500000,
    insuranceDetails: {
      policyNumber: 'INS-VEH-001',
      provider: 'Shikhar Insurance',
      coverage: 4000000,
      expiryDate: '2025-03-19'
    }
  },
  {
    id: 'FA003',
    assetCode: 'COMP001',
    assetName: 'Dell OptiPlex Desktop Computers (10 Units)',
    category: 'COMPUTER',
    purchaseDate: '2023-06-10',
    purchasePrice: 1200000,
    currentValue: 600000,
    accumulatedDepreciation: 600000,
    location: 'Head Office - Kathmandu',
    condition: 'good',
    status: 'Active',
    supplier: 'Oliz Technology Pvt. Ltd.',
    warrantyExpiry: '2026-06-10',
    lastMaintenanceDate: '2024-08-20',
    nextMaintenanceDate: '2024-11-20',
    assignedTo: 'IT Department',
    depreciationMethod: 'straight_line',
    depreciationRate: 25,
    usefulLife: 4,
    salvageValue: 100000,
    insuranceDetails: {
      policyNumber: 'INS-IT-001',
      provider: 'Premier Insurance',
      coverage: 1500000,
      expiryDate: '2025-06-09'
    }
  },
  {
    id: 'FA004',
    assetCode: 'FURN001',
    assetName: 'Executive Office Furniture Set',
    category: 'FURNITURE',
    purchaseDate: '2021-11-25',
    purchasePrice: 750000,
    currentValue: 525000,
    accumulatedDepreciation: 225000,
    location: 'Head Office - Kathmandu',
    condition: 'excellent',
    status: 'Active',
    supplier: 'Kathmandu Furniture House',
    warrantyExpiry: '2024-11-25',
    lastMaintenanceDate: '2024-06-15',
    nextMaintenanceDate: '2025-06-15',
    assignedTo: 'Executive Office',
    depreciationMethod: 'straight_line',
    depreciationRate: 10,
    usefulLife: 10,
    salvageValue: 75000,
    insuranceDetails: null
  },
  {
    id: 'FA005',
    assetCode: 'GEN001',
    assetName: '50 KVA Diesel Generator',
    category: 'GENERATOR',
    purchaseDate: '2023-02-14',
    purchasePrice: 800000,
    currentValue: 520000,
    accumulatedDepreciation: 280000,
    location: 'Head Office - Kathmandu',
    condition: 'good',
    status: 'Active',
    supplier: 'Power Solutions Nepal',
    warrantyExpiry: '2025-02-14',
    lastMaintenanceDate: '2024-10-10',
    nextMaintenanceDate: '2025-01-10',
    assignedTo: 'Maintenance Department',
    depreciationMethod: 'straight_line',
    depreciationRate: 20,
    usefulLife: 5,
    salvageValue: 100000,
    insuranceDetails: {
      policyNumber: 'INS-GEN-001',
      provider: 'National Insurance Company',
      coverage: 1000000,
      expiryDate: '2025-02-13'
    }
  }
];

// Depreciation Schedule Data
let depreciationSchedules = [
  {
    id: 'DS001',
    assetId: 'FA001',
    assetCode: 'LAND001',
    assetName: 'Head Office Building',
    fiscalYear: '2080/081',
    openingValue: 15000000,
    depreciationRate: 5,
    annualDepreciation: 750000,
    accumulatedDepreciation: 750000,
    closingValue: 14250000,
    method: 'straight_line',
    calculationDate: '2024-07-15'
  },
  {
    id: 'DS002',
    assetId: 'FA002',
    assetCode: 'VEH001',
    assetName: 'Toyota Hiace - Management Vehicle',
    fiscalYear: '2080/081',
    openingValue: 2800000,
    depreciationRate: 20,
    annualDepreciation: 560000,
    accumulatedDepreciation: 1050000,
    closingValue: 2450000,
    method: 'straight_line',
    calculationDate: '2024-07-15'
  },
  {
    id: 'DS003',
    assetId: 'FA003',
    assetCode: 'COMP001',
    assetName: 'Dell OptiPlex Desktop Computers',
    fiscalYear: '2080/081',
    openingValue: 900000,
    depreciationRate: 25,
    annualDepreciation: 225000,
    accumulatedDepreciation: 600000,
    closingValue: 600000,
    method: 'straight_line',
    calculationDate: '2024-07-15'
  }
];

// Asset Allocations/Transfers
let assetAllocations = [
  {
    id: 'AL001',
    assetId: 'FA003',
    assetCode: 'COMP001',
    fromLocation: 'Head Office - Kathmandu',
    toLocation: 'Branch Office - Pokhara',
    fromDepartment: 'IT Department',
    toDepartment: 'Branch Operations',
    transferDate: '2024-08-15',
    reason: 'Branch expansion requirements',
    authorizedBy: 'Raj Kumar Shrestha',
    transferredBy: 'IT Support Team',
    receivedBy: 'Branch Manager - Pokhara',
    status: 'Completed',
    conditions: 'Good working condition',
    remarks: 'Successfully transferred and operational'
  },
  {
    id: 'AL002',
    assetId: 'FA004',
    assetCode: 'FURN001',
    fromLocation: 'Head Office - Kathmandu',
    toLocation: 'Branch Office - Chitwan',
    fromDepartment: 'Executive Office',
    toDepartment: 'Branch Manager Office',
    transferDate: '2024-09-20',
    reason: 'Office setup for new branch manager',
    authorizedBy: 'General Manager',
    transferredBy: 'Admin Department',
    receivedBy: 'Branch Manager - Chitwan',
    status: 'In Transit',
    conditions: 'Excellent condition',
    remarks: 'Furniture packed and in transit'
  }
];

// Maintenance Records
let maintenanceRecords = [
  {
    id: 'MR001',
    assetId: 'FA002',
    assetCode: 'VEH001',
    assetName: 'Toyota Hiace - Management Vehicle',
    maintenanceType: 'Preventive',
    maintenanceDate: '2024-09-15',
    nextDueDate: '2024-12-15',
    description: 'Regular service and oil change',
    serviceProvider: 'Kathmandu Motors Service Center',
    cost: 15000,
    warranty: '3 months',
    performedBy: 'Certified Technician',
    status: 'Completed',
    downtime: '4 hours',
    partsReplaced: ['Engine Oil', 'Oil Filter', 'Air Filter'],
    remarks: 'All systems functioning properly'
  },
  {
    id: 'MR002',
    assetId: 'FA005',
    assetCode: 'GEN001',
    assetName: '50 KVA Diesel Generator',
    maintenanceType: 'Preventive',
    maintenanceDate: '2024-10-10',
    nextDueDate: '2025-01-10',
    description: 'Quarterly maintenance and load testing',
    serviceProvider: 'Power Solutions Nepal',
    cost: 25000,
    warranty: '6 months',
    performedBy: 'Electrical Engineer',
    status: 'Completed',
    downtime: '6 hours',
    partsReplaced: ['Air Filter', 'Fuel Filter', 'Spark Plugs'],
    remarks: 'Generator tested at full load successfully'
  },
  {
    id: 'MR003',
    assetId: 'FA003',
    assetCode: 'COMP001',
    assetName: 'Dell OptiPlex Desktop Computers',
    maintenanceType: 'Corrective',
    maintenanceDate: '2024-08-20',
    nextDueDate: '2024-11-20',
    description: 'Hardware upgrade and software optimization',
    serviceProvider: 'Oliz Technology Pvt. Ltd.',
    cost: 45000,
    warranty: '1 year',
    performedBy: 'IT Technician',
    status: 'Completed',
    downtime: '2 days',
    partsReplaced: ['RAM (4GB)', 'Hard Drive (2 units)'],
    remarks: 'Performance significantly improved'
  },
  {
    id: 'MR004',
    assetId: 'FA001',
    assetCode: 'LAND001',
    assetName: 'Head Office Building',
    maintenanceType: 'Preventive',
    maintenanceDate: '2024-10-01',
    nextDueDate: '2025-01-01',
    description: 'Annual building maintenance and painting',
    serviceProvider: 'Nepal Construction Services',
    cost: 180000,
    warranty: '1 year',
    performedBy: 'Construction Team',
    status: 'Completed',
    downtime: '3 days',
    partsReplaced: ['Paint', 'Door Handles', 'Window Seals'],
    remarks: 'Building exterior and interior refreshed'
  }
];

// Asset Disposal Records
let assetDisposals = [
  {
    id: 'AD001',
    assetId: 'FA006', // Disposed asset
    assetCode: 'COMP002',
    assetName: 'Old Pentium Desktop Computers (5 Units)',
    disposalDate: '2024-05-20',
    disposalMethod: 'Sale',
    originalCost: 250000,
    accumulatedDepreciation: 237500,
    bookValue: 12500,
    disposalValue: 15000,
    gainLoss: 2500,
    reason: 'End of useful life and technology obsolescence',
    authorizedBy: 'IT Manager',
    buyer: 'Second Hand Electronics Store',
    documents: ['Disposal Authorization', 'Sale Receipt', 'Asset Removal Form'],
    status: 'Completed'
  }
];

// Utility Functions
export const getFixedAssets = () => fixedAssets;

export const getAssetById = (id) => fixedAssets.find(asset => asset.id === id);

export const addAsset = (assetData) => {
  const newAsset = {
    id: `FA${String(fixedAssets.length + 1).padStart(3, '0')}`,
    ...assetData,
    currentValue: assetData.purchasePrice,
    accumulatedDepreciation: 0,
    status: 'Active'
  };
  fixedAssets.push(newAsset);
  return newAsset;
};

export const updateAsset = (id, updates) => {
  const index = fixedAssets.findIndex(asset => asset.id === id);
  if (index !== -1) {
    fixedAssets[index] = { ...fixedAssets[index], ...updates };
    return fixedAssets[index];
  }
  return null;
};

export const disposeAsset = (id, disposalData) => {
  const asset = getAssetById(id);
  if (asset) {
    // Update asset status
    asset.status = 'Disposed';
    
    // Add disposal record
    const disposal = {
      id: `AD${String(assetDisposals.length + 1).padStart(3, '0')}`,
      assetId: id,
      assetCode: asset.assetCode,
      assetName: asset.assetName,
      disposalDate: new Date().toISOString().split('T')[0],
      originalCost: asset.purchasePrice,
      accumulatedDepreciation: asset.accumulatedDepreciation,
      bookValue: asset.currentValue,
      ...disposalData
    };
    
    disposal.gainLoss = disposal.disposalValue - disposal.bookValue;
    assetDisposals.push(disposal);
    
    return disposal;
  }
  return null;
};

// Depreciation Calculations
export const calculateDepreciation = (asset, method = 'straight_line', year = 1) => {
  const { purchasePrice, salvageValue, usefulLife, depreciationRate } = asset;
  const depreciableAmount = purchasePrice - (salvageValue || 0);
  
  switch (method) {
    case 'straight_line':
      return depreciableAmount / usefulLife;
      
    case 'declining_balance':
      const rate = depreciationRate / 100;
      return (purchasePrice - asset.accumulatedDepreciation) * rate;
      
    case 'sum_of_years':
      const sumOfYears = (usefulLife * (usefulLife + 1)) / 2;
      const remainingLife = usefulLife - (year - 1);
      return (depreciableAmount * remainingLife) / sumOfYears;
      
    case 'units_of_production':
      // Requires usage data - simplified calculation
      return depreciableAmount / usefulLife;
      
    default:
      return depreciableAmount / usefulLife;
  }
};

export const generateDepreciationSchedule = (assetId, years = 5) => {
  const asset = getAssetById(assetId);
  if (!asset) return [];
  
  const schedule = [];
  let bookValue = asset.purchasePrice;
  let accumulatedDep = 0;
  
  for (let year = 1; year <= years; year++) {
    const annualDepreciation = calculateDepreciation(asset, asset.depreciationMethod, year);
    accumulatedDep += annualDepreciation;
    bookValue = asset.purchasePrice - accumulatedDep;
    
    schedule.push({
      year,
      openingValue: year === 1 ? asset.purchasePrice : (asset.purchasePrice - (accumulatedDep - annualDepreciation)),
      annualDepreciation: annualDepreciation,
      accumulatedDepreciation: accumulatedDep,
      closingValue: bookValue
    });
  }
  
  return schedule;
};

// Depreciation Schedule Functions
export const getDepreciationSchedules = () => depreciationSchedules;

export const addDepreciationSchedule = (scheduleData) => {
  const newSchedule = {
    id: `DS${String(depreciationSchedules.length + 1).padStart(3, '0')}`,
    ...scheduleData,
    calculationDate: new Date().toISOString().split('T')[0]
  };
  depreciationSchedules.push(newSchedule);
  return newSchedule;
};

// Backwards-compatible accessor expected by UI: returns schedule items
export const getDepreciationSchedule = () => {
  // Map internal fields to the UI-friendly field names used across pages
  return depreciationSchedules.map(item => ({
    id: item.id,
    assetId: item.assetId,
    assetCode: item.assetCode,
    assetName: item.assetName,
    depreciationDate: item.calculationDate || item.fiscalYear,
    bookValue: item.openingValue || 0,
    depreciationAmount: item.annualDepreciation || item.depreciationAmount || 0,
    accumulatedDepreciation: item.accumulatedDepreciation || 0,
    closingBookValue: item.closingValue || 0,
    method: item.method || item.depreciationMethod,
    rate: item.depreciationRate || item.rate,
    usefulLife: item.usefulLife || null,
    salvageValue: item.salvageValue || null,
    category: item.category || null
  }));
};

// Analytics specific to depreciation used by DepreciationSchedule page
export const getDepreciationAnalytics = () => {
  const today = new Date();
  const currentYear = today.getFullYear();

  const schedules = depreciationSchedules || [];

  const totalDepreciation = schedules.reduce((sum, s) => sum + (s.annualDepreciation || 0), 0);

  const currentYearDepreciation = schedules.filter(s => {
    const d = new Date(s.calculationDate || s.calculationDate || new Date());
    return d.getFullYear() === currentYear;
  }).length;

  const assetsDepreciating = new Set(schedules.filter(s => (s.annualDepreciation || 0) > 0).map(s => s.assetId)).size;

  const monthlyAverage = totalDepreciation / 12;

  return {
    currentYearDepreciation,
    totalDepreciation,
    monthlyAverage,
    assetsDepreciating
  };
};

// Asset Allocation Functions
export const getAssetAllocations = () => assetAllocations;

export const addAssetAllocation = (allocationData) => {
  const newAllocation = {
    id: `AL${String(assetAllocations.length + 1).padStart(3, '0')}`,
    ...allocationData,
    transferDate: allocationData.transferDate || new Date().toISOString().split('T')[0],
    status: 'Pending'
  };
  assetAllocations.push(newAllocation);
  return newAllocation;
};

export const updateAllocationStatus = (id, status, remarks = '') => {
  const index = assetAllocations.findIndex(allocation => allocation.id === id);
  if (index !== -1) {
    assetAllocations[index].status = status;
    assetAllocations[index].remarks = remarks;
    return assetAllocations[index];
  }
  return null;
};

// Maintenance Functions
export const getMaintenanceRecords = () => maintenanceRecords;

export const addMaintenanceRecord = (maintenanceData) => {
  const newMaintenance = {
    id: `MR${String(maintenanceRecords.length + 1).padStart(3, '0')}`,
    ...maintenanceData,
    maintenanceDate: maintenanceData.maintenanceDate || new Date().toISOString().split('T')[0],
    status: 'Scheduled'
  };
  maintenanceRecords.push(newMaintenance);
  return newMaintenance;
};

export const updateMaintenanceStatus = (id, status, remarks = '') => {
  const index = maintenanceRecords.findIndex(record => record.id === id);
  if (index !== -1) {
    maintenanceRecords[index].status = status;
    maintenanceRecords[index].remarks = remarks;
    return maintenanceRecords[index];
  }
  return null;
};

export const updateMaintenanceRecord = (id, updates) => {
  const index = maintenanceRecords.findIndex(record => record.id === id);
  if (index !== -1) {
    maintenanceRecords[index] = { ...maintenanceRecords[index], ...updates };
    return maintenanceRecords[index];
  }
  return null;
};

// Analytics Functions
export const getAssetAnalytics = () => {
  const totalAssets = fixedAssets.filter(a => a.status === 'Active').length;
  const totalValue = fixedAssets
    .filter(a => a.status === 'Active')
    .reduce((sum, asset) => sum + asset.currentValue, 0);
  
  const totalOriginalCost = fixedAssets
    .filter(a => a.status === 'Active')
    .reduce((sum, asset) => sum + asset.purchasePrice, 0);
  
  const totalDepreciation = fixedAssets
    .filter(a => a.status === 'Active')
    .reduce((sum, asset) => sum + asset.accumulatedDepreciation, 0);
    
  const upcomingMaintenance = maintenanceRecords.filter(record => {
    const dueDate = new Date(record.nextDueDate);
    const today = new Date();
    const thirtyDaysFromNow = new Date();
    thirtyDaysFromNow.setDate(today.getDate() + 30);
    return dueDate <= thirtyDaysFromNow && record.status !== 'Completed';
  }).length;
  
  return {
    totalAssets,
    totalValue,
    totalOriginalCost,
    totalDepreciation,
    depreciationPercentage: totalOriginalCost > 0 ? (totalDepreciation / totalOriginalCost) * 100 : 0,
    upcomingMaintenance
  };
};

export const getAssetsByCategory = () => {
  const categories = {};
  assetCategories.forEach(cat => {
    const categoryAssets = fixedAssets.filter(asset => 
      asset.category === cat.id && asset.status === 'Active'
    );
    categories[cat.name] = {
      count: categoryAssets.length,
      totalValue: categoryAssets.reduce((sum, asset) => sum + asset.currentValue, 0)
    };
  });
  return categories;
};

export const getMaintenanceAnalytics = () => {
  const totalMaintenanceCost = maintenanceRecords
    .filter(record => record.status === 'Completed')
    .reduce((sum, record) => sum + record.cost, 0);
    
  const thisMonthMaintenance = maintenanceRecords
    .filter(record => {
      const recordDate = new Date(record.maintenanceDate);
      const today = new Date();
      return recordDate.getMonth() === today.getMonth() && 
             recordDate.getFullYear() === today.getFullYear() &&
             record.status === 'Completed';
    })
    .reduce((sum, record) => sum + record.cost, 0);
  
  return {
    totalMaintenanceCost,
    thisMonthMaintenance,
    completedMaintenances: maintenanceRecords.filter(r => r.status === 'Completed').length,
    pendingMaintenances: maintenanceRecords.filter(r => r.status === 'Pending').length
  };
};

// Aliases for backward compatibility
export const addAllocation = addAssetAllocation;
export const getDisposalRecords = () => assetDisposals;
export const addDisposal = (disposalData) => {
  const newDisposal = {
    ...disposalData,
    id: `AD${String(assetDisposals.length + 1).padStart(3, '0')}`,
    disposalDate: new Date().toISOString().split('T')[0],
    status: 'Completed'
  };
  
  // Calculate gain/loss if values are provided
  if (disposalData.disposalValue && disposalData.bookValue) {
    newDisposal.gainLoss = disposalData.disposalValue - disposalData.bookValue;
  }
  
  assetDisposals.push(newDisposal);
  return newDisposal;
};

export const getAllocationAnalytics = () => {
  const totalAllocations = assetAllocations.length;
  const activeAllocations = assetAllocations.filter(a => a.status === 'Active').length;
  const pendingAllocations = assetAllocations.filter(a => a.status === 'Pending').length;
  
  return {
    totalAllocations,
    activeAllocations,
    pendingAllocations,
    completedAllocations: assetAllocations.filter(a => a.status === 'Completed').length
  };
};

