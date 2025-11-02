import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiPlus, FiEye, FiEdit2, FiTrash2, FiFilter } from 'react-icons/fi';
import DataTable from '../../components/common/DataTable';
import ExportButtons from '../../components/common/ExportButtons';
import Modal from '../../components/common/Modal';
import { getSavings, deleteSavings } from '../../data/savingsData';
import { getCustomerById } from '../../data/customersData';
import { formatCurrency, formatDate } from '../../utils/helpers';
import toast from 'react-hot-toast';

const SavingsList = () => {
  const navigate = useNavigate();
  const tableRef = useRef();
  const [savings, setSavings] = useState(getSavings());
  const [selectedSaving, setSelectedSaving] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [filters, setFilters] = useState({
    accountType: 'all',
    status: 'all'
  });

  const accountTypes = [...new Set(savings.map(s => s.accountType))];

  const filteredSavings = savings.filter(saving => {
    if (filters.accountType !== 'all' && saving.accountType !== filters.accountType) return false;
    if (filters.status !== 'all' && saving.status !== filters.status) return false;
    return true;
  });

  const handleDelete = () => {
    if (selectedSaving) {
      deleteSavings(selectedSaving.id);
      setSavings(getSavings());
      toast.success('Savings account deleted successfully');
      setShowDeleteModal(false);
      setSelectedSaving(null);
    }
  };

  const columns = [
    { key: 'accountNumber', label: 'Account Number', sortable: true },
    { 
      key: 'customerId', 
      label: 'Customer Name', 
      sortable: true,
      render: (value) => {
        const customer = getCustomerById(value);
        return customer ? `${customer.firstName} ${customer.lastName}` : 'N/A';
      }
    },
    { key: 'accountType', label: 'Account Type', sortable: true },
    {
      key: 'balance',
      label: 'Balance',
      sortable: true,
      render: (value) => formatCurrency(value)
    },
    {
      key: 'interestRate',
      label: 'Interest Rate',
      sortable: true,
      render: (value) => `${value}%`
    },
    {
      key: 'openDate',
      label: 'Open Date',
      sortable: true,
      render: (value) => formatDate(value)
    },
    {
      key: 'status',
      label: 'Status',
      render: (value) => (
        <span className={`badge badge-${value === 'Active' ? 'success' : value === 'Matured' ? 'info' : 'danger'}`}>
          {value}
        </span>
      )
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (_, saving) => (
        <div className="action-buttons">
          <button
            className="btn-icon btn-info"
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/savings/${saving.id}`);
            }}
            title="View Details"
          >
            <FiEye />
          </button>
          <button
            className="btn-icon btn-warning"
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/savings/edit/${saving.id}`);
            }}
            title="Edit Account"
          >
            <FiEdit2 />
          </button>
          <button
            className="btn-icon btn-danger"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedSaving(saving);
              setShowDeleteModal(true);
            }}
            title="Delete Account"
          >
            <FiTrash2 />
          </button>
        </div>
      )
    }
  ];

  const exportData = filteredSavings.map(saving => {
    const customer = getCustomerById(saving.customerId);
    return {
      'Account Number': saving.accountNumber,
      'Customer Name': customer ? `${customer.firstName} ${customer.lastName}` : 'N/A',
      'Account Type': saving.accountType,
      'Balance': formatCurrency(saving.balance),
      'Interest Rate': `${saving.interestRate}%`,
      'Open Date': formatDate(saving.openDate),
      'Maturity Date': saving.maturityDate ? formatDate(saving.maturityDate) : 'N/A',
      'Total Deposits': formatCurrency(saving.totalDeposits),
      'Total Withdrawals': formatCurrency(saving.totalWithdrawals),
      'Interest Earned': formatCurrency(saving.interestEarned),
      'Status': saving.status
    };
  });

  const exportColumns = [
    { header: 'Account Number', dataKey: 'Account Number' },
    { header: 'Customer Name', dataKey: 'Customer Name' },
    { header: 'Account Type', dataKey: 'Account Type' },
    { header: 'Balance', dataKey: 'Balance' },
    { header: 'Interest Rate', dataKey: 'Interest Rate' },
    { header: 'Status', dataKey: 'Status' }
  ];

  return (
    <div className="savings-list" ref={tableRef}>
      <div className="page-header">
        <div>
          <h1>Savings Management</h1>
          <p>Manage all savings accounts and deposits</p>
        </div>
        <div className="header-actions no-print">
          <button className="btn btn-primary" onClick={() => navigate('/savings/new')}>
            <FiPlus /> Add New Account
          </button>
        </div>
      </div>

      <div className="filters-section no-print">
        <div className="filter-item">
          <label>
            <FiFilter /> Account Type
          </label>
          <select
            value={filters.accountType}
            onChange={(e) => setFilters({ ...filters, accountType: e.target.value })}
          >
            <option value="all">All Types</option>
            {accountTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>
        <div className="filter-item">
          <label>
            <FiFilter /> Status
          </label>
          <select
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
          >
            <option value="all">All Status</option>
            <option value="Active">Active</option>
            <option value="Closed">Closed</option>
            <option value="Matured">Matured</option>
          </select>
        </div>
        <div className="filter-summary">
          Showing {filteredSavings.length} of {savings.length} accounts
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h3>All Savings Accounts</h3>
          <div className="no-print">
            <ExportButtons
              data={exportData}
              columns={exportColumns}
              filename="savings-accounts"
              title="Savings Accounts - NMB Microfinance"
              elementRef={tableRef}
            />
          </div>
        </div>
        <div className="card-body">
          <DataTable
            data={filteredSavings}
            columns={columns}
            searchable={true}
            pagination={true}
            itemsPerPage={10}
            onRowClick={(saving) => navigate(`/savings/${saving.id}`)}
          />
        </div>
      </div>

      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Confirm Delete"
        size="small"
        footer={
          <>
            <button className="btn btn-secondary" onClick={() => setShowDeleteModal(false)}>
              Cancel
            </button>
            <button className="btn btn-danger" onClick={handleDelete}>
              Delete Account
            </button>
          </>
        }
      >
        <p>Are you sure you want to delete savings account <strong>{selectedSaving?.accountNumber}</strong>?</p>
        <p className="text-danger">This action cannot be undone.</p>
      </Modal>
    </div>
  );
};

export default SavingsList;
