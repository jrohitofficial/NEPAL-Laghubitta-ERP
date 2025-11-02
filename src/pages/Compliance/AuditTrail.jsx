import React, { useState, useRef } from 'react';
import { FiFilter, FiSearch } from 'react-icons/fi';
import DataTable from '../../components/common/DataTable';
import ExportButtons from '../../components/common/ExportButtons';
import { getComplianceData } from '../../data/complianceData';
import { formatDate } from '../../utils/helpers';
import './AuditTrail.css';

const AuditTrail = () => {
  const pageRef = useRef();
  const complianceData = getComplianceData();
  const auditLogs = complianceData.auditLogs;
  
  const [filters, setFilters] = useState({
    module: '',
    action: '',
    user: '',
    status: ''
  });
  const [searchTerm, setSearchTerm] = useState('');

  const filteredLogs = auditLogs.filter(log => {
    if (filters.module && log.module !== filters.module) return false;
    if (filters.action && log.action !== filters.action) return false;
    if (filters.user && log.user !== filters.user) return false;
    if (filters.status && log.status !== filters.status) return false;
    if (searchTerm && !JSON.stringify(log).toLowerCase().includes(searchTerm.toLowerCase())) return false;
    return true;
  });

  const columns = [
    {
      header: 'Timestamp',
      accessor: 'timestamp',
      sortable: true,
      render: (log) => (
        <div>
          <div>{formatDate(log.timestamp)}</div>
          <small className="text-muted">{new Date(log.timestamp).toLocaleTimeString()}</small>
        </div>
      )
    },
    {
      header: 'User',
      accessor: 'user',
      sortable: true
    },
    {
      header: 'Module',
      accessor: 'module',
      sortable: true
    },
    {
      header: 'Action',
      accessor: 'action',
      sortable: true,
      render: (log) => (
        <span className={`badge badge-${
          log.action === 'Create' ? 'success' :
          log.action === 'Update' ? 'info' :
          log.action === 'Delete' ? 'danger' :
          'secondary'
        }`}>
          {log.action}
        </span>
      )
    },
    {
      header: 'Entity',
      accessor: 'entityId',
      sortable: true
    },
    {
      header: 'Changes',
      accessor: 'changes',
      sortable: false,
      render: (log) => (
        <div className="changes-preview">
          {log.changes}
        </div>
      )
    },
    {
      header: 'IP Address',
      accessor: 'ipAddress',
      sortable: true
    },
    {
      header: 'Status',
      accessor: 'status',
      sortable: true,
      render: (log) => (
        <span className={`badge badge-${
          log.status === 'Success' ? 'success' :
          log.status === 'Failed' ? 'danger' :
          'warning'
        }`}>
          {log.status}
        </span>
      )
    }
  ];

  const exportData = filteredLogs.map(log => ({
    'Timestamp': formatDate(log.timestamp) + ' ' + new Date(log.timestamp).toLocaleTimeString(),
    'User': log.user,
    'Module': log.module,
    'Action': log.action,
    'Entity ID': log.entityId,
    'Changes': log.changes,
    'IP Address': log.ipAddress,
    'Status': log.status
  }));

  const exportColumns = [
    { header: 'Timestamp', dataKey: 'Timestamp' },
    { header: 'User', dataKey: 'User' },
    { header: 'Module', dataKey: 'Module' },
    { header: 'Action', dataKey: 'Action' },
    { header: 'Status', dataKey: 'Status' }
  ];

  // Get unique values for filters
  const uniqueModules = [...new Set(auditLogs.map(log => log.module))];
  const uniqueActions = [...new Set(auditLogs.map(log => log.action))];
  const uniqueUsers = [...new Set(auditLogs.map(log => log.user))];

  return (
    <div className="audit-trail" ref={pageRef}>
      <div className="page-header">
        <div>
          <h1>Audit Trail</h1>
          <p>Complete audit log of all system activities and changes</p>
        </div>
      </div>

      <div className="filters-section card">
        <div className="search-bar">
          <FiSearch />
          <input
            type="text"
            placeholder="Search audit logs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="filters-grid">
          <div className="form-group">
            <label>Module</label>
            <select
              value={filters.module}
              onChange={(e) => setFilters({ ...filters, module: e.target.value })}
            >
              <option value="">All Modules</option>
              {uniqueModules.map(module => (
                <option key={module} value={module}>{module}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Action</label>
            <select
              value={filters.action}
              onChange={(e) => setFilters({ ...filters, action: e.target.value })}
            >
              <option value="">All Actions</option>
              {uniqueActions.map(action => (
                <option key={action} value={action}>{action}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>User</label>
            <select
              value={filters.user}
              onChange={(e) => setFilters({ ...filters, user: e.target.value })}
            >
              <option value="">All Users</option>
              {uniqueUsers.map(user => (
                <option key={user} value={user}>{user}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Status</label>
            <select
              value={filters.status}
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}
            >
              <option value="">All Statuses</option>
              <option value="Success">Success</option>
              <option value="Failed">Failed</option>
            </select>
          </div>

          <div className="form-group">
            <label>&nbsp;</label>
            <button
              className="btn btn-secondary"
              onClick={() => {
                setFilters({ module: '', action: '', user: '', status: '' });
                setSearchTerm('');
              }}
            >
              <FiFilter /> Clear All
            </button>
          </div>
        </div>

        <div className="filters-actions">
          <ExportButtons
            data={exportData}
            columns={exportColumns}
            filename="audit-trail"
            title="Audit Trail - NMB Microfinance"
            elementRef={pageRef}
          />
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h3>Audit Logs ({filteredLogs.length} records)</h3>
        </div>
        <DataTable
          columns={columns}
          data={filteredLogs}
          itemsPerPage={15}
        />
      </div>
    </div>
  );
};

export default AuditTrail;
