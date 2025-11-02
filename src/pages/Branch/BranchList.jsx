import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiPlus, FiEye, FiEdit2, FiTrash2, FiFilter } from 'react-icons/fi';
import DataTable from '../../components/common/DataTable';
import ExportButtons from '../../components/common/ExportButtons';
import Modal from '../../components/common/Modal';
import { getBranches, deleteBranch } from '../../data/branchesData';
import { formatCurrency, formatDate } from '../../utils/helpers';
import toast from 'react-hot-toast';
import './BranchList.css';

const BranchList = () => {
  const navigate = useNavigate();
  const tableRef = useRef();
  const [branches, setBranches] = useState(getBranches());
  const [selectedBranch, setSelectedBranch] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [filters, setFilters] = useState({
    status: 'all',
    district: 'all'
  });

  const districts = [...new Set(branches.map(b => b.district))];

  const filteredBranches = branches.filter(branch => {
    if (filters.status !== 'all' && branch.status !== filters.status) return false;
    if (filters.district !== 'all' && branch.district !== filters.district) return false;
    return true;
  });

  const handleDelete = () => {
    if (selectedBranch) {
      deleteBranch(selectedBranch.id);
      setBranches(getBranches());
      toast.success('Branch deleted successfully');
      setShowDeleteModal(false);
      setSelectedBranch(null);
    }
  };

  const columns = [
    { key: 'code', label: 'Branch Code', sortable: true },
    { key: 'name', label: 'Branch Name', sortable: true },
    { key: 'district', label: 'District', sortable: true },
    { key: 'province', label: 'Province', sortable: true },
    { key: 'manager', label: 'Manager', sortable: true },
    {
      key: 'totalCustomers',
      label: 'Customers',
      sortable: true,
      render: (value) => value.toLocaleString()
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
      render: (_, branch) => (
        <div className="action-buttons">
          <button
            className="btn-icon btn-info"
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/branches/${branch.id}`);
            }}
            title="View Details"
          >
            <FiEye />
          </button>
          <button
            className="btn-icon btn-warning"
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/branches/edit/${branch.id}`);
            }}
            title="Edit Branch"
          >
            <FiEdit2 />
          </button>
          <button
            className="btn-icon btn-danger"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedBranch(branch);
              setShowDeleteModal(true);
            }}
            title="Delete Branch"
          >
            <FiTrash2 />
          </button>
        </div>
      )
    }
  ];

  const exportData = filteredBranches.map(branch => ({
    'Branch Code': branch.code,
    'Branch Name': branch.name,
    'Address': branch.address,
    'District': branch.district,
    'Province': branch.province,
    'Phone': branch.phone,
    'Email': branch.email,
    'Manager': branch.manager,
    'Established': formatDate(branch.establishedDate),
    'Employees': branch.employees,
    'Customers': branch.totalCustomers,
    'Total Savings': formatCurrency(branch.totalSavings),
    'Total Loans': formatCurrency(branch.totalLoans),
    'Status': branch.status
  }));

  const exportColumns = [
    { header: 'Branch Code', dataKey: 'Branch Code' },
    { header: 'Branch Name', dataKey: 'Branch Name' },
    { header: 'Address', dataKey: 'Address' },
    { header: 'District', dataKey: 'District' },
    { header: 'Province', dataKey: 'Province' },
    { header: 'Phone', dataKey: 'Phone' },
    { header: 'Email', dataKey: 'Email' },
    { header: 'Manager', dataKey: 'Manager' },
    { header: 'Established', dataKey: 'Established' },
    { header: 'Employees', dataKey: 'Employees' },
    { header: 'Customers', dataKey: 'Customers' },
    { header: 'Total Savings', dataKey: 'Total Savings' },
    { header: 'Total Loans', dataKey: 'Total Loans' },
    { header: 'Status', dataKey: 'Status' }
  ];

  return (
    <div className="branch-list" ref={tableRef}>
      <div className="page-header">
        <div>
          <h1>Branch Management</h1>
          <p>Manage all branch locations and operations</p>
        </div>
        <div className="header-actions no-print">
          <button className="btn btn-primary" onClick={() => navigate('/branches/new')}>
            <FiPlus /> Add New Branch
          </button>
        </div>
      </div>

      <div className="filters-section no-print">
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
            <option value="Inactive">Inactive</option>
          </select>
        </div>
        <div className="filter-item">
          <label>
            <FiFilter /> District
          </label>
          <select
            value={filters.district}
            onChange={(e) => setFilters({ ...filters, district: e.target.value })}
          >
            <option value="all">All Districts</option>
            {districts.map(district => (
              <option key={district} value={district}>{district}</option>
            ))}
          </select>
        </div>
        <div className="filter-summary">
          Showing {filteredBranches.length} of {branches.length} branches
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h3>All Branches</h3>
          <div className="no-print">
            <ExportButtons
              data={exportData}
              columns={exportColumns}
              filename="branches"
              title="Branch List - NMB Microfinance"
              elementRef={tableRef}
            />
          </div>
        </div>
        <div className="card-body">
          <DataTable
            data={filteredBranches}
            columns={columns}
            searchable={true}
            pagination={true}
            itemsPerPage={10}
            onRowClick={(branch) => navigate(`/branches/${branch.id}`)}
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
              Delete Branch
            </button>
          </>
        }
      >
        <p>Are you sure you want to delete branch <strong>{selectedBranch?.name}</strong>?</p>
        <p className="text-danger">This action cannot be undone.</p>
      </Modal>
    </div>
  );
};

export default BranchList;
