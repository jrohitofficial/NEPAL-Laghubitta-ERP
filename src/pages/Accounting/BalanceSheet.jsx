import React, { useMemo, useRef } from 'react';
import ExportButtons from '../../components/common/ExportButtons';
import { balanceSheet } from '../../data/accountingData';
import { formatCurrency } from '../../utils/helpers';

const BalanceSheet = () => {
  const pageRef = useRef();
  const bs = useMemo(() => balanceSheet(), []);
  const exportData = [{ Assets: bs.assets, Liabilities: bs.liabilities, Equity: bs.equity }];
  const exportColumns = [
    { header: 'Assets', dataKey: 'Assets' },
    { header: 'Liabilities', dataKey: 'Liabilities' },
    { header: 'Equity', dataKey: 'Equity' }
  ];

  return (
    <div className="page" ref={pageRef}>
      <div className="page-header">
        <div>
          <h1>Balance Sheet</h1>
          <p>Financial position summary</p>
        </div>
        <ExportButtons data={exportData} columns={exportColumns} filename="balance-sheet" title="Balance Sheet" elementRef={pageRef} />
      </div>

      <div className="stats-grid">
        <div className="stat-card"><h4>Total Assets</h4><div className="stat-value">{formatCurrency(bs.assets)}</div></div>
        <div className="stat-card"><h4>Total Liabilities</h4><div className="stat-value">{formatCurrency(bs.liabilities)}</div></div>
        <div className="stat-card"><h4>Total Equity</h4><div className="stat-value">{formatCurrency(bs.equity)}</div></div>
      </div>
    </div>
  );
};

export default BalanceSheet;
