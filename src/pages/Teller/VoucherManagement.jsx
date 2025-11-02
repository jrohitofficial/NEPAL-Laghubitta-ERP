import React, { useState, useRef, useMemo } from 'react';
import { FiFileText, FiCheck, FiX, FiEdit, FiPlus } from 'react-icons/fi';
import DataTable from '../../components/common/DataTable';
import ExportButtons from '../../components/common/ExportButtons';
import Modal from '../../components/common/Modal';
import { getVouchers, addVoucher, updateVoucherStatus } from '../../data/tellerData';
import { formatCurrency, formatDate } from '../../utils/formatters';
import toast from 'react-hot-toast';

const VoucherManagement = () => {
  const pageRef = useRef();
  const [vouchers, setVouchers] = useState(getVouchers());
  const [showModal, setShowModal] = useState(false);
  const [filterStatus, setFilterStatus] = useState('');
  const [filterType, setFilterType] = useState('');
  const [form, setForm] = useState({
    type: 'Payment',
    payee: '',
    receivedFrom: '',
    amount: '',
    particulars: '',
    glCode: '',
    preparedBy: 'Current User'
  });

  const filteredVouchers = useMemo(() => {
    let filtered = vouchers;
    if (filterStatus) {
      filtered = filtered.filter(v => v.status === filterStatus);
    }
    if (filterType) {
      filtered = filtered.filter(v => v.type === filterType);
    }
    return filtered;
  }, [vouchers, filterStatus, filterType]);

  const columns = useMemo(() => ([
    { key: 'voucherNumber', label: 'Voucher No.', sortable: true },
    { key: 'type', label: 'Type', render: (value) => (
      <span className={`badge ${value === 'Payment' ? 'badge-warning' : 'badge-success'}`}>
        {value}
      </span>
    )},
    { key: 'date', label: 'Date', render: (value) => formatDate(value) },
    { key: 'payee', label: 'Payee/Received From', render: (value, row) => 
      row.type === 'Payment' ? row.payee : row.receivedFrom
    },
    { key: 'amount', label: 'Amount', render: (value) => formatCurrency(value) },
    { key: 'particulars', label: 'Particulars' },
    { key: 'status', label: 'Status', render: (value) => (
      <span className={`badge badge-${
        value === 'Approved' ? 'success' : 
        value === 'Rejected' ? 'danger' : 'warning'
      }`}>
        {value}
      </span>
    )},
    { key: 'actions', label: 'Actions', render: (_v, row) => (
      <div className="action-buttons">
        {row.status === 'Pending' && (
          <>
            <button
              className="btn btn-sm btn-success"
              onClick={(e) => { e.stopPropagation(); approveVoucher(row.id); }}
              title="Approve"
            >
              <FiCheck />
            </button>
            <button
              className="btn btn-sm btn-danger"
              onClick={(e) => { e.stopPropagation(); rejectVoucher(row.id); }}
              title="Reject"
            >
              <FiX />
            </button>
          </>
        )}
        <button
          className="btn btn-sm btn-primary"
          onClick={(e) => { e.stopPropagation(); viewVoucher(row); }}
          title="View Details"
        >
          <FiEdit />
        </button>
      </div>
    )}
  ]), []);

  const exportData = filteredVouchers.map(v => ({
    'Voucher No': v.voucherNumber,
    Type: v.type,
    Date: formatDate(v.date),
    'Payee/Received From': v.type === 'Payment' ? v.payee : v.receivedFrom,
    Amount: v.amount,
    Particulars: v.particulars,
    'Prepared By': v.preparedBy,
    'Authorized By': v.authorizedBy || 'Pending',
    Status: v.status
  }));

  const exportColumns = [
    { header: 'Voucher No', dataKey: 'Voucher No' },
    { header: 'Type', dataKey: 'Type' },
    { header: 'Date', dataKey: 'Date' },
    { header: 'Payee/Received From', dataKey: 'Payee/Received From' },
    { header: 'Amount', dataKey: 'Amount' },
    { header: 'Particulars', dataKey: 'Particulars' },
    { header: 'Prepared By', dataKey: 'Prepared By' },
    { header: 'Authorized By', dataKey: 'Authorized By' },
    { header: 'Status', dataKey: 'Status' }
  ];

  const createVoucher = () => {
    if (!form.amount || !form.particulars) {
      toast.error('Please fill all required fields');
      return;
    }

    if (form.type === 'Payment' && !form.payee) {
      toast.error('Payee is required for payment vouchers');
      return;
    }

    if (form.type === 'Receipt' && !form.receivedFrom) {
      toast.error('Received From is required for receipt vouchers');
      return;
    }

    const newVoucher = {
      ...form,
      amount: parseFloat(form.amount),
      date: new Date(),
      preparedBy: 'Current User'
    };

    const created = addVoucher(newVoucher);
    setVouchers(getVouchers());
    setForm({
      type: 'Payment',
      payee: '',
      receivedFrom: '',
      amount: '',
      particulars: '',
      glCode: '',
      preparedBy: 'Current User'
    });
    setShowModal(false);
    toast.success(`Voucher ${created.voucherNumber} created successfully`);
  };

  const approveVoucher = (voucherId) => {
    updateVoucherStatus(voucherId, 'Approved', 'Current Manager');
    setVouchers(getVouchers());
    toast.success('Voucher approved successfully');
  };

  const rejectVoucher = (voucherId) => {
    updateVoucherStatus(voucherId, 'Rejected', 'Current Manager');
    setVouchers(getVouchers());
    toast.success('Voucher rejected');
  };

  const viewVoucher = (voucher) => {
    // In a real app, this would open a detailed view/edit modal
    toast.info(`Viewing voucher: ${voucher.voucherNumber}`);
  };

  const glCodes = [
    { code: '1001', name: 'Cash in Hand' },
    { code: '1002', name: 'Bank Balance' },
    { code: '2001', name: 'Accounts Payable' },
    { code: '3001', name: 'Share Capital' },
    { code: '4001', name: 'Interest Income' },
    { code: '5001', name: 'Office Expenses' },
    { code: '5002', name: 'Staff Salary' },
    { code: '5003', name: 'Rent Expense' }
  ];

  return (
    <div className="page" ref={pageRef}>
      <div className="page-header">
        <div>
          <h1>Voucher Management</h1>
          <p>Create and manage payment and receipt vouchers</p>
        </div>
        <ExportButtons 
          data={exportData} 
          columns={exportColumns} 
          filename="vouchers" 
          title="Voucher Management"
          elementRef={pageRef} 
        />
      </div>

      {/* Summary Stats */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon warning">
            <FiFileText />
          </div>
          <div className="stat-content">
            <h3>{vouchers.filter(v => v.status === 'Pending').length}</h3>
            <p>Pending Vouchers</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon success">
            <FiCheck />
          </div>
          <div className="stat-content">
            <h3>{vouchers.filter(v => v.status === 'Approved').length}</h3>
            <p>Approved Vouchers</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon primary">
            <FiFileText />
          </div>
          <div className="stat-content">
            <h3>{formatCurrency(vouchers.reduce((sum, v) => sum + v.amount, 0))}</h3>
            <p>Total Amount</p>
          </div>
        </div>
      </div>

      {/* Filters and Actions */}
      <div className="page-controls">
        <div className="filters">
          <select 
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>
          
          <select 
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
          >
            <option value="">All Types</option>
            <option value="Payment">Payment</option>
            <option value="Receipt">Receipt</option>
          </select>
        </div>
        
        <button 
          className="btn btn-primary"
          onClick={() => setShowModal(true)}
        >
          <FiPlus /> Create Voucher
        </button>
      </div>

      {/* Vouchers Table */}
      <div className="card">
        <div className="card-header">
          <h3>Vouchers</h3>
        </div>
        <DataTable data={filteredVouchers} columns={columns} itemsPerPage={15} />
      </div>

      {/* Create Voucher Modal */}
      <Modal 
        isOpen={showModal} 
        onClose={() => setShowModal(false)}
        title="Create Voucher"
      >
        <div className="form-grid">
          <div className="form-group">
            <label>Voucher Type</label>
            <select 
              value={form.type}
              onChange={(e) => setForm(prev => ({ ...prev, type: e.target.value }))}
            >
              <option value="Payment">Payment Voucher</option>
              <option value="Receipt">Receipt Voucher</option>
            </select>
          </div>

          <div className="form-group">
            <label>GL Account</label>
            <select 
              value={form.glCode}
              onChange={(e) => setForm(prev => ({ ...prev, glCode: e.target.value }))}
            >
              <option value="">Select GL Account</option>
              {glCodes.map(gl => (
                <option key={gl.code} value={gl.code}>
                  {gl.code} - {gl.name}
                </option>
              ))}
            </select>
          </div>

          {form.type === 'Payment' ? (
            <div className="form-group">
              <label>Pay To</label>
              <input 
                type="text"
                value={form.payee}
                onChange={(e) => setForm(prev => ({ ...prev, payee: e.target.value }))}
                placeholder="Payee name"
              />
            </div>
          ) : (
            <div className="form-group">
              <label>Received From</label>
              <input 
                type="text"
                value={form.receivedFrom}
                onChange={(e) => setForm(prev => ({ ...prev, receivedFrom: e.target.value }))}
                placeholder="Source of receipt"
              />
            </div>
          )}
          
          <div className="form-group">
            <label>Amount (रू)</label>
            <input 
              type="number"
              value={form.amount}
              onChange={(e) => setForm(prev => ({ ...prev, amount: e.target.value }))}
              placeholder="Voucher amount"
              min="0"
              step="0.01"
            />
          </div>
          
          <div className="form-group col-span-2">
            <label>Particulars</label>
            <textarea 
              value={form.particulars}
              onChange={(e) => setForm(prev => ({ ...prev, particulars: e.target.value }))}
              placeholder="Voucher description and details"
              rows="3"
            />
          </div>
        </div>
        
        <div className="modal-actions">
          <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
            Cancel
          </button>
          <button className="btn btn-primary" onClick={createVoucher}>
            <FiPlus /> Create Voucher
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default VoucherManagement;
