import React, { useMemo, useRef } from 'react';
import ExportButtons from '../../components/common/ExportButtons';
import { cashTransactions } from '../../data/accountingData';
import { formatCurrency, formatDate } from '../../utils/helpers';

const Cashbook = () => {
  const pageRef = useRef();
  const rows = useMemo(() => cashTransactions(), []);

  const exportData = rows.map(r => ({ Date: formatDate(r.date), Voucher: r.voucherNo, Account: r.account, Debit: r.debit, Credit: r.credit, Memo: r.memo }));
  const exportColumns = [
    { header: 'Date', dataKey: 'Date' },
    { header: 'Voucher', dataKey: 'Voucher' },
    { header: 'Account', dataKey: 'Account' },
    { header: 'Debit', dataKey: 'Debit' },
    { header: 'Credit', dataKey: 'Credit' },
    { header: 'Memo', dataKey: 'Memo' },
  ];

  let running = 0;

  return (
    <div className="page" ref={pageRef}>
      <div className="page-header">
        <div>
          <h1>Cashbook / Daybook</h1>
          <p>Cash and bank movement</p>
        </div>
        <ExportButtons data={exportData} columns={exportColumns} filename="cashbook" title="Cashbook" elementRef={pageRef} />
      </div>

      <div className="card">
        <div className="table-responsive">
          <table className="data-table">
            <thead>
              <tr><th>Date</th><th>Voucher</th><th>Account</th><th>Debit</th><th>Credit</th><th>Balance</th><th>Memo</th></tr>
            </thead>
            <tbody>
              {rows.map((r,i) => {
                running += (Number(r.debit||0) - Number(r.credit||0));
                return (
                  <tr key={i}>
                    <td>{formatDate(r.date)}</td>
                    <td>{r.voucherNo}</td>
                    <td>{r.account}</td>
                    <td className="amount">{formatCurrency(r.debit)}</td>
                    <td className="amount">{formatCurrency(r.credit)}</td>
                    <td className="amount">{formatCurrency(running)}</td>
                    <td>{r.memo}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Cashbook;
