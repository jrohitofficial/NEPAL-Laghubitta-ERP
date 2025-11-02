import React, { useState, useRef, useMemo } from 'react';
import { FiPlus, FiMinus, FiDollarSign, FiUser, FiCreditCard } from 'react-icons/fi';
import DataTable from '../../components/common/DataTable';
import ExportButtons from '../../components/common/ExportButtons';
import Modal from '../../components/common/Modal';
import { getTellerTransactions, addTransaction, getCashDrawer, calculateDenominations } from '../../data/tellerData';
import { getCustomers } from '../../data/customerData';
import { getSavingsAccounts } from '../../data/savingsData';
import { formatCurrency, formatDate } from '../../utils/formatters';
import toast from 'react-hot-toast';

const DepositWithdraw = () => {
  const pageRef = useRef();
  const [transactions, setTransactions] = useState(getTellerTransactions());
  const [cashDrawer] = useState(getCashDrawer());
  const [showModal, setShowModal] = useState(false);
  const [transactionType, setTransactionType] = useState('Deposit');
  const [form, setForm] = useState({
    customerId: '',
    accountNumber: '',
    amount: '',
    narration: '',
    denomination: {}
  });

  const customers = getCustomers();
  const savingsAccounts = getSavingsAccounts();

  const columns = useMemo(() => ([
    { key: 'timestamp', label: 'Time', render: (value) => formatDate(value, 'HH:mm') },
    { key: 'type', label: 'Type', render: (value) => (
      <span className={`badge ${value === 'Deposit' ? 'badge-success' : 'badge-warning'}`}>
        {value}
      </span>
    )},
    { key: 'customerName', label: 'Customer' },
    { key: 'accountNumber', label: 'Account' },
    { key: 'amount', label: 'Amount', render: (value) => formatCurrency(value) },
    { key: 'narration', label: 'Narration' },
    { key: 'tellerName', label: 'Teller' },
    { key: 'status', label: 'Status', render: (value) => (
      <span className={`badge badge-${value === 'Completed' ? 'success' : 'warning'}`}>
        {value}
      </span>
    )}
  ]), []);

  const exportData = transactions.map(t => ({
    Time: formatDate(t.timestamp, 'HH:mm'),
    Type: t.type,
    Customer: t.customerName,
    Account: t.accountNumber,
    Amount: t.amount,
    Narration: t.narration,
    Teller: t.tellerName,
    Status: t.status
  }));

  const exportColumns = [
    { header: 'Time', dataKey: 'Time' },
    { header: 'Type', dataKey: 'Type' },
    { header: 'Customer', dataKey: 'Customer' },
    { header: 'Account', dataKey: 'Account' },
    { header: 'Amount', dataKey: 'Amount' },
    { header: 'Narration', dataKey: 'Narration' },
    { header: 'Teller', dataKey: 'Teller' },
    { header: 'Status', dataKey: 'Status' }
  ];

  const handleCustomerSelect = (customerId) => {
    const customer = customers.find(c => c.id === customerId);
    if (customer) {
      setForm(prev => ({ 
        ...prev, 
        customerId,
        accountNumber: customer.accountNumber || ''
      }));
    }
  };

  const handleAmountChange = (amount) => {
    setForm(prev => ({
      ...prev,
      amount,
      denomination: amount ? calculateDenominations(parseFloat(amount)) : {}
    }));
  };

  const processTransaction = () => {
    if (!form.customerId || !form.accountNumber || !form.amount) {
      toast.error('Please fill all required fields');
      return;
    }

    const customer = customers.find(c => c.id === form.customerId);
    const newTransaction = {
      type: transactionType,
      customerId: form.customerId,
      customerName: customer.name,
      accountNumber: form.accountNumber,
      amount: parseFloat(form.amount),
      denomination: form.denomination,
      tellerCode: 'TELL001',
      tellerName: 'Current User',
      branchCode: 'BR001',
      narration: form.narration || `${transactionType} transaction`
    };

    const processed = addTransaction(newTransaction);
    setTransactions(getTellerTransactions());
    setForm({ customerId: '', accountNumber: '', amount: '', narration: '', denomination: {} });
    setShowModal(false);
    toast.success(`${transactionType} processed successfully - ${processed.referenceNumber}`);
  };

  return (
    <div className="page" ref={pageRef}>
      <div className="page-header">
        <div>
          <h1>Deposit & Withdrawal</h1>
          <p>Process customer deposits and withdrawals</p>
        </div>
        <ExportButtons 
          data={exportData} 
          columns={exportColumns} 
          filename="deposit-withdraw-transactions" 
          title="Deposit & Withdrawal Transactions"
          elementRef={pageRef} 
        />
      </div>

      {/* Cash Drawer Status */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon success">
            <FiDollarSign />
          </div>
          <div className="stat-content">
            <h3>{formatCurrency(cashDrawer.currentBalance)}</h3>
            <p>Current Cash Balance</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon primary">
            <FiPlus />
          </div>
          <div className="stat-content">
            <h3>{formatCurrency(cashDrawer.totalDeposits)}</h3>
            <p>Today's Deposits</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon warning">
            <FiMinus />
          </div>
          <div className="stat-content">
            <h3>{formatCurrency(cashDrawer.totalWithdrawals)}</h3>
            <p>Today's Withdrawals</p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="page-actions">
        <button 
          className="btn btn-success"
          onClick={() => { setTransactionType('Deposit'); setShowModal(true); }}
        >
          <FiPlus /> Process Deposit
        </button>
        <button 
          className="btn btn-warning"
          onClick={() => { setTransactionType('Withdrawal'); setShowModal(true); }}
        >
          <FiMinus /> Process Withdrawal
        </button>
      </div>

      {/* Transactions Table */}
      <div className="card">
        <div className="card-header">
          <h3>Today's Transactions</h3>
        </div>
        <DataTable data={transactions} columns={columns} itemsPerPage={15} />
      </div>

      {/* Transaction Modal */}
      <Modal 
        isOpen={showModal} 
        onClose={() => setShowModal(false)}
        title={`Process ${transactionType}`}
      >
        <div className="form-grid">
          <div className="form-group">
            <label>Customer</label>
            <select 
              value={form.customerId}
              onChange={(e) => handleCustomerSelect(e.target.value)}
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
            <label>Account Number</label>
            <input 
              type="text"
              value={form.accountNumber}
              onChange={(e) => setForm(prev => ({ ...prev, accountNumber: e.target.value }))}
              placeholder="Account number"
            />
          </div>
          
          <div className="form-group">
            <label>Amount (रू)</label>
            <input 
              type="number"
              value={form.amount}
              onChange={(e) => handleAmountChange(e.target.value)}
              placeholder="Enter amount"
              min="0"
              step="0.01"
            />
          </div>
          
          <div className="form-group col-span-2">
            <label>Narration</label>
            <textarea 
              value={form.narration}
              onChange={(e) => setForm(prev => ({ ...prev, narration: e.target.value }))}
              placeholder="Transaction description"
              rows="2"
            />
          </div>

          {/* Denomination Breakdown */}
          {Object.keys(form.denomination).length > 0 && (
            <div className="col-span-2">
              <h4>Denomination Breakdown</h4>
              <div className="denomination-grid">
                {Object.entries(form.denomination).map(([denom, count]) => (
                  <div key={denom} className="denomination-item">
                    <span>रू {denom}</span>
                    <span>× {count}</span>
                    <span>= {formatCurrency(denom * count)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        
        <div className="modal-actions">
          <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
            Cancel
          </button>
          <button 
            className={`btn ${transactionType === 'Deposit' ? 'btn-success' : 'btn-warning'}`}
            onClick={processTransaction}
          >
            {transactionType === 'Deposit' ? <FiPlus /> : <FiMinus />}
            Process {transactionType}
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default DepositWithdraw;
