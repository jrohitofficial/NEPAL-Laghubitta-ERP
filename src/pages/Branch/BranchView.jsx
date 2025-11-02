import React, { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiEdit2, FiMapPin, FiPhone, FiMail, FiUser, FiCalendar, FiUsers } from 'react-icons/fi';
import { getBranchById } from '../../data/branchesData';
import { formatCurrency, formatDate } from '../../utils/helpers';
import ExportButtons from '../../components/common/ExportButtons';
import toast from 'react-hot-toast';
import './BranchView.css';

const BranchView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const viewRef = useRef();
  const [branch, setBranch] = useState(null);

  useEffect(() => {
    const branchData = getBranchById(parseInt(id));
    if (branchData) {
      setBranch(branchData);
    } else {
      toast.error('Branch not found');
      navigate('/branches');
    }
  }, [id, navigate]);

  if (!branch) {
    return <div className="loading">Loading branch details...</div>;
  }

  const exportData = [{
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
  }];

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
    <div className="branch-view" ref={viewRef}>
      <div className="page-header">
        <div>
          <h1>{branch.name}</h1>
          <p>Branch Code: {branch.code}</p>
        </div>
        <div className="header-actions no-print">
          <button
            className="btn btn-warning"
            onClick={() => navigate(`/branches/edit/${branch.id}`)}
          >
            <FiEdit2 /> Edit Branch
          </button>
        </div>
      </div>

      <div className="no-print mb-3">
        <ExportButtons
          data={exportData}
          columns={exportColumns}
          filename={`branch-${branch.code}`}
          title={`${branch.name} Details`}
          elementRef={viewRef}
        />
      </div>

      <div className="branch-details-grid">
        {/* Basic Information */}
        <div className="card">
          <div className="card-header">
            <h3>
              <FiMapPin /> Basic Information
            </h3>
          </div>
          <div className="card-body">
            <div className="info-grid">
              <div className="info-item">
                <label>Branch Code</label>
                <div className="info-value">{branch.code}</div>
              </div>
              <div className="info-item">
                <label>Branch Name</label>
                <div className="info-value">{branch.name}</div>
              </div>
              <div className="info-item">
                <label>District</label>
                <div className="info-value">{branch.district}</div>
              </div>
              <div className="info-item">
                <label>Province</label>
                <div className="info-value">{branch.province}</div>
              </div>
              <div className="info-item">
                <label>Status</label>
                <div className="info-value">
                  <span className={`badge badge-${branch.status === 'Active' ? 'success' : 'danger'}`}>
                    {branch.status}
                  </span>
                </div>
              </div>
              <div className="info-item">
                <label>Established Date</label>
                <div className="info-value">{formatDate(branch.establishedDate)}</div>
              </div>
            </div>
            <div className="info-item full-width">
              <label>Full Address</label>
              <div className="info-value">{branch.address}</div>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="card">
          <div className="card-header">
            <h3>
              <FiPhone /> Contact Information
            </h3>
          </div>
          <div className="card-body">
            <div className="info-grid">
              <div className="info-item">
                <label>
                  <FiPhone /> Phone
                </label>
                <div className="info-value">{branch.phone}</div>
              </div>
              <div className="info-item">
                <label>
                  <FiMail /> Email
                </label>
                <div className="info-value">{branch.email}</div>
              </div>
              <div className="info-item">
                <label>
                  <FiUser /> Branch Manager
                </label>
                <div className="info-value">{branch.manager}</div>
              </div>
              <div className="info-item">
                <label>
                  <FiUsers /> Total Employees
                </label>
                <div className="info-value">{branch.employees}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="card">
        <div className="card-header">
          <h3>Performance Metrics</h3>
        </div>
        <div className="card-body">
          <div className="metrics-grid">
            <div className="metric-card">
              <div className="metric-label">Total Customers</div>
              <div className="metric-value">{branch.totalCustomers.toLocaleString()}</div>
            </div>
            <div className="metric-card">
              <div className="metric-label">Total Savings</div>
              <div className="metric-value">{formatCurrency(branch.totalSavings)}</div>
            </div>
            <div className="metric-card">
              <div className="metric-label">Total Loans</div>
              <div className="metric-value">{formatCurrency(branch.totalLoans)}</div>
            </div>
            <div className="metric-card">
              <div className="metric-label">Total Portfolio</div>
              <div className="metric-value">
                {formatCurrency(branch.totalSavings + branch.totalLoans)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BranchView;
