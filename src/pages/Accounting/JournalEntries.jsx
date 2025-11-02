import React, { useMemo, useRef, useState } from 'react';
import { FiPlus } from 'react-icons/fi';
import DataTable from '../../components/common/DataTable';
import ExportButtons from '../../components/common/ExportButtons';
import { getJournals, getAccounts, addJournal } from '../../data/accountingData';
import { formatDate, formatCurrency } from '../../utils/helpers';
import toast from 'react-hot-toast';

const emptyLine = { accountId: '1000', debit: 0, credit: 0, memo: '' };

const JournalEntries = () => {
  const pageRef = useRef();
  const [journals, setJournals] = useState(getJournals());
  const accounts = getAccounts();

  const [form, setForm] = useState({
    id: `JV-${String(journals.length + 1).padStart(3,'0')}`,
    date: new Date().toISOString().slice(0,10),
    voucherNo: `JV-${String(journals.length + 1).padStart(3,'0')}`,
    description: '',
    lines: [{ ...emptyLine }, { ...emptyLine }]
  });

  const columns = useMemo(() => ([
    { key: 'voucherNo', label: 'Voucher No', sortable: true },
    { key: 'date', label: 'Date', sortable: true, render: (v) => formatDate(v) },
    { key: 'description', label: 'Description', sortable: false },
    { key: 'debit', label: 'Total Debit', sortable: true, render: (_v, row) => {
      const t = row.lines.reduce((s,l)=>s+Number(l.debit||0),0); return <span className="amount">{formatCurrency(t)}</span>;
    } },
    { key: 'credit', label: 'Total Credit', sortable: true, render: (_v, row) => {
      const t = row.lines.reduce((s,l)=>s+Number(l.credit||0),0); return <span className="amount">{formatCurrency(t)}</span>;
    } },
  ]), []);

  const isBalanced = (lines) => {
    const d = lines.reduce((s,l)=>s+Number(l.debit||0),0);
    const c = lines.reduce((s,l)=>s+Number(l.credit||0),0);
    return Math.abs(d - c) < 0.001;
  };

  const addLine = () => setForm(f => ({ ...f, lines: [...f.lines, { ...emptyLine }] }));
  const updateLine = (i, patch) => setForm(f => ({ ...f, lines: f.lines.map((l,idx)=> idx===i ? { ...l, ...patch } : l) }));
  const removeLine = (i) => setForm(f => ({ ...f, lines: f.lines.filter((_,idx)=> idx!==i) }));

  const submit = () => {
    if (!isBalanced(form.lines)) { toast.error('Entry not balanced. Debits must equal credits.'); return; }
    if (!form.description) { toast.error('Description required'); return; }
    addJournal(form);
    setJournals(getJournals());
    toast.success('Journal posted');
    setForm({
      id: `JV-${String(getJournals().length + 1).padStart(3,'0')}`,
      date: new Date().toISOString().slice(0,10),
      voucherNo: `JV-${String(getJournals().length + 1).padStart(3,'0')}`,
      description: '',
      lines: [{ ...emptyLine }, { ...emptyLine }]
    });
  };

  const exportData = journals.map(j => ({
    'Voucher No': j.voucherNo,
    'Date': formatDate(j.date),
    'Description': j.description,
    'Debit': j.lines.reduce((s,l)=>s+Number(l.debit||0),0),
    'Credit': j.lines.reduce((s,l)=>s+Number(l.credit||0),0)
  }));
  const exportColumns = [
    { header: 'Voucher No', dataKey: 'Voucher No' },
    { header: 'Date', dataKey: 'Date' },
    { header: 'Description', dataKey: 'Description' },
    { header: 'Debit', dataKey: 'Debit' },
    { header: 'Credit', dataKey: 'Credit' },
  ];

  return (
    <div className="page" ref={pageRef}>
      <div className="page-header">
        <div>
          <h1>Journal Entries</h1>
          <p>Record double-entry journals for GL</p>
        </div>
        <ExportButtons data={exportData} columns={exportColumns} filename="journal-entries" title="Journal Entries" elementRef={pageRef} />
      </div>

      <div className="card">
        <div className="card-header"><h3><FiPlus /> New Journal</h3></div>
        <div className="card-body">
          <div className="form-grid">
            <div className="form-group"><label>Date</label><input type="date" value={form.date} onChange={e=>setForm({ ...form, date: e.target.value })} /></div>
            <div className="form-group"><label>Voucher No</label><input value={form.voucherNo} onChange={e=>setForm({ ...form, voucherNo: e.target.value })} /></div>
            <div className="form-group full-width"><label>Description</label><input value={form.description} onChange={e=>setForm({ ...form, description: e.target.value })} /></div>
          </div>
          <div className="table-responsive">
            <table className="data-table">
              <thead>
                <tr><th style={{minWidth:200}}>Account</th><th>Debit</th><th>Credit</th><th>Memo</th><th></th></tr>
              </thead>
              <tbody>
                {form.lines.map((l,i)=> (
                  <tr key={i}>
                    <td>
                      <select value={l.accountId} onChange={e=>updateLine(i,{ accountId:e.target.value })}>
                        {accounts.map(a=> <option key={a.code} value={a.code}>{a.code} - {a.name}</option>)}
                      </select>
                    </td>
                    <td><input type="number" value={l.debit} onChange={e=>updateLine(i,{ debit:Number(e.target.value||0), credit:0 })} /></td>
                    <td><input type="number" value={l.credit} onChange={e=>updateLine(i,{ credit:Number(e.target.value||0), debit:0 })} /></td>
                    <td><input value={l.memo} onChange={e=>updateLine(i,{ memo:e.target.value })} /></td>
                    <td><button className="btn btn-sm" onClick={()=>removeLine(i)}>Remove</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="form-actions">
            <button className="btn" onClick={addLine}>Add Line</button>
            <button className="btn btn-primary" onClick={submit}><FiPlus /> Post Journal</button>
          </div>
        </div>
      </div>

      <div className="card">
        <DataTable data={journals} columns={columns} itemsPerPage={10} />
      </div>
    </div>
  );
};

export default JournalEntries;
