import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiPlus, FiEdit2, FiTrash2, FiEye } from 'react-icons/fi';
import DataTable from '../../components/common/DataTable';
import ExportButtons from '../../components/common/ExportButtons';
import Modal from '../../components/common/Modal';
import { getInsurance, deleteInsurance } from '../../data/insuranceData';
import { getCustomerById } from '../../data/customersData';
import { formatCurrency, formatDate } from '../../utils/helpers';
import toast from 'react-hot-toast';
import './InsuranceList.css';

const InsuranceList = () => {
  const navigate = useNavigate();
  const pageRef = useRef();
  const [insurance, setInsurance] = useState(getInsurance());
  const [filters, setFilters] = useState({
    insuranceType: '',
    status: ''
  });
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedInsurance, setSelectedInsurance] = useState(null);

  const filteredInsurance = insurance.filter(policy => {
    if (filters.insuranceType && policy.insuranceType !== filters.insuranceType) return false;
    if (filters.status && policy.status !== filters.status) return false;
    return true;
  });

  const handleDelete = (policy) => {
    setSelectedInsurance(policy);
    setDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    if (selectedInsurance) {
      deleteInsurance(selectedInsurance.id);
      setInsurance(getInsurance());
      toast.success('Insurance policy deleted successfully');
      setDeleteModalOpen(false);
      setSelectedInsurance(null);
    }
  };

  const handleRowClick = (policy) => {
    navigate(`/insurance/view/${policy.id}`);
  };

  const columns = [
    {
      key: 'policyNumber',
      label: 'Policy Number',
      sortable: true
    },
    {
      key: 'customerName',
      label: 'Customer Name',
      sortable: true,
      render: (value, policy) => {
        const customer = getCustomerById(policy.customerId);
        return customer ? `${customer.firstName} ${customer.lastName}` : policy.customerName;
      }
    },
    {
      key: 'insuranceType',
      label: 'Insurance Type',
      sortable: true
    },
    {
      key: 'provider',
      label: 'Provider',
      sortable: true
    },
    {
      key: 'coverageAmount',
      label: 'Coverage Amount',
      sortable: true,
      render: (value, policy) => (
        <span className="amount">{formatCurrency(policy.coverageAmount)}</span>
      )
    },
    {
      key: 'premium',
      label: 'Premium',
      sortable: true,
      render: (value, policy) => (
        <span className="amount">{formatCurrency(policy.premium)}</span>
      )
    },
    {
      key: 'startDate',
      label: 'Start Date',
      sortable: true,
      render: (value, policy) => formatDate(policy.startDate)
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (value, policy) => (
        <span className={`badge badge-${
          policy.status === 'Active' ? 'success' : 
          policy.status === 'Pending' ? 'warning' :
          policy.status === 'Expired' ? 'danger' :
          'secondary'
        }`}>
          {policy.status}
        </span>
      )
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (value, policy) => (
        <div className="action-buttons">
          <button
            className="btn-icon btn-view"
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/insurance/view/${policy.id}`);
            }}
            title="View"
          >
            <FiEye />
          </button>
          <button
            className="btn-icon btn-edit"
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/insurance/edit/${policy.id}`);
            }}
            title="Edit"
          >
            <FiEdit2 />
          </button>
          <button
            className="btn-icon btn-delete"
            onClick={(e) => {
              e.stopPropagation();
              handleDelete(policy);
            }}
            title="Delete"
          >
            <FiTrash2 />
          </button>
        </div>
      )
    }
  ];

  const exportData = filteredInsurance.map(policy => {
    const customer = getCustomerById(policy.customerId);
    return {
      'Policy Number': policy.policyNumber,
      'Customer Name': customer ? `${customer.firstName} ${customer.lastName}` : policy.customerName,
      'Insurance Type': policy.insuranceType,
      'Provider': policy.provider,
      'Coverage Amount': formatCurrency(policy.coverageAmount),
      'Premium': formatCurrency(policy.premium),
      'Premium Frequency': policy.premiumFrequency,
      'Start Date': formatDate(policy.startDate),
      'End Date': formatDate(policy.endDate),
      'Status': policy.status
    };
  });

  const exportColumns = [
    { header: 'Policy Number', dataKey: 'Policy Number' },
    { header: 'Customer Name', dataKey: 'Customer Name' },
    { header: 'Insurance Type', dataKey: 'Insurance Type' },
    { header: 'Coverage Amount', dataKey: 'Coverage Amount' },
    { header: 'Status', dataKey: 'Status' }
  ];

  return (
    <div className="insurance-list" ref={pageRef}>
      <div className="page-header">
        <div>
          <h1>Insurance Management</h1>
          <p>Manage insurance policies and claims for customers</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/insurance/new')}>
          <FiPlus /> New Insurance Policy
        </button>
      </div>

      <div className="filters-section card">
        <div className="filters-grid">
          <div className="form-group">
            <label>Insurance Type</label>
            <select
              value={filters.insuranceType}
              onChange={(e) => setFilters({ ...filters, insuranceType: e.target.value })}
            >
              <option value="">All Types</option>
              <option value="Life Insurance">Life Insurance</option>
              <option value="Health Insurance">Health Insurance</option>
              <option value="Crop Insurance">Crop Insurance</option>
              <option value="Property Insurance">Property Insurance</option>
              <option value="Vehicle Insurance">Vehicle Insurance</option>
            </select>
          </div>

          <div className="form-group">
            <label>Status</label>
            <select
              value={filters.status}
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}
            >
              <option value="">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Pending">Pending</option>
              <option value="Expired">Expired</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>

          <div className="form-group">
            <label>&nbsp;</label>
            <button
              className="btn btn-secondary"
              onClick={() => setFilters({ insuranceType: '', status: '' })}
            >
              Clear Filters
            </button>
          </div>
        </div>

        <div className="filters-actions">
          <ExportButtons
            data={exportData}
            columns={exportColumns}
            filename="insurance-list"
            title="Insurance List - NMB Microfinance"
            elementRef={pageRef}
          />
        </div>
      </div>

      <div className="card">
        <DataTable
          columns={columns}
          data={filteredInsurance}
          onRowClick={handleRowClick}
          itemsPerPage={10}
        />
      </div>

      <Modal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Delete Insurance Policy"
      >
        <p>Are you sure you want to delete policy <strong>{selectedInsurance?.policyNumber}</strong>?</p>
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

export default InsuranceList;
