import React, { useState, useRef, useMemo } from 'react';
import { FiShoppingCart, FiRefreshCw, FiDollarSign, FiTrendingUp, FiFileText, FiPlus } from 'react-icons/fi';
import DataTable from '../../components/common/DataTable';
import ExportButtons from '../../components/common/ExportButtons';
import Modal from '../../components/common/Modal';
import { getShareTransactions, processShareTransaction } from '../../data/shareData';
import { formatCurrency, formatDate } from '../../utils/formatters';
import toast from 'react-hot-toast';

const PurchaseRedemption = () => {
  const pageRef = useRef();
  const [transactions, setTransactions] = useState(getShareTransactions());
  const [showModal, setShowModal] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [form, setForm] = useState({
    memberId: '',
    memberName: '',
    transactionType: 'purchase',
    shares: '',
    amount: '',
    paymentMethod: 'Cash',
    narration: '',
    approvedBy: 'System User'
  });

  const totalPurchases = transactions
    .filter(t => t.transactionType === 'Purchase')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const totalRedemptions = transactions
    .filter(t => t.transactionType === 'Redemption')
    .reduce((sum, t) => sum + t.amount, 0);

  const monthlyTransactions = transactions
    .filter(t => new Date(t.transactionDate).getMonth() === new Date().getMonth())
    .length;

  const columns = useMemo(() => ([
    { key: 'transactionId', label: 'Transaction ID', sortable: true },
    { key: 'memberId', label: 'Member ID', sortable: true },
    { key: 'memberName', label: 'Member Name', sortable: true },
    { key: 'transactionType', label: 'Type', render: (value) => (
      <span className={`badge badge-${value === 'Purchase' ? 'success' : 'warning'}`}>
        {value}
      </span>
    )},
    { key: 'shares', label: 'Shares', sortable: true },
    { key: 'amount', label: 'Amount', render: (value) => formatCurrency(value) },
    { key: 'transactionDate', label: 'Date', render: (value) => formatDate(value) },
    { key: 'status', label: 'Status', render: (value) => (
      <span className={`badge badge-${
        value === 'Completed' ? 'success' : 
        value === 'Pending' ? 'warning' : 'danger'
      }`}>
        {value}
      </span>
    )},
    { key: 'actions', label: 'Actions', render: (_v, row) => (
      <button
        className="btn btn-sm btn-primary"
        onClick={(e) => { e.stopPropagation(); viewTransaction(row); }}
        title="View Details"
      >
        <FiFileText />
      </button>
    )}
  ]), []);

  const exportData = transactions.map(t => ({
    'Transaction ID': t.transactionId,
    'Member ID': t.memberId,
    'Member Name': t.memberName,
    'Transaction Type': t.transactionType,
    'Number of Shares': t.shares,
    'Amount (रू)': t.amount,
    'Rate per Share': formatCurrency(t.ratePerShare),
    'Transaction Date': formatDate(t.transactionDate),
    'Payment Method': t.paymentMethod,
    'Status': t.status,
    'Approved By': t.approvedBy,
    'Narration': t.narration
  }));

  const exportColumns = [
    { header: 'Transaction ID', dataKey: 'Transaction ID' },
    { header: 'Member ID', dataKey: 'Member ID' },
    { header: 'Member Name', dataKey: 'Member Name' },
    { header: 'Transaction Type', dataKey: 'Transaction Type' },
    { header: 'Number of Shares', dataKey: 'Number of Shares' },
    { header: 'Amount (रू)', dataKey: 'Amount (रू)' },
    { header: 'Rate per Share', dataKey: 'Rate per Share' },
    { header: 'Transaction Date', dataKey: 'Transaction Date' },
    { header: 'Payment Method', dataKey: 'Payment Method' },
    { header: 'Status', dataKey: 'Status' },
    { header: 'Approved By', dataKey: 'Approved By' },
    { header: 'Narration', dataKey: 'Narration' }
  ];

  const addNewTransaction = () => {
    setForm({
      memberId: '',
      memberName: '',
      transactionType: 'purchase',
      shares: '',
      amount: '',
      paymentMethod: 'Cash',
      narration: '',
      approvedBy: 'System User'
    });
    setShowModal(true);
  };

  const viewTransaction = (transaction) => {
    setSelectedTransaction(transaction);
  };

  const handleSubmit = () => {
    if (!form.memberId || !form.memberName || !form.shares) {
      toast.error('Please fill all required fields');
      return;
    }

    const shareValue = parseInt(form.shares) * 100; // रू 100 per share
    
    const transaction = processShareTransaction({
      ...form,
      shares: parseInt(form.shares),
      amount: shareValue,
      ratePerShare: 100
    });

    if (transaction) {
      setTransactions(getShareTransactions());
      setShowModal(false);
      toast.success(`Share ${form.transactionType} processed successfully`);
    }
  };

  const handleSharesChange = (shares) => {
    setForm(prev => ({
      ...prev,
      shares,
      amount: (parseInt(shares) || 0) * 100
    }));
  };

  return (
    <div className="page" ref={pageRef}>
      <div className="page-header">
        <div>
          <h1>Share Purchase & Redemption</h1>
          <p>Process share transactions and manage member shareholdings</p>
        </div>
        <ExportButtons 
          data={exportData} 
          columns={exportColumns} 
          filename="share-transactions" 
          title="Share Purchase & Redemption Transactions"
          elementRef={pageRef} 
        />
      </div>

      {/* Analytics Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon success">
            <FiShoppingCart />
          </div>
          <div className="stat-content">
            <h3>{formatCurrency(totalPurchases)}</h3>
            <p>Total Purchases</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon warning">
            <FiRefreshCw />
          </div>
          <div className="stat-content">
            <h3>{formatCurrency(totalRedemptions)}</h3>
            <p>Total Redemptions</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon info">
            <FiDollarSign />
          </div>
          <div className="stat-content">
            <h3>{formatCurrency(totalPurchases - totalRedemptions)}</h3>
            <p>Net Share Capital</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon primary">
            <FiTrendingUp />
          </div>
          <div className="stat-content">
            <h3>{monthlyTransactions}</h3>
            <p>This Month Transactions</p>
          </div>
        </div>
      </div>

      {/* Action Button */}
      <div className="page-actions">
        <button 
          className="btn btn-primary"
          onClick={addNewTransaction}
        >
          <FiPlus /> New Transaction
        </button>
      </div>

      {/* Transactions Table */}
      <div className="card">
        <div className="card-header">
          <h3>Share Transactions</h3>
        </div>
        <DataTable data={transactions} columns={columns} itemsPerPage={15} />
      </div>

      {/* Transaction Form Modal */}
      <Modal 
        isOpen={showModal} 
        onClose={() => setShowModal(false)}
        title="New Share Transaction"
      >
        <div className="form-grid">
          <div className="form-group">
            <label>Member ID <span className="required">*</span></label>
            <input 
              type="text"
              value={form.memberId}
              onChange={(e) => setForm(prev => ({ ...prev, memberId: e.target.value }))}
              placeholder="Enter member ID"
            />
          </div>
          
          <div className="form-group">
            <label>Member Name <span className="required">*</span></label>
            <input 
              type="text"
              value={form.memberName}
              onChange={(e) => setForm(prev => ({ ...prev, memberName: e.target.value }))}
              placeholder="Enter member name"
            />
          </div>
          
          <div className="form-group">
            <label>Transaction Type <span className="required">*</span></label>
            <select 
              value={form.transactionType}
              onChange={(e) => setForm(prev => ({ ...prev, transactionType: e.target.value }))}
            >
              <option value="purchase">Purchase</option>
              <option value="redemption">Redemption</option>
            </select>
          </div>
          
          <div className="form-group">
            <label>Number of Shares <span className="required">*</span></label>
            <input 
              type="number"
              value={form.shares}
              onChange={(e) => handleSharesChange(e.target.value)}
              placeholder="Enter number of shares"
              min="1"
            />
          </div>
          
          <div className="form-group">
            <label>Amount (Auto-calculated)</label>
            <input 
              type="text"
              value={formatCurrency(form.amount)}
              disabled
              className="disabled"
            />
          </div>
          
          <div className="form-group">
            <label>Payment Method</label>
            <select 
              value={form.paymentMethod}
              onChange={(e) => setForm(prev => ({ ...prev, paymentMethod: e.target.value }))}
            >
              <option value="Cash">Cash</option>
              <option value="Bank Transfer">Bank Transfer</option>
              <option value="Cheque">Cheque</option>
              <option value="Mobile Banking">Mobile Banking</option>
            </select>
          </div>
          
          <div className="form-group col-span-2">
            <label>Narration</label>
            <textarea 
              value={form.narration}
              onChange={(e) => setForm(prev => ({ ...prev, narration: e.target.value }))}
              placeholder="Enter transaction details"
              rows={3}
            />
          </div>

          {form.shares && (
            <div className="col-span-2">
              <div className="transaction-summary">
                <h4>{form.transactionType === 'purchase' ? 'Purchase' : 'Redemption'} Summary</h4>
                <div className="summary-grid">
                  <div className="summary-item">
                    <span>Number of Shares:</span>
                    <span>{form.shares}</span>
                  </div>
                  <div className="summary-item">
                    <span>Rate per Share:</span>
                    <span>{formatCurrency(100)}</span>
                  </div>
                  <div className="summary-item">
                    <span>Total Amount:</span>
                    <span><strong>{formatCurrency(form.amount)}</strong></span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
        
        <div className="modal-actions">
          <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
            Cancel
          </button>
          <button className="btn btn-primary" onClick={handleSubmit}>
            <FiPlus /> Process Transaction
          </button>
        </div>
      </Modal>

      {/* Transaction Details Modal */}
      {selectedTransaction && (
        <Modal 
          isOpen={!!selectedTransaction} 
          onClose={() => setSelectedTransaction(null)}
          title="Transaction Details"
        >
          <div className="transaction-details">
            <div className="detail-grid">
              <div className="detail-item">
                <label>Transaction ID:</label>
                <span>{selectedTransaction.transactionId}</span>
              </div>
              <div className="detail-item">
                <label>Member ID:</label>
                <span>{selectedTransaction.memberId}</span>
              </div>
              <div className="detail-item">
                <label>Member Name:</label>
                <span>{selectedTransaction.memberName}</span>
              </div>
              <div className="detail-item">
                <label>Transaction Type:</label>
                <span className={`badge badge-${selectedTransaction.transactionType === 'Purchase' ? 'success' : 'warning'}`}>
                  {selectedTransaction.transactionType}
                </span>
              </div>
              <div className="detail-item">
                <label>Number of Shares:</label>
                <span>{selectedTransaction.shares}</span>
              </div>
              <div className="detail-item">
                <label>Rate per Share:</label>
                <span>{formatCurrency(selectedTransaction.ratePerShare)}</span>
              </div>
              <div className="detail-item">
                <label>Total Amount:</label>
                <span><strong>{formatCurrency(selectedTransaction.amount)}</strong></span>
              </div>
              <div className="detail-item">
                <label>Transaction Date:</label>
                <span>{formatDate(selectedTransaction.transactionDate)}</span>
              </div>
              <div className="detail-item">
                <label>Payment Method:</label>
                <span>{selectedTransaction.paymentMethod}</span>
              </div>
              <div className="detail-item">
                <label>Status:</label>
                <span className={`badge badge-${
                  selectedTransaction.status === 'Completed' ? 'success' : 
                  selectedTransaction.status === 'Pending' ? 'warning' : 'danger'
                }`}>
                  {selectedTransaction.status}
                </span>
              </div>
              <div className="detail-item">
                <label>Approved By:</label>
                <span>{selectedTransaction.approvedBy}</span>
              </div>
              <div className="detail-item col-span-2">
                <label>Narration:</label>
                <span>{selectedTransaction.narration || 'No description provided'}</span>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default PurchaseRedemption;
