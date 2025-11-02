// Simple in-memory accounting data and helpers

// Chart of Accounts
// type: 'Asset' | 'Liability' | 'Equity' | 'Income' | 'Expense'
let accounts = [
  { id: '1000', code: '1000', name: 'Cash on Hand', type: 'Asset' },
  { id: '1010', code: '1010', name: 'Bank - NMB', type: 'Asset' },
  { id: '1200', code: '1200', name: 'Loans Receivable', type: 'Asset' },
  { id: '2000', code: '2000', name: 'Customer Deposits', type: 'Liability' },
  { id: '2100', code: '2100', name: 'Accounts Payable', type: 'Liability' },
  { id: '3000', code: '3000', name: 'Equity', type: 'Equity' },
  { id: '4000', code: '4000', name: 'Interest Income', type: 'Income' },
  { id: '4100', code: '4100', name: 'Fee Income', type: 'Income' },
  { id: '5000', code: '5000', name: 'Salaries Expense', type: 'Expense' },
  { id: '5100', code: '5100', name: 'Rent Expense', type: 'Expense' }
];

// Journal entries
// { id, date, voucherNo, description, lines: [{ accountId, debit, credit, memo }] }
let journals = [
  {
    id: 'JV-001',
    date: '2025-10-01',
    voucherNo: 'JV-001',
    description: 'Opening balances',
    lines: [
      { accountId: '1000', debit: 100000, credit: 0, memo: 'Cash' },
      { accountId: '1010', debit: 250000, credit: 0, memo: 'Bank' },
      { accountId: '3000', debit: 0, credit: 350000, memo: 'Equity' }
    ]
  },
  {
    id: 'JV-002',
    date: '2025-10-10',
    voucherNo: 'JV-002',
    description: 'Interest income received',
    lines: [
      { accountId: '1010', debit: 50000, credit: 0, memo: 'Bank' },
      { accountId: '4000', debit: 0, credit: 50000, memo: 'Interest Income' }
    ]
  },
  {
    id: 'JV-003',
    date: '2025-10-15',
    voucherNo: 'JV-003',
    description: 'Salary paid',
    lines: [
      { accountId: '5000', debit: 40000, credit: 0, memo: 'Salary expense' },
      { accountId: '1000', debit: 0, credit: 40000, memo: 'Cash' }
    ]
  }
];

export const getAccounts = () => accounts;
export const addAccount = (acc) => { const a = { ...acc, id: acc.code }; accounts = [...accounts, a]; return a; };
export const updateAccount = (code, patch) => { accounts = accounts.map(a => a.code === code ? { ...a, ...patch } : a); };
export const deleteAccount = (code) => { accounts = accounts.filter(a => a.code !== code); };

export const getJournals = () => journals;
export const addJournal = (jv) => { journals = [jv, ...journals]; return jv; };

export const getAccountById = (id) => accounts.find(a => a.id === id || a.code === id);

// Compute balances per account from journals
export const computeLedgerBalances = () => {
  const map = new Map();
  accounts.forEach(a => map.set(a.code, { account: a, debit: 0, credit: 0 }));
  journals.forEach(j => j.lines.forEach(l => {
    const key = getAccountById(l.accountId)?.code;
    if (!key) return;
    const rec = map.get(key) || { account: getAccountById(l.accountId), debit: 0, credit: 0 };
    rec.debit += Number(l.debit || 0);
    rec.credit += Number(l.credit || 0);
    map.set(key, rec);
  }));
  return Array.from(map.values());
};

export const trialBalance = () => {
  const rows = computeLedgerBalances().map(r => ({
    code: r.account.code,
    name: r.account.name,
    type: r.account.type,
    debit: Math.max(0, r.debit - r.credit),
    credit: Math.max(0, r.credit - r.debit)
  }));
  const totals = rows.reduce((t, r) => ({ debit: t.debit + r.debit, credit: t.credit + r.credit }), { debit: 0, credit: 0 });
  return { rows, totals };
};

export const profitAndLoss = () => {
  const { rows } = trialBalance();
  const income = rows.filter(r => r.type === 'Income').reduce((s, r) => s + r.credit - r.debit, 0);
  const expense = rows.filter(r => r.type === 'Expense').reduce((s, r) => s + r.debit - r.credit, 0);
  const net = income - expense;
  return { income, expense, net };
};

export const balanceSheet = () => {
  const { rows } = trialBalance();
  const assets = rows.filter(r => r.type === 'Asset').reduce((s, r) => s + r.debit - r.credit, 0);
  const liabilities = rows.filter(r => r.type === 'Liability').reduce((s, r) => s + r.credit - r.debit, 0);
  const equity = rows.filter(r => r.type === 'Equity').reduce((s, r) => s + r.credit - r.debit, 0);
  // Include current period profit in equity
  const pl = profitAndLoss();
  const equityWithPL = equity + pl.net;
  return { assets, liabilities, equity: equityWithPL };
};

export const cashTransactions = () => {
  const cashCodes = ['1000', '1010'];
  const rows = [];
  journals.forEach(j => j.lines.forEach(l => {
    const acc = getAccountById(l.accountId);
    if (acc && cashCodes.includes(acc.code)) {
      rows.push({ date: j.date, voucherNo: j.voucherNo, account: acc.name, debit: l.debit, credit: l.credit, memo: l.memo });
    }
  }));
  return rows.sort((a,b) => a.date.localeCompare(b.date));
};
