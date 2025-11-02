import React, { useMemo, useRef, useState } from 'react';
import ExportButtons from '../../components/common/ExportButtons';
import { cashTransactions } from '../../data/accountingData';
import { formatCurrency, formatDate } from '../../utils/helpers';

const Reconciliation = () => {
  const pageRef = useRef();
  const [cleared, setCleared] = useState({});
  const rows = useMemo(() => cashTransactions().filter(r => r.account.includes('Bank')), []);

  const toggle = (i) => setCleared(c => ({ ...c, [i]: !c[i] }));
  const clearedTotal = Object.entries(cleared).reduce((s,[i,v]) => v ? s + (Number(rows[i].debit||0)-Number(rows[i].credit||0)) : s, 0);

  const exportData = rows.map((r,i) => ({ Date: formatDate(r.date), Voucher: r.voucherNo, Debit: r.debit, Credit: r.credit, Cleared: !!cleared[i] }));
  const exportColumns = [
    { header: 'Date', dataKey: 'Date' },
    { header: 'Voucher', dataKey: 'Voucher' },
    { header: 'Debit', dataKey: 'Debit' },
    { header: 'Credit', dataKey: 'Credit' },
    { header: 'Cleared', dataKey: 'Cleared' },
  ];

  return (
    <div className="page" ref={pageRef}>
      <div className="page-header">
        <div>
          <h1>Bank Reconciliation</h1>
          <p>Mark cleared items and compare with bank statement</p>
        </div>
        <ExportButtons data={exportData} columns={exportColumns} filename="bank-reconciliation" title="Bank Reconciliation" elementRef={pageRef} />
      </div>

      <div className="card">
        <div className="table-responsive">
          <table className="data-table">
            <thead>
              <tr><th>Cleared</th><th>Date</th><th>Voucher</th><th>Debit</th><th>Credit</th><th>Memo</th></tr>
            </thead>
            <tbody>
              {rows.map((r,i) => (
                <tr key={i}>
                  <td><input type="checkbox" checked={!!cleared[i]} onChange={()=>toggle(i)} /></td>
                  <td>{formatDate(r.date)}</td>
                  <td>{r.voucherNo}</td>
                  <td className="amount">{formatCurrency(r.debit)}</td>
                  <td className="amount">{formatCurrency(r.credit)}</td>
                  <td>{r.memo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card">
        <div className="card-body">
          <strong>Cleared difference:</strong> <span className="amount">{formatCurrency(clearedTotal)}</span>
        </div>
      </div>
    </div>
  );
};

export default Reconciliation;
