import React, { useMemo, useRef } from 'react';
import ExportButtons from '../../components/common/ExportButtons';
import { profitAndLoss } from '../../data/accountingData';
import { formatCurrency } from '../../utils/helpers';

const ProfitLoss = () => {
  const pageRef = useRef();
  const pl = useMemo(() => profitAndLoss(), []);
  const exportData = [{ Income: pl.income, Expense: pl.expense, Net: pl.net }];
  const exportColumns = [
    { header: 'Income', dataKey: 'Income' },
    { header: 'Expense', dataKey: 'Expense' },
    { header: 'Net', dataKey: 'Net' }
  ];

  return (
    <div className="page" ref={pageRef}>
      <div className="page-header">
        <div>
          <h1>Profit & Loss</h1>
          <p>Current period income vs expenses</p>
        </div>
        <ExportButtons data={exportData} columns={exportColumns} filename="profit-loss" title="Profit & Loss" elementRef={pageRef} />
      </div>
      <div className="stats-grid">
        <div className="stat-card"><h4>Total Income</h4><div className="stat-value">{formatCurrency(pl.income)}</div></div>
        <div className="stat-card"><h4>Total Expense</h4><div className="stat-value">{formatCurrency(pl.expense)}</div></div>
        <div className="stat-card"><h4>Net Profit</h4><div className="stat-value">{formatCurrency(pl.net)}</div></div>
      </div>
    </div>
  );
};

export default ProfitLoss;
