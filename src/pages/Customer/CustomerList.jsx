import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiPlus, FiEye, FiEdit2, FiTrash2, FiFilter } from 'react-icons/fi';
import DataTable from '../../components/common/DataTable';
import ExportButtons from '../../components/common/ExportButtons';
import Modal from '../../components/common/Modal';
import { getCustomers, deleteCustomer } from '../../data/customersData';
import { formatCurrency, formatDate, calculateAge } from '../../utils/helpers';
import toast from 'react-hot-toast';

const CustomerList = () => {
  const navigate = useNavigate();
  const tableRef = useRef();
  const [customers, setCustomers] = useState(getCustomers());
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [filters, setFilters] = useState({
    accountType: 'all',
    gender: 'all'
  });

  const accountTypes = [...new Set(customers.map(c => c.accountType))];

  const filteredCustomers = customers.filter(customer => {
    if (filters.accountType !== 'all' && customer.accountType !== filters.accountType) return false;
    if (filters.gender !== 'all' && customer.gender !== filters.gender) return false;
    return true;
  });

  const handleDelete = () => {
    if (selectedCustomer) {
      deleteCustomer(selectedCustomer.id);
      setCustomers(getCustomers());
      toast.success('Customer deleted successfully');
      setShowDeleteModal(false);
      setSelectedCustomer(null);
    }
  };

  const columns = [
    { key: 'customerId', label: 'Customer ID', sortable: true },
    { 
      key: 'firstName', 
      label: 'Full Name', 
      sortable: true,
      render: (value, customer) => `${customer.firstName} ${customer.lastName}`
    },
    { key: 'phone', label: 'Phone', sortable: true },
    { key: 'email', label: 'Email', sortable: true },
    { key: 'accountType', label: 'Account Type', sortable: true },
    {
      key: 'dateOfBirth',
      label: 'Age',
      sortable: true,
      render: (value) => calculateAge(value)
    },
    {
      key: 'totalSavings',
      label: 'Total Savings',
      sortable: true,
      render: (value) => formatCurrency(value)
    },
    {
      key: 'totalLoans',
      label: 'Total Loans',
      sortable: true,
      render: (value) => formatCurrency(value)
    },
    {
      key: 'status',
      label: 'Status',
      render: (value) => (
        <span className={`badge badge-${value === 'Active' ? 'success' : 'danger'}`}>
          {value}
        </span>
      )
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (_, customer) => (
        <div className="action-buttons">
          <button
            className="btn-icon btn-info"
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/customers/${customer.id}`);
            }}
            title="View Details"
          >
            <FiEye />
          </button>
          <button
            className="btn-icon btn-warning"
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/customers/edit/${customer.id}`);
            }}
            title="Edit Customer"
          >
            <FiEdit2 />
          </button>
          <button
            className="btn-icon btn-danger"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedCustomer(customer);
              setShowDeleteModal(true);
            }}
            title="Delete Customer"
          >
            <FiTrash2 />
          </button>
        </div>
      )
    }
  ];

  const exportData = filteredCustomers.map(customer => ({
    'Customer ID': customer.customerId,
    'First Name': customer.firstName,
    'Last Name': customer.lastName,
    'Date of Birth': formatDate(customer.dateOfBirth),
    'Age': calculateAge(customer.dateOfBirth),
    'Gender': customer.gender,
    'Phone': customer.phone,
    'Email': customer.email,
    'Address': customer.address,
    'District': customer.district,
    'Province': customer.province,
    'Citizenship No': customer.citizenshipNo,
    'PAN No': customer.panNo,
    'Account Type': customer.accountType,
    'Occupation': customer.occupation,
    'Monthly Income': formatCurrency(customer.monthlyIncome),
    'Total Savings': formatCurrency(customer.totalSavings),
    'Total Loans': formatCurrency(customer.totalLoans),
    'Credit Score': customer.creditScore,
    'Status': customer.status
  }));

  const exportColumns = [
    { header: 'Customer ID', dataKey: 'Customer ID' },
    { header: 'First Name', dataKey: 'First Name' },
    { header: 'Last Name', dataKey: 'Last Name' },
    { header: 'Phone', dataKey: 'Phone' },
    { header: 'Email', dataKey: 'Email' },
    { header: 'Account Type', dataKey: 'Account Type' },
    { header: 'Total Savings', dataKey: 'Total Savings' },
    { header: 'Total Loans', dataKey: 'Total Loans' },
    { header: 'Status', dataKey: 'Status' }
  ];

  return (
    <div className="customer-list" ref={tableRef}>
      <div className="page-header">
        <div>
          <h1>Customer Management</h1>
          <p>Manage all customer accounts and information</p>
        </div>
        <div className="header-actions no-print">
          <button className="btn btn-primary" onClick={() => navigate('/customers/new')}>
            <FiPlus /> Add New Customer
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
            <option value="all">All Account Types</option>
            {accountTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>
        <div className="filter-item">
          <label>
            <FiFilter /> Gender
          </label>
          <select
            value={filters.gender}
            onChange={(e) => setFilters({ ...filters, gender: e.target.value })}
          >
            <option value="all">All Genders</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div className="filter-summary">
          Showing {filteredCustomers.length} of {customers.length} customers
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h3>All Customers</h3>
          <div className="no-print">
            <ExportButtons
              data={exportData}
              columns={exportColumns}
              filename="customers"
              title="Customer List - NMB Microfinance"
              elementRef={tableRef}
            />
          </div>
        </div>
        <div className="card-body">
          <DataTable
            data={filteredCustomers}
            columns={columns}
            searchable={true}
            pagination={true}
            itemsPerPage={10}
            onRowClick={(customer) => navigate(`/customers/${customer.id}`)}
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
              Delete Customer
            </button>
          </>
        }
      >
        <p>Are you sure you want to delete customer <strong>{selectedCustomer?.firstName} {selectedCustomer?.lastName}</strong>?</p>
        <p className="text-danger">This action cannot be undone.</p>
      </Modal>
    </div>
  );
};

export default CustomerList;
