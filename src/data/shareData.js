import { formatDate, formatCurrency } from '../utils/formatters';

// Share Capital Configuration
let shareConfig = {
  parValue: 100, // Per share value in NPR
  minimumShares: 1,
  maximumShares: 1000,
  dividendRate: 8.5, // Annual percentage
  bonusShareRatio: 0.1, // 10% bonus shares
  lastDividendDate: new Date('2024-03-31'),
  nextDividendDate: new Date('2025-03-31')
};

// Member Share Register
let memberShares = [
  {
    id: 'SH001',
    memberId: 'MEM001',
    memberName: 'Ram Bahadur Thapa',
    citizenshipNumber: '12-34-56-789',
    joiningDate: new Date('2022-01-15'),
    sharesPurchased: 50,
    sharesSold: 0,
    currentShares: 50,
    shareValue: 5000,
    certificateNumbers: ['CERT-2022-001', 'CERT-2022-002'],
    status: 'Active',
    lastTransaction: new Date('2024-06-15')
  },
  {
    id: 'SH002',
    memberId: 'MEM002',
    memberName: 'Maya Shrestha',
    citizenshipNumber: '98-76-54-321',
    joiningDate: new Date('2022-03-20'),
    sharesPurchased: 75,
    sharesSold: 10,
    currentShares: 65,
    shareValue: 6500,
    certificateNumbers: ['CERT-2022-015', 'CERT-2023-007'],
    status: 'Active',
    lastTransaction: new Date('2024-08-22')
  },
  {
    id: 'SH003',
    memberId: 'MEM003',
    memberName: 'Hari Prasad Oli',
    citizenshipNumber: '11-22-33-444',
    joiningDate: new Date('2021-11-10'),
    sharesPurchased: 100,
    sharesSold: 0,
    currentShares: 100,
    shareValue: 10000,
    certificateNumbers: ['CERT-2021-045', 'CERT-2022-089'],
    status: 'Active',
    lastTransaction: new Date('2024-09-10')
  }
];

// Share Transactions
let shareTransactions = [
  {
    id: 'STX001',
    memberId: 'MEM001',
    memberName: 'Ram Bahadur Thapa',
    transactionType: 'Purchase',
    sharesCount: 25,
    pricePerShare: 100,
    totalAmount: 2500,
    transactionDate: new Date('2024-06-15'),
    certificateNumber: 'CERT-2024-012',
    processedBy: 'Share Officer',
    approvedBy: 'Branch Manager',
    status: 'Completed',
    remarks: 'Additional share purchase'
  },
  {
    id: 'STX002',
    memberId: 'MEM002',
    memberName: 'Maya Shrestha',
    transactionType: 'Redemption',
    sharesCount: 10,
    pricePerShare: 100,
    totalAmount: 1000,
    transactionDate: new Date('2024-08-22'),
    certificateNumber: 'CERT-2022-015',
    processedBy: 'Share Officer',
    approvedBy: 'Branch Manager',
    status: 'Completed',
    remarks: 'Partial redemption for personal needs'
  },
  {
    id: 'STX003',
    memberId: 'MEM003',
    memberName: 'Hari Prasad Oli',
    transactionType: 'Bonus',
    sharesCount: 5,
    pricePerShare: 0,
    totalAmount: 0,
    transactionDate: new Date('2024-09-10'),
    certificateNumber: 'CERT-2024-045',
    processedBy: 'System',
    approvedBy: 'Board Decision',
    status: 'Completed',
    remarks: 'Annual bonus share allocation'
  }
];

// Dividend Records
let dividendRecords = [
  {
    id: 'DIV001',
    fiscalYear: '2078/079',
    dividendRate: 8.5,
    dividendPerShare: 8.5,
    declarationDate: new Date('2024-03-31'),
    paymentDate: new Date('2024-04-15'),
    totalMembers: 156,
    totalShares: 12500,
    totalDividend: 106250,
    status: 'Paid'
  },
  {
    id: 'DIV002',
    fiscalYear: '2079/080',
    dividendRate: 9.0,
    dividendPerShare: 9.0,
    declarationDate: new Date('2025-03-31'),
    paymentDate: null,
    totalMembers: 178,
    totalShares: 14200,
    totalDividend: 127800,
    status: 'Declared'
  }
];

// Member Dividend Details
let memberDividends = [
  {
    id: 'MD001',
    dividendId: 'DIV001',
    memberId: 'MEM001',
    memberName: 'Ram Bahadur Thapa',
    sharesEligible: 50,
    dividendAmount: 425,
    taxDeducted: 63.75, // 15% TDS
    netAmount: 361.25,
    paymentStatus: 'Paid',
    paymentDate: new Date('2024-04-15'),
    paymentMode: 'Bank Transfer'
  },
  {
    id: 'MD002',
    dividendId: 'DIV001',
    memberId: 'MEM002',
    memberName: 'Maya Shrestha',
    sharesEligible: 75,
    dividendAmount: 637.50,
    taxDeducted: 95.63,
    netAmount: 541.87,
    paymentStatus: 'Paid',
    paymentDate: new Date('2024-04-15'),
    paymentMode: 'Cash'
  }
];

// Bonus Share Allocations
let bonusAllocations = [
  {
    id: 'BONUS001',
    fiscalYear: '2078/079',
    bonusRatio: '1:10', // 1 bonus share for every 10 shares
    allocationDate: new Date('2024-09-01'),
    totalEligibleMembers: 156,
    totalBonusShares: 1250,
    status: 'Allocated'
  }
];

// Share Certificates
let shareCertificates = [
  {
    id: 'CERT001',
    certificateNumber: 'CERT-2024-012',
    memberId: 'MEM001',
    memberName: 'Ram Bahadur Thapa',
    sharesCount: 25,
    issuedDate: new Date('2024-06-15'),
    shareRange: { from: 1251, to: 1275 },
    status: 'Active',
    issuedBy: 'Share Officer'
  },
  {
    id: 'CERT002',
    certificateNumber: 'CERT-2024-045',
    memberId: 'MEM003',
    memberName: 'Hari Prasad Oli',
    sharesCount: 5,
    issuedDate: new Date('2024-09-10'),
    shareRange: { from: 1276, to: 1280 },
    status: 'Active',
    issuedBy: 'System (Bonus)'
  }
];

// Helper Functions
export const getMemberShares = (filters = {}) => {
  let filtered = [...memberShares];
  
  if (filters.status) {
    filtered = filtered.filter(m => m.status === filters.status);
  }
  if (filters.memberId) {
    filtered = filtered.filter(m => m.memberId === filters.memberId);
  }
  
  return filtered.sort((a, b) => new Date(b.lastTransaction) - new Date(a.lastTransaction));
};

export const addMemberShare = (memberData) => {
  const newMember = {
    ...memberData,
    id: `SH${String(memberShares.length + 1).padStart(3, '0')}`,
    joiningDate: new Date(),
    shareValue: memberData.currentShares * shareConfig.parValue,
    status: 'Active',
    lastTransaction: new Date()
  };
  
  memberShares.push(newMember);
  return newMember;
};

export const getShareTransactions = (filters = {}) => {
  let filtered = [...shareTransactions];
  
  if (filters.type) {
    filtered = filtered.filter(t => t.transactionType === filters.type);
  }
  if (filters.memberId) {
    filtered = filtered.filter(t => t.memberId === filters.memberId);
  }
  if (filters.status) {
    filtered = filtered.filter(t => t.status === filters.status);
  }
  
  return filtered.sort((a, b) => new Date(b.transactionDate) - new Date(a.transactionDate));
};

export const addShareTransaction = (transaction) => {
  const newTransaction = {
    ...transaction,
    id: `STX${String(shareTransactions.length + 1).padStart(3, '0')}`,
    transactionDate: new Date(),
    processedBy: 'Current User',
    status: 'Pending'
  };
  
  shareTransactions.push(newTransaction);
  
  // Update member share record
  const member = memberShares.find(m => m.memberId === transaction.memberId);
  if (member) {
    if (transaction.transactionType === 'Purchase') {
      member.sharesPurchased += transaction.sharesCount;
      member.currentShares += transaction.sharesCount;
    } else if (transaction.transactionType === 'Redemption') {
      member.sharesSold += transaction.sharesCount;
      member.currentShares -= transaction.sharesCount;
    } else if (transaction.transactionType === 'Bonus') {
      member.currentShares += transaction.sharesCount;
    }
    member.shareValue = member.currentShares * shareConfig.parValue;
    member.lastTransaction = new Date();
  }
  
  return newTransaction;
};

export const getDividendRecords = () => {
  return [...dividendRecords].sort((a, b) => new Date(b.declarationDate) - new Date(a.declarationDate));
};

export const getMemberDividends = (dividendId = null) => {
  if (dividendId) {
    return memberDividends.filter(md => md.dividendId === dividendId);
  }
  return [...memberDividends];
};

export const calculateDividend = (memberId, dividendRate) => {
  const member = memberShares.find(m => m.memberId === memberId);
  if (!member) return null;
  
  const dividendAmount = member.currentShares * dividendRate;
  const taxDeducted = dividendAmount * 0.15; // 15% TDS
  const netAmount = dividendAmount - taxDeducted;
  
  return {
    sharesEligible: member.currentShares,
    dividendAmount,
    taxDeducted,
    netAmount
  };
};

export const declareDividend = (dividendData) => {
  const newDividend = {
    ...dividendData,
    id: `DIV${String(dividendRecords.length + 1).padStart(3, '0')}`,
    declarationDate: new Date(),
    totalMembers: memberShares.filter(m => m.status === 'Active').length,
    totalShares: memberShares.reduce((sum, m) => sum + m.currentShares, 0),
    status: 'Declared'
  };
  
  newDividend.totalDividend = newDividend.totalShares * dividendData.dividendPerShare;
  
  dividendRecords.push(newDividend);
  
  // Create member dividend records
  memberShares.filter(m => m.status === 'Active').forEach(member => {
    const dividend = calculateDividend(member.memberId, dividendData.dividendPerShare);
    if (dividend) {
      const memberDividend = {
        id: `MD${String(memberDividends.length + 1).padStart(3, '0')}`,
        dividendId: newDividend.id,
        memberId: member.memberId,
        memberName: member.memberName,
        ...dividend,
        paymentStatus: 'Pending',
        paymentDate: null,
        paymentMode: null
      };
      memberDividends.push(memberDividend);
    }
  });
  
  return newDividend;
};

export const getBonusAllocations = () => {
  return [...bonusAllocations].sort((a, b) => new Date(b.allocationDate) - new Date(a.allocationDate));
};

export const allocateBonusShares = (bonusData) => {
  const newAllocation = {
    ...bonusData,
    id: `BONUS${String(bonusAllocations.length + 1).padStart(3, '0')}`,
    allocationDate: new Date(),
    status: 'Allocated'
  };
  
  // Calculate bonus shares based on ratio
  const ratio = parseFloat(bonusData.bonusRatio.split(':')[0]) / parseFloat(bonusData.bonusRatio.split(':')[1]);
  let totalBonusShares = 0;
  let eligibleMembers = 0;
  
  memberShares.filter(m => m.status === 'Active').forEach(member => {
    const bonusShares = Math.floor(member.currentShares * ratio);
    if (bonusShares > 0) {
      // Create bonus transaction
      addShareTransaction({
        memberId: member.memberId,
        memberName: member.memberName,
        transactionType: 'Bonus',
        sharesCount: bonusShares,
        pricePerShare: 0,
        totalAmount: 0,
        remarks: `Bonus shares - ${bonusData.bonusRatio}`,
        status: 'Completed'
      });
      
      totalBonusShares += bonusShares;
      eligibleMembers++;
    }
  });
  
  newAllocation.totalEligibleMembers = eligibleMembers;
  newAllocation.totalBonusShares = totalBonusShares;
  
  bonusAllocations.push(newAllocation);
  return newAllocation;
};

export const getShareCertificates = (filters = {}) => {
  let filtered = [...shareCertificates];
  
  if (filters.memberId) {
    filtered = filtered.filter(c => c.memberId === filters.memberId);
  }
  if (filters.status) {
    filtered = filtered.filter(c => c.status === filters.status);
  }
  
  return filtered.sort((a, b) => new Date(b.issuedDate) - new Date(a.issuedDate));
};

export const issueShareCertificate = (certificateData) => {
  const lastCert = shareCertificates[shareCertificates.length - 1];
  const nextShareNumber = lastCert ? lastCert.shareRange.to + 1 : 1;
  
  const newCertificate = {
    ...certificateData,
    id: `CERT${String(shareCertificates.length + 1).padStart(3, '0')}`,
    certificateNumber: `CERT-${new Date().getFullYear()}-${String(shareCertificates.length + 1).padStart(3, '0')}`,
    issuedDate: new Date(),
    shareRange: {
      from: nextShareNumber,
      to: nextShareNumber + certificateData.sharesCount - 1
    },
    status: 'Active',
    issuedBy: 'Current User'
  };
  
  shareCertificates.push(newCertificate);
  return newCertificate;
};

export const getShareConfig = () => ({ ...shareConfig });

export const updateShareConfig = (updates) => {
  shareConfig = { ...shareConfig, ...updates };
  return shareConfig;
};

// Analytics and Reports
export const getShareAnalytics = () => {
  const totalMembers = memberShares.filter(m => m.status === 'Active').length;
  const totalShares = memberShares.reduce((sum, m) => sum + m.currentShares, 0);
  const totalShareValue = totalShares * shareConfig.parValue;
  
  const currentMonthTransactions = shareTransactions.filter(t => {
    const transactionMonth = new Date(t.transactionDate).getMonth();
    const currentMonth = new Date().getMonth();
    return transactionMonth === currentMonth;
  });
  
  const purchaseTransactions = currentMonthTransactions.filter(t => t.transactionType === 'Purchase');
  const redemptionTransactions = currentMonthTransactions.filter(t => t.transactionType === 'Redemption');
  
  return {
    totalMembers,
    totalShares,
    totalShareValue,
    averageSharesPerMember: totalMembers > 0 ? totalShares / totalMembers : 0,
    monthlyPurchases: purchaseTransactions.reduce((sum, t) => sum + t.sharesCount, 0),
    monthlyRedemptions: redemptionTransactions.reduce((sum, t) => sum + t.sharesCount, 0),
    monthlyNetGrowth: purchaseTransactions.reduce((sum, t) => sum + t.sharesCount, 0) - redemptionTransactions.reduce((sum, t) => sum + t.sharesCount, 0)
  };
};

// Aliases for backward compatibility
export const processShareTransaction = addShareTransaction;
export const calculateBonusShares = allocateBonusShares;
export const processBonusAllocation = allocateBonusShares;
export const generateCertificate = issueShareCertificate;
export const processDividendPayment = declareDividend;

// Additional function for updating certificates
export const updateCertificate = (id, updates) => {
  const index = shareCertificates.findIndex(cert => cert.id === id);
  if (index !== -1) {
    shareCertificates[index] = { ...shareCertificates[index], ...updates };
    return shareCertificates[index];
  }
  return null;
};