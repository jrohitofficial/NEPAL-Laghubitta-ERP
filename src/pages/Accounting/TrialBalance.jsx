import React, { useMemo, useRef } from 'react';
import ExportButtons from '../../components/common/ExportButtons';
import { trialBalance } from '../../data/accountingData';
import { formatCurrency } from '../../utils/helpers';

const TrialBalance = () => {
  const pageRef = useRef();
  const tb = useMemo(() => trialBalance(), []);

  const exportData = tb.rows.map(r => ({ Code: r.code, Name: r.name, Type: r.type, Debit: r.debit, Credit: r.credit }));
  const exportColumns = [
    { header: 'Code', dataKey: 'Code' },
    { header: 'Name', dataKey: 'Name' },
    { header: 'Type', dataKey: 'Type' },
    { header: 'Debit', dataKey: 'Debit' },
    { header: 'Credit', dataKey: 'Credit' }
  ];

  return (
    <div className="page" ref={pageRef}>
      <div className="page-header">
        <div>
          <h1>Trial Balance</h1>
          <p>Debits and credits summary</p>
        </div>
        <ExportButtons data={exportData} columns={exportColumns} filename="trial-balance" title="Trial Balance" elementRef={pageRef} />
      </div>

      <div className="card">
        <div className="table-responsive">
          <table className="data-table">
            <thead>
              <tr><th>Code</th><th>Name</th><th>Type</th><th>Debit</th><th>Credit</th></tr>
            </thead>
            <tbody>
              {tb.rows.map(r => (
                <tr key={r.code}>
                  <td>{r.code}</td>
                  <td>{r.name}</td>
                  <td>{r.type}</td>
                  <td className="amount">{formatCurrency(r.debit)}</td>
                  <td className="amount">{formatCurrency(r.credit)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <th colSpan={3}>Totals</th>
                <th className="amount">{formatCurrency(tb.totals.debit)}</th>
                <th className="amount">{formatCurrency(tb.totals.credit)}</th>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
};

export default TrialBalance;
