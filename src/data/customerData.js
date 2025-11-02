// Customer Data for Nepal Microfinance ERP System

import { v4 as uuidv4 } from 'uuid';

// Mock customer data for Nepal microfinance
export const customersData = [
  {
    id: "CUST001",
    memberId: "MEM-00001",
    name: "राम बहादुर श्रेष्ठ",
    nameEn: "Ram Bahadur Shrestha",
    phone: "+977-9841234567",
    email: "ram.shrestha@email.com",
    citizenshipNo: "12-34-56-78901",
    address: {
      ward: 5,
      municipality: "काठमाडौं महानगरपालिका",
      district: "काठमाडौं",
      province: "बागमती प्रदेश"
    },
    accountType: "Savings",
    accountNumber: "SAV001234567890",
    balance: 156750.25,
    status: "Active",
    joinDate: "2022-03-15",
    lastTransaction: "2024-01-15",
    kycStatus: "Verified",
    riskRating: "Low",
    occupation: "किसान",
    monthlyIncome: 45000,
    guarantor: "श्याम प्रसाद न्यौपाने",
    branch: "केन्द्रीय शाखा",
    loanHistory: true,
    currentLoan: false
  },
  {
    id: "CUST002",
    memberId: "MEM-00002",
    name: "सीता देवी पौडेल",
    nameEn: "Sita Devi Paudel",
    phone: "+977-9856789012",
    email: "sita.paudel@email.com",
    citizenshipNo: "23-45-67-89012",
    address: {
      ward: 12,
      municipality: "ललितपुर उपमहानगरपालिका",
      district: "ललितपुर",
      province: "बागमती प्रदेश"
    },
    accountType: "Current",
    accountNumber: "CUR002345678901",
    balance: 89250.75,
    status: "Active",
    joinDate: "2021-08-22",
    lastTransaction: "2024-01-14",
    kycStatus: "Verified",
    riskRating: "Medium",
    occupation: "व्यापारी",
    monthlyIncome: 75000,
    guarantor: "गोपाल सिंह थापा",
    branch: "ललितपुर शाखा",
    loanHistory: true,
    currentLoan: true
  },
  {
    id: "CUST003",
    memberId: "MEM-00003",
    name: "अर्जुन गुरुङ",
    nameEn: "Arjun Gurung",
    phone: "+977-9812345678",
    email: "arjun.gurung@email.com",
    citizenshipNo: "34-56-78-90123",
    address: {
      ward: 8,
      municipality: "पोखरा महानगरपालिका",
      district: "कास्की",
      province: "गण्डकी प्रदेश"
    },
    accountType: "Savings",
    accountNumber: "SAV003456789012",
    balance: 234500.00,
    status: "Active",
    joinDate: "2020-11-10",
    lastTransaction: "2024-01-13",
    kycStatus: "Verified",
    riskRating: "Low",
    occupation: "होटल व्यवसाय",
    monthlyIncome: 125000,
    guarantor: "माया गुरुङ",
    branch: "पोखरा शाखा",
    loanHistory: false,
    currentLoan: false
  },
  {
    id: "CUST004",
    memberId: "MEM-00004",
    name: "कमला खड्का",
    nameEn: "Kamala Khadka",
    phone: "+977-9823456789",
    email: "kamala.khadka@email.com",
    citizenshipNo: "45-67-89-01234",
    address: {
      ward: 3,
      municipality: "भरतपुर महानगरपालिका",
      district: "चितवन",
      province: "बागमती प्रदेश"
    },
    accountType: "Recurring Deposit",
    accountNumber: "RD004567890123",
    balance: 67890.50,
    status: "Active",
    joinDate: "2023-01-05",
    lastTransaction: "2024-01-12",
    kycStatus: "Pending",
    riskRating: "High",
    occupation: "सामुदायिक कार्यकर्ता",
    monthlyIncome: 35000,
    guarantor: "बिष्णु खड्का",
    branch: "चितवन शाखा",
    loanHistory: true,
    currentLoan: true
  },
  {
    id: "CUST005",
    memberId: "MEM-00005",
    name: "दिपक तामाङ",
    nameEn: "Dipak Tamang",
    phone: "+977-9834567890",
    email: "dipak.tamang@email.com",
    citizenshipNo: "56-78-90-12345",
    address: {
      ward: 15,
      municipality: "काठमाडौं महानगरपालिका",
      district: "काठमाडौं",
      province: "बागमती प्रदेश"
    },
    accountType: "Fixed Deposit",
    accountNumber: "FD005678901234",
    balance: 500000.00,
    status: "Active",
    joinDate: "2019-06-18",
    lastTransaction: "2024-01-11",
    kycStatus: "Verified",
    riskRating: "Low",
    occupation: "रेमिट्यान्स व्यापार",
    monthlyIncome: 180000,
    guarantor: "लक्ष्मी तामाङ",
    branch: "तामेल शाखा",
    loanHistory: true,
    currentLoan: false
  },
  {
    id: "CUST006",
    memberId: "MEM-00006",
    name: "रेशमा शर्मा",
    nameEn: "Reshma Sharma",
    phone: "+977-9845678901",
    email: "reshma.sharma@email.com",
    citizenshipNo: "67-89-01-23456",
    address: {
      ward: 7,
      municipality: "बुटवल उपमहानगरपालिका",
      district: "रुपन्देही",
      province: "लुम्बिनी प्रदेश"
    },
    accountType: "Savings",
    accountNumber: "SAV006789012345",
    balance: 112340.80,
    status: "Inactive",
    joinDate: "2022-09-30",
    lastTransaction: "2023-11-25",
    kycStatus: "Verified",
    riskRating: "Medium",
    occupation: "शिक्षिका",
    monthlyIncome: 52000,
    guarantor: "राजेश शर्मा",
    branch: "बुटवल शाखा",
    loanHistory: false,
    currentLoan: false
  }
];

// Customer categories
export const customerCategories = [
  {
    id: 1,
    name: "व्यक्तिगत ग्राहक",
    nameEn: "Individual Customer",
    description: "व्यक्तिगत बचत र ऋण खाता"
  },
  {
    id: 2,
    name: "व्यापारिक ग्राहक",
    nameEn: "Business Customer", 
    description: "व्यापारिक खाता र व्यापारिक ऋण"
  },
  {
    id: 3,
    name: "समुदायिक संस्था",
    nameEn: "Community Organization",
    description: "समुदायिक संस्थाको खाता"
  },
  {
    id: 4,
    name: "सहकारी संस्था",
    nameEn: "Cooperative Organization",
    description: "सहकारी संस्थाको खाता"
  }
];

// Customer account types
export const accountTypes = [
  {
    id: "SAV",
    name: "बचत खाता",
    nameEn: "Savings Account",
    interestRate: 8.5,
    minBalance: 1000,
    description: "नियमित बचत खाता"
  },
  {
    id: "CUR", 
    name: "चल्ती खाता",
    nameEn: "Current Account",
    interestRate: 0,
    minBalance: 5000,
    description: "व्यापारिक चल्ती खाता"
  },
  {
    id: "FD",
    name: "मुद्दती निक्षेप",
    nameEn: "Fixed Deposit",
    interestRate: 12.5,
    minBalance: 25000,
    description: "निश्चित अवधिको मुद्दती निक्षेप"
  },
  {
    id: "RD",
    name: "आवर्ती निक्षेप", 
    nameEn: "Recurring Deposit",
    interestRate: 11.0,
    minBalance: 1000,
    description: "मासिक आवर्ती निक्षेप योजना"
  }
];

// Utility functions
export const getCustomers = () => {
  return customersData;
};

export const getCustomerById = (customerId) => {
  return customersData.find(customer => customer.id === customerId);
};

export const getCustomerByMemberId = (memberId) => {
  return customersData.find(customer => customer.memberId === memberId);
};

export const getCustomerByAccountNumber = (accountNumber) => {
  return customersData.find(customer => customer.accountNumber === accountNumber);
};

export const getCustomersByStatus = (status) => {
  return customersData.filter(customer => customer.status.toLowerCase() === status.toLowerCase());
};

export const getCustomersByBranch = (branch) => {
  return customersData.filter(customer => customer.branch === branch);
};

export const getActiveCustomers = () => {
  return customersData.filter(customer => customer.status === "Active");
};

export const getCustomersWithLoans = () => {
  return customersData.filter(customer => customer.currentLoan === true);
};

export const searchCustomers = (searchTerm) => {
  const term = searchTerm.toLowerCase();
  return customersData.filter(customer => 
    customer.name.toLowerCase().includes(term) ||
    customer.nameEn.toLowerCase().includes(term) ||
    customer.memberId.toLowerCase().includes(term) ||
    customer.accountNumber.toLowerCase().includes(term) ||
    customer.phone.includes(term) ||
    customer.citizenshipNo.includes(term)
  );
};

export const getCustomerStatistics = () => {
  const total = customersData.length;
  const active = customersData.filter(c => c.status === "Active").length;
  const inactive = customersData.filter(c => c.status === "Inactive").length;
  const withLoans = customersData.filter(c => c.currentLoan === true).length;
  const kycVerified = customersData.filter(c => c.kycStatus === "Verified").length;
  
  const totalBalance = customersData.reduce((sum, c) => sum + c.balance, 0);
  const avgBalance = totalBalance / total;

  return {
    total,
    active,
    inactive,
    withLoans,
    kycVerified,
    kycPending: total - kycVerified,
    totalBalance,
    avgBalance,
    activePercentage: (active / total) * 100,
    loanPercentage: (withLoans / total) * 100
  };
};

export const addNewCustomer = (customerData) => {
  const newCustomer = {
    id: `CUST${String(customersData.length + 1).padStart(3, '0')}`,
    memberId: `MEM-${String(customersData.length + 1).padStart(5, '0')}`,
    ...customerData,
    joinDate: new Date().toISOString().split('T')[0],
    status: "Active",
    kycStatus: "Pending",
    balance: customerData.initialDeposit || 0
  };
  
  customersData.push(newCustomer);
  return newCustomer;
};

export const updateCustomer = (customerId, updates) => {
  const index = customersData.findIndex(customer => customer.id === customerId);
  if (index !== -1) {
    customersData[index] = { ...customersData[index], ...updates };
    return customersData[index];
  }
  return null;
};

export const deleteCustomer = (customerId) => {
  const index = customersData.findIndex(customer => customer.id === customerId);
  if (index !== -1) {
    return customersData.splice(index, 1)[0];
  }
  return null;
};

// Generate customer report data
export const generateCustomerReport = (filters = {}) => {
  let filteredData = customersData;
  
  if (filters.status) {
    filteredData = filteredData.filter(c => c.status === filters.status);
  }
  
  if (filters.branch) {
    filteredData = filteredData.filter(c => c.branch === filters.branch);
  }
  
  if (filters.accountType) {
    filteredData = filteredData.filter(c => c.accountType === filters.accountType);
  }
  
  if (filters.dateFrom) {
    filteredData = filteredData.filter(c => new Date(c.joinDate) >= new Date(filters.dateFrom));
  }
  
  if (filters.dateTo) {
    filteredData = filteredData.filter(c => new Date(c.joinDate) <= new Date(filters.dateTo));
  }

  return {
    customers: filteredData,
    summary: {
      totalCustomers: filteredData.length,
      totalBalance: filteredData.reduce((sum, c) => sum + c.balance, 0),
      averageBalance: filteredData.length > 0 ? filteredData.reduce((sum, c) => sum + c.balance, 0) / filteredData.length : 0,
      activeCustomers: filteredData.filter(c => c.status === "Active").length,
      customersWithLoans: filteredData.filter(c => c.currentLoan === true).length
    }
  };
};