// Static data for loans
export const loansData = [
  {
    id: 'LOAN001',
    loanNumber: 'NMB-LOAN-2023-0001',
    customerId: 'CUS001',
    customerName: 'Ram Bahadur',
    loanType: 'Business Loan',
    loanAmount: 500000,
    interestRate: 15.0,
    tenure: 36,
    monthlyEMI: 17321,
    purpose: 'Shop expansion',
    collateral: 'Shop property',
    applicationDate: '2023-01-20',
    approvalDate: '2023-02-05',
    disbursementDate: '2023-02-10',
    maturityDate: '2026-02-10',
    branchId: 'BR001',
    branchName: 'Pokhara Main Branch',
    status: 'Active',
    principalPaid: 150000,
    interestPaid: 75000,
    principalOutstanding: 350000,
    totalPayable: 623556,
    emiPaid: 12,
    emiRemaining: 24,
    nextEmiDate: '2024-11-10',
    lastPaymentDate: '2024-10-10',
    creditScore: 750,
    guarantorName: 'Shyam Bahadur',
    guarantorPhone: '9841234000'
  },
  {
    id: 'LOAN002',
    loanNumber: 'NMB-LOAN-2023-0002',
    customerId: 'CUS003',
    customerName: 'Hari Prasad',
    loanType: 'Agriculture Loan',
    loanAmount: 300000,
    interestRate: 12.0,
    tenure: 24,
    monthlyEMI: 14137,
    purpose: 'Farm equipment purchase',
    collateral: 'Farm land',
    applicationDate: '2023-03-15',
    approvalDate: '2023-03-25',
    disbursementDate: '2023-04-01',
    maturityDate: '2025-04-01',
    branchId: 'BR002',
    branchName: 'Kathmandu Branch',
    status: 'Active',
    principalPaid: 175000,
    interestPaid: 52000,
    principalOutstanding: 125000,
    totalPayable: 339288,
    emiPaid: 18,
    emiRemaining: 6,
    nextEmiDate: '2024-11-01',
    lastPaymentDate: '2024-10-01',
    creditScore: 680,
    guarantorName: 'Krishna Prasad',
    guarantorPhone: '9861234000'
  },
  {
    id: 'LOAN003',
    loanNumber: 'NMB-LOAN-2023-0003',
    customerId: 'CUS004',
    customerName: 'Maya Tamang',
    loanType: 'Personal Loan',
    loanAmount: 200000,
    interestRate: 18.0,
    tenure: 12,
    monthlyEMI: 18370,
    purpose: 'Education expenses',
    collateral: 'None',
    applicationDate: '2023-04-20',
    approvalDate: '2023-05-01',
    disbursementDate: '2023-05-05',
    maturityDate: '2024-05-05',
    branchId: 'BR003',
    branchName: 'Chitwan Branch',
    status: 'Completed',
    principalPaid: 200000,
    interestPaid: 20440,
    principalOutstanding: 0,
    totalPayable: 220440,
    emiPaid: 12,
    emiRemaining: 0,
    nextEmiDate: null,
    lastPaymentDate: '2024-05-05',
    creditScore: 730,
    guarantorName: 'Ram Tamang',
    guarantorPhone: '9871234000'
  },
  {
    id: 'LOAN004',
    loanNumber: 'NMB-LOAN-2023-0004',
    customerId: 'CUS005',
    customerName: 'Krishna Adhikari',
    loanType: 'Business Loan',
    loanAmount: 800000,
    interestRate: 14.5,
    tenure: 48,
    monthlyEMI: 22042,
    purpose: 'Restaurant business',
    collateral: 'Commercial property',
    applicationDate: '2023-05-25',
    approvalDate: '2023-06-10',
    disbursementDate: '2023-06-15',
    maturityDate: '2027-06-15',
    branchId: 'BR004',
    branchName: 'Butwal Branch',
    status: 'Active',
    principalPaid: 280000,
    interestPaid: 165000,
    principalOutstanding: 520000,
    totalPayable: 1058016,
    emiPaid: 16,
    emiRemaining: 32,
    nextEmiDate: '2024-11-15',
    lastPaymentDate: '2024-10-15',
    creditScore: 780,
    guarantorName: 'Prakash Adhikari',
    guarantorPhone: '9881234000'
  },
  {
    id: 'LOAN005',
    loanNumber: 'NMB-LOAN-2024-0001',
    customerId: 'CUS002',
    customerName: 'Sita Sharma',
    loanType: 'Home Loan',
    loanAmount: 1500000,
    interestRate: 13.0,
    tenure: 60,
    monthlyEMI: 34163,
    purpose: 'Home construction',
    collateral: 'Land and building',
    applicationDate: '2024-01-10',
    approvalDate: '2024-01-25',
    disbursementDate: '2024-02-01',
    maturityDate: '2029-02-01',
    branchId: 'BR001',
    branchName: 'Pokhara Main Branch',
    status: 'Active',
    principalPaid: 225000,
    interestPaid: 82000,
    principalOutstanding: 1275000,
    totalPayable: 2049780,
    emiPaid: 9,
    emiRemaining: 51,
    nextEmiDate: '2024-11-01',
    lastPaymentDate: '2024-10-01',
    creditScore: 720,
    guarantorName: 'Gopal Sharma',
    guarantorPhone: '9851234000'
  }
];

export const loanApplications = [
  {
    id: 'APP001',
    applicationNumber: 'NMB-APP-2024-0010',
    customerId: 'CUS001',
    customerName: 'Ram Bahadur',
    loanType: 'Personal Loan',
    requestedAmount: 150000,
    purpose: 'Medical emergency',
    applicationDate: '2024-10-20',
    status: 'Pending',
    assignedTo: 'Loan Officer 1',
    documents: ['Citizenship', 'Bank Statement', 'Salary Slip']
  },
  {
    id: 'APP002',
    applicationNumber: 'NMB-APP-2024-0011',
    customerId: 'CUS003',
    customerName: 'Hari Prasad',
    loanType: 'Agriculture Loan',
    requestedAmount: 250000,
    purpose: 'Livestock purchase',
    applicationDate: '2024-10-25',
    status: 'Under Review',
    assignedTo: 'Loan Officer 2',
    documents: ['Citizenship', 'Land Certificate', 'Tax Clearance']
  }
];

export const getLoanById = (id) => loansData.find(loan => loan.id === id);

export const getLoans = () => loansData;

export const getLoansByCustomer = (customerId) => 
  loansData.filter(loan => loan.customerId === customerId);

export const getLoanApplications = () => loanApplications;

export const addLoan = (loan) => {
  const newLoan = {
    ...loan,
    id: `LOAN${String(loansData.length + 1).padStart(3, '0')}`,
    loanNumber: `NMB-LOAN-2024-${String(loansData.length + 1).padStart(4, '0')}`,
    principalPaid: 0,
    interestPaid: 0,
    principalOutstanding: loan.loanAmount,
    emiPaid: 0,
    emiRemaining: loan.tenure,
    lastPaymentDate: null
  };
  loansData.push(newLoan);
  return newLoan;
};

export const updateLoan = (id, updatedData) => {
  const index = loansData.findIndex(loan => loan.id === id);
  if (index !== -1) {
    loansData[index] = { ...loansData[index], ...updatedData };
    return loansData[index];
  }
  return null;
};

export const deleteLoan = (id) => {
  const index = loansData.findIndex(loan => loan.id === id);
  if (index !== -1) {
    const deleted = loansData.splice(index, 1);
    return deleted[0];
  }
  return null;
};
