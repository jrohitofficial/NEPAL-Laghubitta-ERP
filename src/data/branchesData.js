// Static data for branches
export const branchesData = [
  {
    id: 'BR001',
    name: 'Pokhara Main Branch',
    code: 'PMB001',
    address: 'Zenex Plaza, Street 3, New Road',
    district: 'Kaski',
    province: 'Gandaki',
    phone: '061-400427',
    email: 'pokhara@nmbmicrofinance.com',
    manager: 'Anand Pandey',
    establishedDate: '2012-07-15',
    status: 'Active',
    totalCustomers: 1250,
    totalSavings: 45000000,
    totalLoans: 125000000,
    employees: 25
  },
  {
    id: 'BR002',
    name: 'Kathmandu Branch',
    code: 'KTM001',
    address: 'Durbar Marg, Kathmandu',
    district: 'Kathmandu',
    province: 'Bagmati',
    phone: '01-4234567',
    email: 'kathmandu@nmbmicrofinance.com',
    manager: 'Krishna Dutta Bhattarai',
    establishedDate: '2013-09-20',
    status: 'Active',
    totalCustomers: 2100,
    totalSavings: 78000000,
    totalLoans: 215000000,
    employees: 42
  },
  {
    id: 'BR003',
    name: 'Chitwan Branch',
    code: 'CHT001',
    address: 'Narayanghat, Bharatpur',
    district: 'Chitwan',
    province: 'Bagmati',
    phone: '056-521234',
    email: 'chitwan@nmbmicrofinance.com',
    manager: 'Shyam Thapa',
    establishedDate: '2014-03-10',
    status: 'Active',
    totalCustomers: 980,
    totalSavings: 35000000,
    totalLoans: 98000000,
    employees: 18
  },
  {
    id: 'BR004',
    name: 'Butwal Branch',
    code: 'BTW001',
    address: 'Traffic Chowk, Butwal',
    district: 'Rupandehi',
    province: 'Lumbini',
    phone: '071-540123',
    email: 'butwal@nmbmicrofinance.com',
    manager: 'Prakash Rawal',
    establishedDate: '2015-11-05',
    status: 'Active',
    totalCustomers: 875,
    totalSavings: 28000000,
    totalLoans: 82000000,
    employees: 15
  },
  {
    id: 'BR005',
    name: 'Biratnagar Branch',
    code: 'BRT001',
    address: 'Main Road, Biratnagar',
    district: 'Morang',
    province: 'Koshi',
    phone: '021-532345',
    email: 'biratnagar@nmbmicrofinance.com',
    manager: 'Sajal Khadka',
    establishedDate: '2016-06-15',
    status: 'Active',
    totalCustomers: 1150,
    totalSavings: 42000000,
    totalLoans: 115000000,
    employees: 22
  }
];

export const getBranchById = (id) => branchesData.find(branch => branch.id === id);

export const getBranches = () => branchesData;

export const addBranch = (branch) => {
  const newBranch = {
    ...branch,
    id: `BR${String(branchesData.length + 1).padStart(3, '0')}`,
    totalCustomers: 0,
    totalSavings: 0,
    totalLoans: 0,
    employees: 0
  };
  branchesData.push(newBranch);
  return newBranch;
};

export const updateBranch = (id, updatedData) => {
  const index = branchesData.findIndex(branch => branch.id === id);
  if (index !== -1) {
    branchesData[index] = { ...branchesData[index], ...updatedData };
    return branchesData[index];
  }
  return null;
};

export const deleteBranch = (id) => {
  const index = branchesData.findIndex(branch => branch.id === id);
  if (index !== -1) {
    branchesData.splice(index, 1);
    return true;
  }
  return false;
};
