import { formatDate, formatCurrency } from '../utils/formatters';

// Teller Cash Drawer
let cashDrawer = {
  openingBalance: 500000,
  currentBalance: 750000,
  totalDeposits: 350000,
  totalWithdrawals: 150000,
  lastUpdated: new Date(),
  transactions: []
};

// Sample Transactions
let transactions = [
  {
    id: 'TXN001',
    type: 'Deposit',
    customerId: 'CUST001',
    customerName: 'Ram Bahadur Thapa',
    accountNumber: 'SAV-2078-001',
    amount: 25000,
    denomination: { '1000': 20, '500': 10 },
    tellerCode: 'TELL001',
    tellerName: 'Sita Gurung',
    branchCode: 'BR001',
    timestamp: new Date('2024-10-30T10:30:00'),
    status: 'Completed',
    referenceNumber: 'REF001',
    narration: 'Salary deposit'
  },
  {
    id: 'TXN002',
    type: 'Withdrawal',
    customerId: 'CUST002',
    customerName: 'Maya Shrestha',
    accountNumber: 'SAV-2078-002',
    amount: 15000,
    denomination: { '1000': 10, '500': 10 },
    tellerCode: 'TELL001',
    tellerName: 'Sita Gurung',
    branchCode: 'BR001',
    timestamp: new Date('2024-10-30T11:15:00'),
    status: 'Completed',
    referenceNumber: 'REF002',
    narration: 'Medical expense'
  },
  {
    id: 'TXN003',
    type: 'Transfer',
    fromCustomerId: 'CUST003',
    fromCustomerName: 'Hari Prasad Oli',
    fromAccount: 'SAV-2078-003',
    toCustomerId: 'CUST004',
    toCustomerName: 'Gita Sharma',
    toAccount: 'SAV-2078-004',
    amount: 50000,
    tellerCode: 'TELL002',
    tellerName: 'Krishna Maharjan',
    branchCode: 'BR001',
    timestamp: new Date('2024-10-30T14:20:00'),
    status: 'Completed',
    referenceNumber: 'REF003',
    narration: 'Business payment',
    transferType: 'Internal'
  }
];

// Vouchers
let vouchers = [
  {
    id: 'VOUCH001',
    voucherNumber: 'PV-2078-001',
    type: 'Payment',
    date: new Date('2024-10-30'),
    payee: 'Office Supplies Ltd.',
    amount: 12000,
    particulars: 'Office stationery purchase',
    preparedBy: 'Accounts Team',
    authorizedBy: 'Branch Manager',
    status: 'Approved',
    glCode: '5001'
  },
  {
    id: 'VOUCH002',
    voucherNumber: 'RV-2078-001',
    type: 'Receipt',
    date: new Date('2024-10-30'),
    receivedFrom: 'Interest Income',
    amount: 45000,
    particulars: 'Monthly loan interest collection',
    preparedBy: 'Loan Officer',
    authorizedBy: 'Branch Manager',
    status: 'Approved',
    glCode: '4001'
  }
];

// Daily Closing Data
let dailyClosing = [
  {
    date: new Date('2024-10-30'),
    branchCode: 'BR001',
    tellerCode: 'TELL001',
    openingCash: 500000,
    totalDeposits: 350000,
    totalWithdrawals: 150000,
    totalTransfers: 50000,
    closingCash: 750000,
    variance: 0,
    status: 'Balanced',
    closedBy: 'Sita Gurung',
    closingTime: new Date('2024-10-30T16:30:00'),
    denominationCount: {
      '1000': 450,
      '500': 600,
      '100': 200,
      '50': 100,
      '20': 50,
      '10': 30,
      '5': 20,
      '2': 10,
      '1': 10
    }
  }
];

// EOD Processing Data
let eodProcessing = [
  {
    date: new Date('2024-10-30'),
    branchCode: 'BR001',
    startTime: new Date('2024-10-30T17:00:00'),
    endTime: new Date('2024-10-30T17:45:00'),
    status: 'Completed',
    processes: [
      { name: 'Transaction Reconciliation', status: 'Success', duration: '5 min' },
      { name: 'Cash Position Update', status: 'Success', duration: '3 min' },
      { name: 'Interest Calculation', status: 'Success', duration: '15 min' },
      { name: 'Penalty Calculation', status: 'Success', duration: '8 min' },
      { name: 'Backup Creation', status: 'Success', duration: '12 min' },
      { name: 'Report Generation', status: 'Success', duration: '2 min' }
    ],
    processedBy: 'System Admin',
    totalTransactions: 156,
    totalAmount: 2850000,
    errors: [],
    warnings: []
  }
];

// Helper Functions
export const getTellerTransactions = (filters = {}) => {
  let filtered = [...transactions];
  
  if (filters.type) {
    filtered = filtered.filter(t => t.type === filters.type);
  }
  if (filters.tellerCode) {
    filtered = filtered.filter(t => t.tellerCode === filters.tellerCode);
  }
  if (filters.date) {
    filtered = filtered.filter(t => 
      formatDate(t.timestamp) === formatDate(filters.date)
    );
  }
  
  return filtered.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
};

export const addTransaction = (transaction) => {
  const newTransaction = {
    ...transaction,
    id: `TXN${String(transactions.length + 1).padStart(3, '0')}`,
    timestamp: new Date(),
    status: 'Completed',
    referenceNumber: `REF${String(transactions.length + 1).padStart(3, '0')}`
  };
  
  transactions.push(newTransaction);
  
  // Update cash drawer
  if (transaction.type === 'Deposit') {
    cashDrawer.currentBalance += transaction.amount;
    cashDrawer.totalDeposits += transaction.amount;
  } else if (transaction.type === 'Withdrawal') {
    cashDrawer.currentBalance -= transaction.amount;
    cashDrawer.totalWithdrawals += transaction.amount;
  }
  
  cashDrawer.lastUpdated = new Date();
  return newTransaction;
};

export const getCashDrawer = () => ({ ...cashDrawer });

export const updateCashDrawer = (updates) => {
  cashDrawer = { ...cashDrawer, ...updates, lastUpdated: new Date() };
  return cashDrawer;
};

export const getVouchers = (filters = {}) => {
  let filtered = [...vouchers];
  
  if (filters.type) {
    filtered = filtered.filter(v => v.type === filters.type);
  }
  if (filters.status) {
    filtered = filtered.filter(v => v.status === filters.status);
  }
  
  return filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
};

export const addVoucher = (voucher) => {
  const newVoucher = {
    ...voucher,
    id: `VOUCH${String(vouchers.length + 1).padStart(3, '0')}`,
    voucherNumber: `${voucher.type === 'Payment' ? 'PV' : 'RV'}-2078-${String(vouchers.length + 1).padStart(3, '0')}`,
    status: 'Pending'
  };
  
  vouchers.push(newVoucher);
  return newVoucher;
};

export const updateVoucherStatus = (voucherId, status, authorizedBy = null) => {
  const voucher = vouchers.find(v => v.id === voucherId);
  if (voucher) {
    voucher.status = status;
    if (authorizedBy) voucher.authorizedBy = authorizedBy;
  }
  return voucher;
};

export const getDailyClosing = (date = null) => {
  if (date) {
    return dailyClosing.find(dc => 
      formatDate(dc.date) === formatDate(date)
    );
  }
  return [...dailyClosing].sort((a, b) => new Date(b.date) - new Date(a.date));
};

export const createDailyClosing = (data) => {
  const newClosing = {
    ...data,
    date: new Date(),
    status: data.variance === 0 ? 'Balanced' : 'Variance',
    closingTime: new Date()
  };
  
  dailyClosing.push(newClosing);
  return newClosing;
};

export const getEODProcessing = () => {
  return [...eodProcessing].sort((a, b) => new Date(b.date) - new Date(a.date));
};

export const runEODProcess = (branchCode) => {
  const newEOD = {
    date: new Date(),
    branchCode,
    startTime: new Date(),
    status: 'Processing',
    processes: [
      { name: 'Transaction Reconciliation', status: 'Running', duration: null },
      { name: 'Cash Position Update', status: 'Pending', duration: null },
      { name: 'Interest Calculation', status: 'Pending', duration: null },
      { name: 'Penalty Calculation', status: 'Pending', duration: null },
      { name: 'Backup Creation', status: 'Pending', duration: null },
      { name: 'Report Generation', status: 'Pending', duration: null }
    ],
    processedBy: 'System Admin',
    totalTransactions: transactions.length,
    totalAmount: transactions.reduce((sum, t) => sum + t.amount, 0),
    errors: [],
    warnings: []
  };
  
  eodProcessing.push(newEOD);
  
  // Simulate process completion after delay
  setTimeout(() => {
    newEOD.status = 'Completed';
    newEOD.endTime = new Date();
    newEOD.processes = [
      { name: 'Transaction Reconciliation', status: 'Success', duration: '5 min' },
      { name: 'Cash Position Update', status: 'Success', duration: '3 min' },
      { name: 'Interest Calculation', status: 'Success', duration: '15 min' },
      { name: 'Penalty Calculation', status: 'Success', duration: '8 min' },
      { name: 'Backup Creation', status: 'Success', duration: '12 min' },
      { name: 'Report Generation', status: 'Success', duration: '2 min' }
    ];
  }, 5000);
  
  return newEOD;
};

// Calculate teller performance metrics
export const getTellerMetrics = (tellerCode, date = new Date()) => {
  const tellerTransactions = transactions.filter(t => 
    t.tellerCode === tellerCode && 
    formatDate(t.timestamp) === formatDate(date)
  );
  
  const deposits = tellerTransactions.filter(t => t.type === 'Deposit');
  const withdrawals = tellerTransactions.filter(t => t.type === 'Withdrawal');
  const transfers = tellerTransactions.filter(t => t.type === 'Transfer');
  
  return {
    totalTransactions: tellerTransactions.length,
    totalDeposits: deposits.reduce((sum, t) => sum + t.amount, 0),
    totalWithdrawals: withdrawals.reduce((sum, t) => sum + t.amount, 0),
    totalTransfers: transfers.reduce((sum, t) => sum + t.amount, 0),
    depositCount: deposits.length,
    withdrawalCount: withdrawals.length,
    transferCount: transfers.length,
    avgTransactionAmount: tellerTransactions.length > 0 
      ? tellerTransactions.reduce((sum, t) => sum + t.amount, 0) / tellerTransactions.length 
      : 0
  };
};

// Denomination helper
export const calculateDenominations = (amount) => {
  const denominations = [1000, 500, 100, 50, 20, 10, 5, 2, 1];
  const result = {};
  let remaining = amount;
  
  denominations.forEach(denom => {
    const count = Math.floor(remaining / denom);
    if (count > 0) {
      result[denom] = count;
      remaining -= count * denom;
    }
  });
  
  return result;
};