// Static data for savings accounts
export const savingsData = [
  {
    id: 'SAV001',
    accountNumber: 'NMB-SAV-2023-0001',
    customerId: 'CUS001',
    customerName: 'Ram Bahadur',
    accountType: 'Regular Savings',
    branchId: 'BR001',
    branchName: 'Pokhara Main Branch',
    openingDate: '2023-01-15',
    balance: 250000,
    initialDeposit: 10000,
    interestRate: 6.5,
    maturityDate: null,
    status: 'Active',
    lastTransactionDate: '2024-10-28',
    totalDeposits: 300000,
    totalWithdrawals: 50000,
    interestEarned: 12500,
    minimumBalance: 1000
  },
  {
    id: 'SAV002',
    accountNumber: 'NMB-SAV-2023-0002',
    customerId: 'CUS002',
    customerName: 'Sita Sharma',
    accountType: 'Fixed Deposit',
    branchId: 'BR001',
    branchName: 'Pokhara Main Branch',
    openingDate: '2023-02-20',
    balance: 180000,
    initialDeposit: 180000,
    interestRate: 9.5,
    maturityDate: '2025-02-20',
    status: 'Active',
    lastTransactionDate: '2023-02-20',
    totalDeposits: 180000,
    totalWithdrawals: 0,
    interestEarned: 28500,
    minimumBalance: 180000
  },
  {
    id: 'SAV003',
    accountNumber: 'NMB-SAV-2023-0003',
    customerId: 'CUS003',
    customerName: 'Hari Prasad',
    accountType: 'Recurring Deposit',
    branchId: 'BR002',
    branchName: 'Kathmandu Branch',
    openingDate: '2023-03-10',
    balance: 125000,
    initialDeposit: 5000,
    interestRate: 7.5,
    maturityDate: '2025-03-10',
    status: 'Active',
    lastTransactionDate: '2024-10-10',
    totalDeposits: 120000,
    totalWithdrawals: 0,
    interestEarned: 5000,
    minimumBalance: 5000
  },
  {
    id: 'SAV004',
    accountNumber: 'NMB-SAV-2023-0004',
    customerId: 'CUS004',
    customerName: 'Maya Tamang',
    accountType: 'Regular Savings',
    branchId: 'BR003',
    branchName: 'Chitwan Branch',
    openingDate: '2023-04-15',
    balance: 320000,
    initialDeposit: 15000,
    interestRate: 6.5,
    maturityDate: null,
    status: 'Active',
    lastTransactionDate: '2024-10-25',
    totalDeposits: 350000,
    totalWithdrawals: 30000,
    interestEarned: 15200,
    minimumBalance: 1000
  },
  {
    id: 'SAV005',
    accountNumber: 'NMB-SAV-2023-0005',
    customerId: 'CUS005',
    customerName: 'Krishna Adhikari',
    accountType: 'High Yield Savings',
    branchId: 'BR004',
    branchName: 'Butwal Branch',
    openingDate: '2023-05-20',
    balance: 450000,
    initialDeposit: 100000,
    interestRate: 8.0,
    maturityDate: null,
    status: 'Active',
    lastTransactionDate: '2024-10-26',
    totalDeposits: 500000,
    totalWithdrawals: 50000,
    interestEarned: 28000,
    minimumBalance: 50000
  }
];

export const savingsTransactions = [
  {
    id: 'TXN001',
    accountNumber: 'NMB-SAV-2023-0001',
    date: '2024-10-28',
    type: 'Deposit',
    amount: 25000,
    balance: 250000,
    description: 'Cash deposit',
    performedBy: 'Teller 01'
  },
  {
    id: 'TXN002',
    accountNumber: 'NMB-SAV-2023-0001',
    date: '2024-10-15',
    type: 'Withdrawal',
    amount: 10000,
    balance: 225000,
    description: 'ATM withdrawal',
    performedBy: 'ATM Machine'
  },
  {
    id: 'TXN003',
    accountNumber: 'NMB-SAV-2023-0004',
    date: '2024-10-25',
    type: 'Deposit',
    amount: 30000,
    balance: 320000,
    description: 'Monthly deposit',
    performedBy: 'Teller 02'
  }
];

export const getSavingsById = (id) => savingsData.find(savings => savings.id === id);

export const getSavings = () => savingsData;

// Alias for backward compatibility
export const getSavingsAccounts = () => savingsData;

export const getSavingsByCustomer = (customerId) => 
  savingsData.filter(savings => savings.customerId === customerId);

export const getTransactionsByAccount = (accountNumber) =>
  savingsTransactions.filter(txn => txn.accountNumber === accountNumber);

export const addSavings = (account) => {
  const newAccount = {
    ...account,
    id: account.id || `SAV${String(savingsData.length + 1).padStart(3, '0')}`,
    accountNumber: account.accountNumber || `NMB-SAV-2023-${String(savingsData.length + 1).padStart(4, '0')}`,
    openDate: account.openDate || account.openingDate,
    balance: account.balance || account.initialDeposit || 0,
    totalDeposits: account.totalDeposits || account.balance || account.initialDeposit || 0,
    totalWithdrawals: account.totalWithdrawals || 0,
    interestEarned: account.interestEarned || 0,
    lastTransactionDate: account.lastTransactionDate || account.openDate || new Date().toISOString()
  };
  savingsData.push(newAccount);
  return newAccount;
};

// Alias for backward compatibility
export const addSavingsAccount = addSavings;

export const updateSavings = (id, updatedData) => {
  const index = savingsData.findIndex(account => account.id === id);
  if (index !== -1) {
    savingsData[index] = { ...savingsData[index], ...updatedData };
    return savingsData[index];
  }
  return null;
};

// Alias for backward compatibility
export const updateSavingsAccount = updateSavings;

export const deleteSavings = (id) => {
  const index = savingsData.findIndex(account => account.id === id);
  if (index !== -1) {
    const deleted = savingsData.splice(index, 1);
    return deleted[0];
  }
  return null;
};
