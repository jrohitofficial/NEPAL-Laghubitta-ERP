import React, { useMemo, useRef, useState } from 'react';
import { FiPlus, FiTrash2 } from 'react-icons/fi';
import DataTable from '../../components/common/DataTable';
import ExportButtons from '../../components/common/ExportButtons';
import { getAccounts, addAccount, deleteAccount } from '../../data/accountingData';
import toast from 'react-hot-toast';

const ChartOfAccounts = () => {
  const pageRef = useRef();
  const [accounts, setAccounts] = useState(getAccounts());
  const [form, setForm] = useState({ code: '', name: '', type: 'Asset' });

  const columns = useMemo(() => ([
    { key: 'code', label: 'Code', sortable: true },
    { key: 'name', label: 'Account Name', sortable: true },
    { key: 'type', label: 'Type', sortable: true },
    {
      key: 'actions', label: 'Actions', render: (_v, row) => (
        <button
          className="btn btn-sm btn-secondary"
          onClick={(e) => { e.stopPropagation(); deleteAccount(row.code); setAccounts(getAccounts()); toast.success('Account deleted'); }}
        >
          <FiTrash2 /> Delete
        </button>
      )
    }
  ]), []);

  const exportData = accounts.map(a => ({ Code: a.code, Name: a.name, Type: a.type }));
  const exportColumns = [
    { header: 'Code', dataKey: 'Code' },
    { header: 'Name', dataKey: 'Name' },
    { header: 'Type', dataKey: 'Type' }
  ];

  const add = () => {
    if (!form.code || !form.name) { toast.error('Code and Name are required'); return; }
    addAccount(form);
    setAccounts(getAccounts());
    setForm({ code: '', name: '', type: 'Asset' });
    toast.success('Account added');
  };

  return (
    <div className="page" ref={pageRef}>
      <div className="page-header">
        <div>
          <h1>Chart of Accounts</h1>
          <p>Define and manage accounts for General Ledger</p>
        </div>
        <ExportButtons data={exportData} columns={exportColumns} filename="chart-of-accounts" title="Chart of Accounts" elementRef={pageRef} />
      </div>

      <div className="card">
        <div className="card-header"><h3><FiPlus /> Add Account</h3></div>
        <div className="card-body form-grid">
          <div className="form-group"><label>Code</label><input value={form.code} onChange={e=>setForm({ ...form, code: e.target.value })} /></div>
          <div className="form-group"><label>Name</label><input value={form.name} onChange={e=>setForm({ ...form, name: e.target.value })} /></div>
          <div className="form-group">
            <label>Type</label>
            <select value={form.type} onChange={e=>setForm({ ...form, type: e.target.value })}>
              {['Asset','Liability','Equity','Income','Expense'].map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div className="form-actions"><button className="btn btn-primary" onClick={add}><FiPlus /> Add Account</button></div>
        </div>
      </div>

      <div className="card">
        <DataTable data={accounts} columns={columns} itemsPerPage={10} />
      </div>
    </div>
  );
};

export default ChartOfAccounts;
