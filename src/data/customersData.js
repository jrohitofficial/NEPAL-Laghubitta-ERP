// Static data for customers
export const customersData = [
  {
    id: 'CUS001',
    customerId: 'NMB20230001',
    firstName: 'Ram',
    lastName: 'Bahadur',
    dateOfBirth: '1985-05-15',
    gender: 'Male',
    phone: '9841234567',
    email: 'ram.bahadur@example.com',
    address: 'Lakeside, Pokhara-6',
    district: 'Kaski',
    province: 'Gandaki',
    citizenshipNo: '12-01-75-00123',
    panNo: '123456789',
    occupation: 'Business',
    monthlyIncome: 50000,
    branchId: 'BR001',
    branchName: 'Pokhara Main Branch',
    accountType: 'Savings',
    accountStatus: 'Active',
    kycStatus: 'Verified',
    registrationDate: '2023-01-15',
    totalSavings: 250000,
    totalLoans: 500000,
    creditScore: 750
  },
  {
    id: 'CUS002',
    customerId: 'NMB20230002',
    firstName: 'Sita',
    lastName: 'Sharma',
    dateOfBirth: '1990-08-20',
    gender: 'Female',
    phone: '9851234567',
    email: 'sita.sharma@example.com',
    address: 'Newroad, Pokhara-8',
    district: 'Kaski',
    province: 'Gandaki',
    citizenshipNo: '12-01-75-00234',
    panNo: '234567890',
    occupation: 'Service',
    monthlyIncome: 35000,
    branchId: 'BR001',
    branchName: 'Pokhara Main Branch',
    accountType: 'Savings',
    accountStatus: 'Active',
    kycStatus: 'Verified',
    registrationDate: '2023-02-20',
    totalSavings: 180000,
    totalLoans: 0,
    creditScore: 720
  },
  {
    id: 'CUS003',
    customerId: 'NMB20230003',
    firstName: 'Hari',
    lastName: 'Prasad',
    dateOfBirth: '1982-03-10',
    gender: 'Male',
    phone: '9861234567',
    email: 'hari.prasad@example.com',
    address: 'Thamel, Kathmandu',
    district: 'Kathmandu',
    province: 'Bagmati',
    citizenshipNo: '01-01-65-00456',
    panNo: '345678901',
    occupation: 'Agriculture',
    monthlyIncome: 25000,
    branchId: 'BR002',
    branchName: 'Kathmandu Branch',
    accountType: 'Current',
    accountStatus: 'Active',
    kycStatus: 'Verified',
    registrationDate: '2023-03-10',
    totalSavings: 125000,
    totalLoans: 300000,
    creditScore: 680
  },
  {
    id: 'CUS004',
    customerId: 'NMB20230004',
    firstName: 'Maya',
    lastName: 'Tamang',
    dateOfBirth: '1995-11-25',
    gender: 'Female',
    phone: '9871234567',
    email: 'maya.tamang@example.com',
    address: 'Bharatpur-10, Chitwan',
    district: 'Chitwan',
    province: 'Bagmati',
    citizenshipNo: '03-02-77-00789',
    panNo: '456789012',
    occupation: 'Teacher',
    monthlyIncome: 40000,
    branchId: 'BR003',
    branchName: 'Chitwan Branch',
    accountType: 'Savings',
    accountStatus: 'Active',
    kycStatus: 'Verified',
    registrationDate: '2023-04-15',
    totalSavings: 320000,
    totalLoans: 200000,
    creditScore: 730
  },
  {
    id: 'CUS005',
    customerId: 'NMB20230005',
    firstName: 'Krishna',
    lastName: 'Adhikari',
    dateOfBirth: '1988-07-08',
    gender: 'Male',
    phone: '9881234567',
    email: 'krishna.adhikari@example.com',
    address: 'Butwal-5, Rupandehi',
    district: 'Rupandehi',
    province: 'Lumbini',
    citizenshipNo: '04-03-70-01234',
    panNo: '567890123',
    occupation: 'Business',
    monthlyIncome: 60000,
    branchId: 'BR004',
    branchName: 'Butwal Branch',
    accountType: 'Current',
    accountStatus: 'Active',
    kycStatus: 'Verified',
    registrationDate: '2023-05-20',
    totalSavings: 450000,
    totalLoans: 800000,
    creditScore: 780
  }
];

export const getCustomerById = (id) => customersData.find(customer => customer.id === id);

export const getCustomers = () => customersData;

export const addCustomer = (customer) => {
  const newCustomer = {
    ...customer,
    id: `CUS${String(customersData.length + 1).padStart(3, '0')}`,
    customerId: `NMB2023${String(customersData.length + 1).padStart(4, '0')}`,
    registrationDate: new Date().toISOString().split('T')[0],
    totalSavings: 0,
    totalLoans: 0,
    creditScore: 650
  };
  customersData.push(newCustomer);
  return newCustomer;
};

export const updateCustomer = (id, updatedData) => {
  const index = customersData.findIndex(customer => customer.id === id);
  if (index !== -1) {
    customersData[index] = { ...customersData[index], ...updatedData };
    return customersData[index];
  }
  return null;
};

export const deleteCustomer = (id) => {
  const index = customersData.findIndex(customer => customer.id === id);
  if (index !== -1) {
    customersData.splice(index, 1);
    return true;
  }
  return false;
};
