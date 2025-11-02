import React, { useState, useRef, useMemo } from 'react';
import { FiDollarSign, FiCheckCircle, FiAlertTriangle, FiLock } from 'react-icons/fi';
import DataTable from '../../components/common/DataTable';
import ExportButtons from '../../components/common/ExportButtons';
import Modal from '../../components/common/Modal';
import { getDailyClosing, createDailyClosing, getTellerMetrics } from '../../data/tellerData';
import { formatCurrency, formatDate } from '../../utils/formatters';
import toast from 'react-hot-toast';

const DailyClosing = () => {
  const pageRef = useRef();
  const [closingRecords, setClosingRecords] = useState(getDailyClosing());
  const [showClosingModal, setShowClosingModal] = useState(false);
  const [tellerMetrics] = useState(getTellerMetrics('TELL001'));
  const [denominationCount, setDenominationCount] = useState({
    '1000': 0,
    '500': 0,
    '100': 0,
    '50': 0,
    '20': 0,
    '10': 0,
    '5': 0,
    '2': 0,
    '1': 0
  });

  const denominations = [1000, 500, 100, 50, 20, 10, 5, 2, 1];

  const calculatePhysicalCash = () => {
    return denominations.reduce((total, denom) => {
      return total + (denom * (denominationCount[denom] || 0));
    }, 0);
  };

  const calculateVariance = () => {
    const systemBalance = 500000 + tellerMetrics.totalDeposits - tellerMetrics.totalWithdrawals;
    const physicalCash = calculatePhysicalCash();
    return physicalCash - systemBalance;
  };

  const columns = useMemo(() => ([
    { key: 'date', label: 'Date', render: (value) => formatDate(value) },
    { key: 'tellerCode', label: 'Teller' },
    { key: 'openingCash', label: 'Opening Cash', render: (value) => formatCurrency(value) },
    { key: 'totalDeposits', label: 'Total Deposits', render: (value) => formatCurrency(value) },
    { key: 'totalWithdrawals', label: 'Total Withdrawals', render: (value) => formatCurrency(value) },
    { key: 'closingCash', label: 'Closing Cash', render: (value) => formatCurrency(value) },
    { key: 'variance', label: 'Variance', render: (value) => (
      <span className={`badge ${value === 0 ? 'badge-success' : 'badge-warning'}`}>
        {formatCurrency(value)}
      </span>
    )},
    { key: 'status', label: 'Status', render: (value) => (
      <span className={`badge badge-${value === 'Balanced' ? 'success' : 'warning'}`}>
        {value}
      </span>
    )},
    { key: 'closedBy', label: 'Closed By' }
  ]), []);

  const exportData = closingRecords.map(record => ({
    Date: formatDate(record.date),
    Teller: record.tellerCode,
    'Opening Cash': record.openingCash,
    'Total Deposits': record.totalDeposits,
    'Total Withdrawals': record.totalWithdrawals,
    'Closing Cash': record.closingCash,
    Variance: record.variance,
    Status: record.status,
    'Closed By': record.closedBy
  }));

  const exportColumns = [
    { header: 'Date', dataKey: 'Date' },
    { header: 'Teller', dataKey: 'Teller' },
    { header: 'Opening Cash', dataKey: 'Opening Cash' },
    { header: 'Total Deposits', dataKey: 'Total Deposits' },
    { header: 'Total Withdrawals', dataKey: 'Total Withdrawals' },
    { header: 'Closing Cash', dataKey: 'Closing Cash' },
    { header: 'Variance', dataKey: 'Variance' },
    { header: 'Status', dataKey: 'Status' },
    { header: 'Closed By', dataKey: 'Closed By' }
  ];

  const handleDenominationChange = (denom, count) => {
    setDenominationCount(prev => ({
      ...prev,
      [denom]: parseInt(count) || 0
    }));
  };

  const performDailyClosing = () => {
    const physicalCash = calculatePhysicalCash();
    const systemBalance = 500000 + tellerMetrics.totalDeposits - tellerMetrics.totalWithdrawals;
    const variance = physicalCash - systemBalance;

    const closingData = {
      branchCode: 'BR001',
      tellerCode: 'TELL001',
      openingCash: 500000,
      totalDeposits: tellerMetrics.totalDeposits,
      totalWithdrawals: tellerMetrics.totalWithdrawals,
      totalTransfers: tellerMetrics.totalTransfers,
      closingCash: physicalCash,
      variance: variance,
      closedBy: 'Current User',
      denominationCount: { ...denominationCount }
    };

    const created = createDailyClosing(closingData);
    setClosingRecords(getDailyClosing());
    setShowClosingModal(false);
    
    if (variance === 0) {
      toast.success('Daily closing completed successfully - Cash balanced!');
    } else {
      toast.warning(`Daily closing completed with variance: ${formatCurrency(variance)}`);
    }
  };

  const todaysClosing = closingRecords.find(record => 
    formatDate(record.date) === formatDate(new Date())
  );

  return (
    <div className="page" ref={pageRef}>
      <div className="page-header">
        <div>
          <h1>Daily Closing</h1>
          <p>Perform end-of-day cash reconciliation</p>
        </div>
        <ExportButtons 
          data={exportData} 
          columns={exportColumns} 
          filename="daily-closing-records" 
          title="Daily Closing Records"
          elementRef={pageRef} 
        />
      </div>

      {/* Today's Summary */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon primary">
            <FiDollarSign />
          </div>
          <div className="stat-content">
            <h3>{formatCurrency(tellerMetrics.totalDeposits)}</h3>
            <p>Total Deposits</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon warning">
            <FiDollarSign />
          </div>
          <div className="stat-content">
            <h3>{formatCurrency(tellerMetrics.totalWithdrawals)}</h3>
            <p>Total Withdrawals</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon info">
            <FiDollarSign />
          </div>
          <div className="stat-content">
            <h3>{tellerMetrics.totalTransactions}</h3>
            <p>Total Transactions</p>
          </div>
        </div>
        <div className="stat-card">
          <div className={`stat-icon ${todaysClosing ? 'success' : 'warning'}`}>
            {todaysClosing ? <FiCheckCircle /> : <FiAlertTriangle />}
          </div>
          <div className="stat-content">
            <h3>{todaysClosing ? 'Completed' : 'Pending'}</h3>
            <p>Today's Closing</p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="page-actions">
        {!todaysClosing ? (
          <button 
            className="btn btn-primary"
            onClick={() => setShowClosingModal(true)}
          >
            <FiLock /> Start Daily Closing
          </button>
        ) : (
          <div className="alert alert-success">
            <FiCheckCircle />
            Daily closing has been completed for today.
          </div>
        )}
      </div>

      {/* Closing Records Table */}
      <div className="card">
        <div className="card-header">
          <h3>Closing History</h3>
        </div>
        <DataTable data={closingRecords} columns={columns} itemsPerPage={15} />
      </div>

      {/* Daily Closing Modal */}
      <Modal 
        isOpen={showClosingModal} 
        onClose={() => setShowClosingModal(false)}
        title="Daily Cash Closing"
      >
        <div className="closing-form">
          <div className="system-summary">
            <h4>System Summary</h4>
            <div className="summary-grid">
              <div className="summary-item">
                <span>Opening Balance:</span>
                <span>{formatCurrency(500000)}</span>
              </div>
              <div className="summary-item">
                <span>Total Deposits:</span>
                <span className="text-success">+{formatCurrency(tellerMetrics.totalDeposits)}</span>
              </div>
              <div className="summary-item">
                <span>Total Withdrawals:</span>
                <span className="text-warning">-{formatCurrency(tellerMetrics.totalWithdrawals)}</span>
              </div>
              <div className="summary-item total">
                <span>Expected Balance:</span>
                <span>{formatCurrency(500000 + tellerMetrics.totalDeposits - tellerMetrics.totalWithdrawals)}</span>
              </div>
            </div>
          </div>

          <div className="physical-count">
            <h4>Physical Cash Count</h4>
            <div className="denomination-form">
              {denominations.map(denom => (
                <div key={denom} className="denomination-row">
                  <span className="denom-label">रू {denom}</span>
                  <input 
                    type="number"
                    value={denominationCount[denom]}
                    onChange={(e) => handleDenominationChange(denom, e.target.value)}
                    placeholder="0"
                    min="0"
                  />
                  <span className="denom-total">
                    = {formatCurrency(denom * (denominationCount[denom] || 0))}
                  </span>
                </div>
              ))}
            </div>

            <div className="count-summary">
              <div className="summary-item">
                <span>Physical Cash Total:</span>
                <span>{formatCurrency(calculatePhysicalCash())}</span>
              </div>
              <div className="summary-item">
                <span>System Balance:</span>
                <span>{formatCurrency(500000 + tellerMetrics.totalDeposits - tellerMetrics.totalWithdrawals)}</span>
              </div>
              <div className={`summary-item ${calculateVariance() === 0 ? 'balanced' : 'variance'}`}>
                <span>Variance:</span>
                <span>{formatCurrency(calculateVariance())}</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="modal-actions">
          <button className="btn btn-secondary" onClick={() => setShowClosingModal(false)}>
            Cancel
          </button>
          <button 
            className={`btn ${calculateVariance() === 0 ? 'btn-success' : 'btn-warning'}`}
            onClick={performDailyClosing}
          >
            <FiLock /> Complete Closing
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default DailyClosing;
