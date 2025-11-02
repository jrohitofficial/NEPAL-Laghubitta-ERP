// Static data for insurance policies
export const insuranceData = [
  {
    id: 'INS001',
    policyNumber: 'NMB-INS-2023-0001',
    customerId: 'CUS001',
    customerName: 'Ram Bahadur',
    insuranceType: 'Life Insurance',
    provider: 'Nepal Life Insurance Company',
    coverageAmount: 1000000,
    premium: 15000,
    premiumFrequency: 'Annual',
    startDate: '2023-01-15',
    endDate: '2028-01-15',
    status: 'Active',
    branchId: 'BR001',
    branchName: 'Pokhara Main Branch',
    beneficiaryName: 'Sita Bahadur',
    beneficiaryRelation: 'Spouse',
    beneficiaryPhone: '9841234000',
    lastPremiumDate: '2024-01-15',
    nextPremiumDate: '2025-01-15',
    totalPremiumPaid: 30000,
    nominee: 'Sita Bahadur',
    maturityAmount: 1200000
  },
  {
    id: 'INS002',
    policyNumber: 'NMB-INS-2023-0002',
    customerId: 'CUS002',
    customerName: 'Sita Sharma',
    insuranceType: 'Health Insurance',
    provider: 'Nepal Health Insurance Board',
    coverageAmount: 500000,
    premium: 8000,
    premiumFrequency: 'Annual',
    startDate: '2023-02-20',
    endDate: '2025-02-20',
    status: 'Active',
    branchId: 'BR001',
    branchName: 'Pokhara Main Branch',
    beneficiaryName: 'Self',
    beneficiaryRelation: 'Self',
    beneficiaryPhone: '9851234567',
    lastPremiumDate: '2024-02-20',
    nextPremiumDate: '2025-02-20',
    totalPremiumPaid: 16000,
    nominee: 'Gopal Sharma',
    maturityAmount: 0
  },
  {
    id: 'INS003',
    policyNumber: 'NMB-INS-2023-0003',
    customerId: 'CUS003',
    customerName: 'Hari Prasad',
    insuranceType: 'Crop Insurance',
    provider: 'Agriculture Insurance Company',
    coverageAmount: 300000,
    premium: 12000,
    premiumFrequency: 'Annual',
    startDate: '2023-03-10',
    endDate: '2024-03-10',
    status: 'Expired',
    branchId: 'BR002',
    branchName: 'Kathmandu Branch',
    beneficiaryName: 'Self',
    beneficiaryRelation: 'Self',
    beneficiaryPhone: '9861234567',
    lastPremiumDate: '2023-03-10',
    nextPremiumDate: null,
    totalPremiumPaid: 12000,
    nominee: 'Krishna Prasad',
    maturityAmount: 0
  },
  {
    id: 'INS004',
    policyNumber: 'NMB-INS-2023-0004',
    customerId: 'CUS004',
    customerName: 'Maya Tamang',
    insuranceType: 'Life Insurance',
    provider: 'Nepal Life Insurance Company',
    coverageAmount: 800000,
    premium: 12000,
    premiumFrequency: 'Annual',
    startDate: '2023-04-15',
    endDate: '2033-04-15',
    status: 'Active',
    branchId: 'BR003',
    branchName: 'Chitwan Branch',
    beneficiaryName: 'Ram Tamang',
    beneficiaryRelation: 'Father',
    beneficiaryPhone: '9871234000',
    lastPremiumDate: '2024-04-15',
    nextPremiumDate: '2025-04-15',
    totalPremiumPaid: 24000,
    nominee: 'Ram Tamang',
    maturityAmount: 1000000
  },
  {
    id: 'INS005',
    policyNumber: 'NMB-INS-2023-0005',
    customerId: 'CUS005',
    customerName: 'Krishna Adhikari',
    insuranceType: 'Property Insurance',
    provider: 'Nepal Insurance Company',
    coverageAmount: 2000000,
    premium: 25000,
    premiumFrequency: 'Annual',
    startDate: '2023-05-20',
    endDate: '2025-05-20',
    status: 'Active',
    branchId: 'BR004',
    branchName: 'Butwal Branch',
    beneficiaryName: 'Self',
    beneficiaryRelation: 'Self',
    beneficiaryPhone: '9881234567',
    lastPremiumDate: '2024-05-20',
    nextPremiumDate: '2025-05-20',
    totalPremiumPaid: 50000,
    nominee: 'Prakash Adhikari',
    maturityAmount: 0
  }
];

export const insuranceClaims = [
  {
    id: 'CLM001',
    claimNumber: 'NMB-CLM-2024-0001',
    policyNumber: 'NMB-INS-2023-0002',
    customerId: 'CUS002',
    customerName: 'Sita Sharma',
    claimType: 'Medical',
    claimAmount: 50000,
    claimDate: '2024-08-15',
    status: 'Approved',
    approvedAmount: 45000,
    settlementDate: '2024-09-10',
    remarks: 'Hospital bills verified and approved'
  },
  {
    id: 'CLM002',
    claimNumber: 'NMB-CLM-2024-0002',
    policyNumber: 'NMB-INS-2023-0003',
    customerId: 'CUS003',
    customerName: 'Hari Prasad',
    claimType: 'Crop Loss',
    claimAmount: 150000,
    claimDate: '2024-07-20',
    status: 'Pending',
    approvedAmount: null,
    settlementDate: null,
    remarks: 'Under investigation'
  }
];

export const getInsuranceById = (id) => insuranceData.find(insurance => insurance.id === id);

export const getInsurance = () => insuranceData;

export const getInsuranceByCustomer = (customerId) => 
  insuranceData.filter(insurance => insurance.customerId === customerId);

export const getInsuranceClaims = () => insuranceClaims;

export const addInsurance = (insurance) => {
  const newInsurance = {
    ...insurance,
    id: `INS${String(insuranceData.length + 1).padStart(3, '0')}`,
    policyNumber: `NMB-INS-2024-${String(insuranceData.length + 1).padStart(4, '0')}`,
    totalPremiumPaid: insurance.premium,
    lastPremiumDate: insurance.startDate
  };
  insuranceData.push(newInsurance);
  return newInsurance;
};

export const updateInsurance = (id, updatedData) => {
  const index = insuranceData.findIndex(insurance => insurance.id === id);
  if (index !== -1) {
    insuranceData[index] = { ...insuranceData[index], ...updatedData };
    return insuranceData[index];
  }
  return null;
};

export const deleteInsurance = (id) => {
  const index = insuranceData.findIndex(insurance => insurance.id === id);
  if (index !== -1) {
    const deleted = insuranceData.splice(index, 1);
    return deleted[0];
  }
  return null;
};
