// Branch data for Nepal Microfinance ERP

export const branches = [
  { id: 'BR001', name: 'केन्द्रीय शाखा', nameEn: 'Central Branch', city: 'Kathmandu', address: 'Kathmandu, Nepal', contact: '+977-1-4412345' },
  { id: 'BR002', name: 'ललितपुर शाखा', nameEn: 'Lalitpur Branch', city: 'Lalitpur', address: 'Lalitpur, Nepal', contact: '+977-1-5523456' },
  { id: 'BR003', name: 'पोखरा शाखा', nameEn: 'Pokhara Branch', city: 'Pokhara', address: 'Pokhara, Nepal', contact: '+977-61-123456' },
  { id: 'BR004', name: 'चितवन शाखा', nameEn: 'Chitwan Branch', city: 'Bharatpur', address: 'Bharatpur, Nepal', contact: '+977-56-234567' },
  { id: 'BR005', name: 'बुटवल शाखा', nameEn: 'Butwal Branch', city: 'Butwal', address: 'Butwal, Nepal', contact: '+977-71-345678' }
];

export const getBranches = () => branches;

export const getBranchById = (id) => branches.find(b => b.id === id);

export const getBranchByName = (name) => branches.find(b => b.name === name || b.nameEn === name);

export const addBranch = (branch) => {
  const newBranch = { id: `BR${String(branches.length + 1).padStart(3,'0')}`, ...branch };
  branches.push(newBranch);
  return newBranch;
};

export const updateBranch = (id, updates) => {
  const idx = branches.findIndex(b => b.id === id);
  if (idx === -1) return null;
  branches[idx] = { ...branches[idx], ...updates };
  return branches[idx];
};

export const removeBranch = (id) => {
  const idx = branches.findIndex(b => b.id === id);
  if (idx === -1) return null;
  return branches.splice(idx, 1)[0];
};