import React, { useState, useRef, useMemo } from 'react';
import { FiArrowRight, FiUsers, FiMapPin, FiDollarSign } from 'react-icons/fi';
import DataTable from '../../components/common/DataTable';
import ExportButtons from '../../components/common/ExportButtons';
import Modal from '../../components/common/Modal';
import { getTellerTransactions, addTransaction } from '../../data/tellerData';
import { getCustomers } from '../../data/customerData';
import { getBranches } from '../../data/branchData';
import { formatCurrency, formatDate } from '../../utils/formatters';
import toast from 'react-hot-toast';

const FundTransfer = () => {
  const pageRef = useRef();
  const [transactions, setTransactions] = useState(getTellerTransactions({ type: 'Transfer' }));
  const [showModal, setShowModal] = useState(false);
  const [transferType, setTransferType] = useState('Internal');
  const [form, setForm] = useState({
    fromCustomerId: '',
    fromAccount: '',
    toCustomerId: '',
    toAccount: '',
    toBranchCode: '',
    amount: '',
    narration: '',
    charges: 0
  });

  const customers = getCustomers();
  const branches = getBranches();

  const columns = useMemo(() => ([
    { key: 'timestamp', label: 'Time', render: (value) => formatDate(value, 'HH:mm') },
    { key: 'fromCustomerName', label: 'From Customer' },
    { key: 'fromAccount', label: 'From Account' },
    { key: 'toCustomerName', label: 'To Customer' },
    { key: 'toAccount', label: 'To Account' },
    { key: 'amount', label: 'Amount', render: (value) => formatCurrency(value) },
    { key: 'transferType', label: 'Type', render: (value) => (
      <span className={`badge ${value === 'Internal' ? 'badge-success' : 'badge-info'}`}>
        {value}
      </span>
    )},
    { key: 'status', label: 'Status', render: (value) => (
      <span className={`badge badge-${value === 'Completed' ? 'success' : 'warning'}`}>
        {value}
      </span>
    )}
  ]), []);

  const exportData = transactions.map(t => ({
    Time: formatDate(t.timestamp, 'HH:mm'),
    'From Customer': t.fromCustomerName,
    'From Account': t.fromAccount,
    'To Customer': t.toCustomerName,
    'To Account': t.toAccount,
    Amount: t.amount,
    Type: t.transferType,
    Status: t.status
  }));

  const exportColumns = [
    { header: 'Time', dataKey: 'Time' },
    { header: 'From Customer', dataKey: 'From Customer' },
    { header: 'From Account', dataKey: 'From Account' },
    { header: 'To Customer', dataKey: 'To Customer' },
    { header: 'To Account', dataKey: 'To Account' },
    { header: 'Amount', dataKey: 'Amount' },
    { header: 'Type', dataKey: 'Type' },
    { header: 'Status', dataKey: 'Status' }
  ];

  const handleFromCustomerSelect = (customerId) => {
    const customer = customers.find(c => c.id === customerId);
    if (customer) {
      setForm(prev => ({ 
        ...prev, 
        fromCustomerId: customerId,
        fromAccount: customer.accountNumber || ''
      }));
    }
  };

  const handleToCustomerSelect = (customerId) => {
    const customer = customers.find(c => c.id === customerId);
    if (customer) {
      setForm(prev => ({ 
        ...prev, 
        toCustomerId: customerId,
        toAccount: customer.accountNumber || ''
      }));
    }
  };

  const calculateCharges = (amount, type) => {
    if (type === 'Internal') return 0;
    if (amount <= 10000) return 50;
    if (amount <= 50000) return 100;
    return 200;
  };

  const processTransfer = () => {
    if (!form.fromCustomerId || !form.toCustomerId || !form.amount) {
      toast.error('Please fill all required fields');
      return;
    }

    if (form.fromCustomerId === form.toCustomerId) {
      toast.error('Cannot transfer to the same account');
      return;
    }

    const fromCustomer = customers.find(c => c.id === form.fromCustomerId);
    const toCustomer = customers.find(c => c.id === form.toCustomerId);
    const amount = parseFloat(form.amount);
    const charges = calculateCharges(amount, transferType);

    const newTransfer = {
      type: 'Transfer',
      fromCustomerId: form.fromCustomerId,
      fromCustomerName: fromCustomer.name,
      fromAccount: form.fromAccount,
      toCustomerId: form.toCustomerId,
      toCustomerName: toCustomer.name,
      toAccount: form.toAccount,
      amount: amount,
      charges: charges,
      tellerCode: 'TELL001',
      tellerName: 'Current User',
      branchCode: 'BR001',
      narration: form.narration || 'Fund transfer',
      transferType: transferType,
      toBranchCode: form.toBranchCode || 'BR001'
    };

    const processed = addTransaction(newTransfer);
    setTransactions(getTellerTransactions({ type: 'Transfer' }));
    setForm({
      fromCustomerId: '',
      fromAccount: '',
      toCustomerId: '',
      toAccount: '',
      toBranchCode: '',
      amount: '',
      narration: '',
      charges: 0
    });
    setShowModal(false);
    toast.success(`Transfer processed successfully - ${processed.referenceNumber}`);
  };

  const transferTypeOptions = [
    { value: 'Internal', label: 'Internal Transfer (Same Branch)' },
    { value: 'Inter-Branch', label: 'Inter-Branch Transfer' },
    { value: 'External', label: 'External Bank Transfer' }
  ];

  return (
    <div className="page" ref={pageRef}>
      <div className="page-header">
        <div>
          <h1>Fund Transfer</h1>
          <p>Transfer funds between accounts and branches</p>
        </div>
        <ExportButtons 
          data={exportData} 
          columns={exportColumns} 
          filename="fund-transfers" 
          title="Fund Transfer Transactions"
          elementRef={pageRef} 
        />
      </div>

      {/* Transfer Summary */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon success">
            <FiArrowRight />
          </div>
          <div className="stat-content">
            <h3>{transactions.length}</h3>
            <p>Today's Transfers</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon primary">
            <FiDollarSign />
          </div>
          <div className="stat-content">
            <h3>{formatCurrency(transactions.reduce((sum, t) => sum + t.amount, 0))}</h3>
            <p>Total Amount Transferred</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon info">
            <FiUsers />
          </div>
          <div className="stat-content">
            <h3>{new Set(transactions.map(t => t.fromCustomerId)).size}</h3>
            <p>Unique Customers</p>
          </div>
        </div>
      </div>

      {/* Action Button */}
      <div className="page-actions">
        <button 
          className="btn btn-primary"
          onClick={() => setShowModal(true)}
        >
          <FiArrowRight /> New Transfer
        </button>
      </div>

      {/* Transfers Table */}
      <div className="card">
        <div className="card-header">
          <h3>Transfer History</h3>
        </div>
        <DataTable data={transactions} columns={columns} itemsPerPage={15} />
      </div>

      {/* Transfer Modal */}
      <Modal 
        isOpen={showModal} 
        onClose={() => setShowModal(false)}
        title="Process Fund Transfer"
      >
        <div className="form-grid">
          <div className="form-group col-span-2">
            <label>Transfer Type</label>
            <select 
              value={transferType}
              onChange={(e) => setTransferType(e.target.value)}
            >
              {transferTypeOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* From Account */}
          <div className="form-group">
            <label>From Customer</label>
            <select 
              value={form.fromCustomerId}
              onChange={(e) => handleFromCustomerSelect(e.target.value)}
            >
              <option value="">Select Customer</option>
              {customers.map(customer => (
                <option key={customer.id} value={customer.id}>
                  {customer.name} - {customer.citizenshipNumber}
                </option>
              ))}
            </select>
          </div>
          
          <div className="form-group">
            <label>From Account</label>
            <input 
              type="text"
              value={form.fromAccount}
              onChange={(e) => setForm(prev => ({ ...prev, fromAccount: e.target.value }))}
              placeholder="From account number"
            />
          </div>

          {/* To Account */}
          <div className="form-group">
            <label>To Customer</label>
            <select 
              value={form.toCustomerId}
              onChange={(e) => handleToCustomerSelect(e.target.value)}
            >
              <option value="">Select Customer</option>
              {customers.map(customer => (
                <option key={customer.id} value={customer.id}>
                  {customer.name} - {customer.citizenshipNumber}
                </option>
              ))}
            </select>
          </div>
          
          <div className="form-group">
            <label>To Account</label>
            <input 
              type="text"
              value={form.toAccount}
              onChange={(e) => setForm(prev => ({ ...prev, toAccount: e.target.value }))}
              placeholder="To account number"
            />
          </div>

          {transferType === 'Inter-Branch' && (
            <div className="form-group">
              <label>To Branch</label>
              <select 
                value={form.toBranchCode}
                onChange={(e) => setForm(prev => ({ ...prev, toBranchCode: e.target.value }))}
              >
                <option value="">Select Branch</option>
                {branches.map(branch => (
                  <option key={branch.code} value={branch.code}>
                    {branch.name} - {branch.code}
                  </option>
                ))}
              </select>
            </div>
          )}
          
          <div className="form-group">
            <label>Amount (रू)</label>
            <input 
              type="number"
              value={form.amount}
              onChange={(e) => setForm(prev => ({ 
                ...prev, 
                amount: e.target.value,
                charges: calculateCharges(parseFloat(e.target.value) || 0, transferType)
              }))}
              placeholder="Transfer amount"
              min="0"
              step="0.01"
            />
          </div>
          
          <div className="form-group col-span-2">
            <label>Narration</label>
            <textarea 
              value={form.narration}
              onChange={(e) => setForm(prev => ({ ...prev, narration: e.target.value }))}
              placeholder="Transfer description"
              rows="2"
            />
          </div>

          {/* Charges Display */}
          {form.charges > 0 && (
            <div className="col-span-2 transfer-summary">
              <div className="summary-item">
                <span>Transfer Amount:</span>
                <span>{formatCurrency(parseFloat(form.amount) || 0)}</span>
              </div>
              <div className="summary-item">
                <span>Transfer Charges:</span>
                <span>{formatCurrency(form.charges)}</span>
              </div>
              <div className="summary-item total">
                <span>Total Debit:</span>
                <span>{formatCurrency((parseFloat(form.amount) || 0) + form.charges)}</span>
              </div>
            </div>
          )}
        </div>
        
        <div className="modal-actions">
          <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
            Cancel
          </button>
          <button className="btn btn-primary" onClick={processTransfer}>
            <FiArrowRight /> Process Transfer
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default FundTransfer;
