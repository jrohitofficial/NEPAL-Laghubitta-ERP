import React, { useState, useRef } from 'react';
import { FiEye, FiDownload, FiFilter } from 'react-icons/fi';
import DataTable from '../../components/common/DataTable';
import ExportButtons from '../../components/common/ExportButtons';
import { getComplianceData } from '../../data/complianceData';
import { formatDate } from '../../utils/helpers';
import './ComplianceList.css';

const ComplianceList = () => {
  const pageRef = useRef();
  const allCompliance = getComplianceData();
  const [filters, setFilters] = useState({
    type: '',
    status: ''
  });

  const filteredData = allCompliance.filter(record => {
    if (filters.type && record.complianceType !== filters.type) return false;
    if (filters.status && record.status !== filters.status) return false;
    return true;
  });

  const columns = [
    { key: 'id', label: 'Compliance ID', sortable: true },
    { key: 'complianceType', label: 'Compliance Type', sortable: true },
    { key: 'reportingPeriod', label: 'Reporting Period', sortable: true },
    {
      key: 'submissionDate',
      label: 'Submission Date',
      sortable: true,
      render: (value) => (value ? formatDate(value) : '—')
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (value) => (
        <span className={`badge badge-${
          value === 'Approved' || value === 'Submitted' ? 'success' :
          value === 'Under Review' ? 'info' :
          value === 'Pending' ? 'warning' :
          'secondary'
        }`}>
          {value}
        </span>
      )
    },
    { key: 'submittedBy', label: 'Submitted By', sortable: true },
    { key: 'approvedBy', label: 'Approved By', sortable: true },
    {
      key: 'actions',
      label: 'Actions',
      render: (_value, record) => (
        <div className="action-buttons">
          <button className="btn-icon btn-view" title="View Details">
            <FiEye />
          </button>
          <button className="btn-icon btn-download" title="Download Report">
            <FiDownload />
          </button>
        </div>
      )
    }
  ];

  const exportData = filteredData.map(record => ({
    'Compliance ID': record.id,
    'Type': record.complianceType,
    'Reporting Period': record.reportingPeriod,
    'Submission Date': record.submissionDate ? formatDate(record.submissionDate) : '—',
    'Status': record.status,
    'Submitted By': record.submittedBy || '—',
    'Approved By': record.approvedBy || '—'
  }));

  const exportColumns = [
    { header: 'Compliance ID', dataKey: 'Compliance ID' },
    { header: 'Type', dataKey: 'Type' },
    { header: 'Reporting Period', dataKey: 'Reporting Period' },
    { header: 'Submission Date', dataKey: 'Submission Date' },
    { header: 'Status', dataKey: 'Status' },
    { header: 'Submitted By', dataKey: 'Submitted By' },
    { header: 'Approved By', dataKey: 'Approved By' }
  ];

  return (
    <div className="compliance-list" ref={pageRef}>
      <div className="page-header">
        <div>
          <h1>Compliance Records</h1>
          <p>Monitor regulatory compliance and risk management</p>
        </div>
      </div>

      <div className="filters-section card">
        <div className="filters-grid">
          <div className="form-group">
            <label>Compliance Type</label>
            <select
              value={filters.type}
              onChange={(e) => setFilters({ ...filters, type: e.target.value })}
            >
              <option value="">All Types</option>
              <option value="NRB Reporting">NRB Reporting</option>
              <option value="AML/CFT">AML/CFT</option>
              <option value="KYC Verification">KYC Verification</option>
              <option value="Internal Audit">Internal Audit</option>
              <option value="Risk Assessment">Risk Assessment</option>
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
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
              <option value="Overdue">Overdue</option>
            </select>
          </div>

          {/* Removed Severity filter since dataset does not include severity */}

          <div className="form-group">
            <label>&nbsp;</label>
            <button
              className="btn btn-secondary"
              onClick={() => setFilters({ type: '', status: '' })}
            >
              <FiFilter /> Clear Filters
            </button>
          </div>
        </div>

        <div className="filters-actions">
          <ExportButtons
            data={exportData}
            columns={exportColumns}
            filename="compliance-records"
            title="Compliance Records - NMB Microfinance"
            elementRef={pageRef}
          />
        </div>
      </div>

      <div className="card">
        <DataTable
          columns={columns}
          data={filteredData}
          itemsPerPage={10}
        />
      </div>
    </div>
  );
};

export default ComplianceList;
