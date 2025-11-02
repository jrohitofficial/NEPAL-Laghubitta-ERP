import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiPlus, FiEdit2, FiTrash2, FiEye } from 'react-icons/fi';
import DataTable from '../../components/common/DataTable';
import ExportButtons from '../../components/common/ExportButtons';
import Modal from '../../components/common/Modal';
import { getLoans, deleteLoan } from '../../data/loansData';
import { getCustomerById } from '../../data/customersData';
import { formatCurrency, formatDate } from '../../utils/helpers';
import toast from 'react-hot-toast';
import './LoansList.css';

const LoansList = () => {
  const navigate = useNavigate();
  const pageRef = useRef();
  const [loans, setLoans] = useState(getLoans());
  const [filters, setFilters] = useState({
    loanType: '',
    status: ''
  });
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedLoan, setSelectedLoan] = useState(null);

  const filteredLoans = loans.filter(loan => {
    if (filters.loanType && loan.loanType !== filters.loanType) return false;
    if (filters.status && loan.status !== filters.status) return false;
    return true;
  });

  const handleDelete = (loan) => {
    setSelectedLoan(loan);
    setDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    if (selectedLoan) {
      deleteLoan(selectedLoan.id);
      setLoans(getLoans());
      toast.success('Loan deleted successfully');
      setDeleteModalOpen(false);
      setSelectedLoan(null);
    }
  };

  const handleRowClick = (loan) => {
    navigate(`/loans/view/${loan.id}`);
  };

  const columns = [
    {
      header: 'Loan Number',
      accessor: 'loanNumber',
      sortable: true
    },
    {
      header: 'Customer Name',
      accessor: 'customerName',
      sortable: true,
      render: (loan) => {
        const customer = getCustomerById(loan.customerId);
        return customer ? `${customer.firstName} ${customer.lastName}` : loan.customerName;
      }
    },
    {
      header: 'Loan Type',
      accessor: 'loanType',
      sortable: true
    },
    {
      header: 'Loan Amount',
      accessor: 'loanAmount',
      sortable: true,
      render: (loan) => (
        <span className="amount">{formatCurrency(loan.loanAmount)}</span>
      )
    },
    {
      header: 'Monthly EMI',
      accessor: 'monthlyEMI',
      sortable: true,
      render: (loan) => (
        <span className="amount">{formatCurrency(loan.monthlyEMI)}</span>
      )
    },
    {
      header: 'Tenure',
      accessor: 'tenure',
      sortable: true,
      render: (loan) => `${loan.tenure} months`
    },
    {
      header: 'EMI Progress',
      accessor: 'emiPaid',
      sortable: true,
      render: (loan) => `${loan.emiPaid}/${loan.tenure}`
    },
    {
      header: 'Status',
      accessor: 'status',
      sortable: true,
      render: (loan) => (
        <span className={`badge badge-${
          loan.status === 'Active' || loan.status === 'Disbursed' || loan.status === 'Completed' ? 'success' : 
          loan.status === 'Approved' ? 'info' :
          loan.status === 'Pending' || loan.status === 'Under Review' ? 'warning' :
          'danger'
        }`}>
          {loan.status}
        </span>
      )
    },
    {
      header: 'Actions',
      accessor: 'actions',
      render: (loan) => (
        <div className="action-buttons">
          <button
            className="btn-icon btn-view"
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/loans/view/${loan.id}`);
            }}
            title="View"
          >
            <FiEye />
          </button>
          <button
            className="btn-icon btn-edit"
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/loans/edit/${loan.id}`);
            }}
            title="Edit"
          >
            <FiEdit2 />
          </button>
          <button
            className="btn-icon btn-delete"
            onClick={(e) => {
              e.stopPropagation();
              handleDelete(loan);
            }}
            title="Delete"
          >
            <FiTrash2 />
          </button>
        </div>
      )
    }
  ];

  const exportData = filteredLoans.map(loan => {
    const customer = getCustomerById(loan.customerId);
    return {
      'Loan Number': loan.loanNumber,
      'Customer Name': customer ? `${customer.firstName} ${customer.lastName}` : loan.customerName,
      'Loan Type': loan.loanType,
      'Loan Amount': formatCurrency(loan.loanAmount),
      'Interest Rate': `${loan.interestRate}%`,
      'Tenure': `${loan.tenure} months`,
      'Monthly EMI': formatCurrency(loan.monthlyEMI),
      'EMI Paid': loan.emiPaid,
      'EMI Remaining': loan.emiRemaining,
      'Principal Outstanding': formatCurrency(loan.principalOutstanding),
      'Disbursement Date': formatDate(loan.disbursementDate),
      'Status': loan.status
    };
  });

  const exportColumns = [
    { header: 'Loan Number', dataKey: 'Loan Number' },
    { header: 'Customer Name', dataKey: 'Customer Name' },
    { header: 'Loan Type', dataKey: 'Loan Type' },
    { header: 'Loan Amount', dataKey: 'Loan Amount' },
    { header: 'Monthly EMI', dataKey: 'Monthly EMI' },
    { header: 'Status', dataKey: 'Status' }
  ];

  return (
    <div className="loans-list" ref={pageRef}>
      <div className="page-header">
        <div>
          <h1>Loans Management</h1>
          <p>Manage loan applications, approvals, and repayment tracking</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/loans/new')}>
          <FiPlus /> New Loan Application
        </button>
      </div>

      <div className="filters-section card">
        <div className="filters-grid">
          <div className="form-group">
            <label>Loan Type</label>
            <select
              value={filters.loanType}
              onChange={(e) => setFilters({ ...filters, loanType: e.target.value })}
            >
              <option value="">All Types</option>
              <option value="Personal Loan">Personal Loan</option>
              <option value="Business Loan">Business Loan</option>
              <option value="Agriculture Loan">Agriculture Loan</option>
              <option value="Home Loan">Home Loan</option>
              <option value="Vehicle Loan">Vehicle Loan</option>
              <option value="Education Loan">Education Loan</option>
            </select>
          </div>

          <div className="form-group">
            <label>Status</label>
            <select
              value={filters.status}
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}
            >
              <option value="">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="Under Review">Under Review</option>
              <option value="Approved">Approved</option>
              <option value="Disbursed">Disbursed</option>
              <option value="Active">Active</option>
              <option value="Closed">Closed</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>

          <div className="form-group">
            <label>&nbsp;</label>
            <button
              className="btn btn-secondary"
              onClick={() => setFilters({ loanType: '', status: '' })}
            >
              Clear Filters
            </button>
          </div>
        </div>

        <div className="filters-actions">
          <ExportButtons
            data={exportData}
            columns={exportColumns}
            filename="loans-list"
            title="Loans List - NMB Microfinance"
            elementRef={pageRef}
          />
        </div>
      </div>

      <div className="card">
        <DataTable
          columns={columns}
          data={filteredLoans}
          onRowClick={handleRowClick}
          itemsPerPage={10}
        />
      </div>

      <Modal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Delete Loan"
      >
        <p>Are you sure you want to delete loan <strong>{selectedLoan?.loanNumber}</strong>?</p>
        <p className="text-danger">This action cannot be undone.</p>
        <div className="modal-actions">
          <button className="btn btn-secondary" onClick={() => setDeleteModalOpen(false)}>
            Cancel
          </button>
          <button className="btn btn-danger" onClick={confirmDelete}>
            Delete
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default LoansList;
