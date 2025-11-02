import React, { useState } from 'react';
import { FaCalendarAlt, FaClipboardList, FaClock, FaExclamationTriangle, FaCheckCircle, FaTasks, FaUsers, FaChartBar } from "react-icons/fa";
import DataTable from "../../components/common/DataTable";
import ExportButtons from "../../components/common/ExportButtons";
import { auditScheduleData, auditMetrics, calculateAuditMetrics } from '../../data/auditData';

const InternalAudit = () => {
  const [selectedAudit, setSelectedAudit] = useState(null);
  const [statusFilter, setStatusFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [showModal, setShowModal] = useState(false);

  const metrics = calculateAuditMetrics();

  // Filter data based on selected filters
  const filteredData = auditScheduleData.filter(audit => {
    const statusMatch = statusFilter === 'All' || audit.status === statusFilter;
    const typeMatch = typeFilter === 'All' || audit.auditType === typeFilter;
    return statusMatch && typeMatch;
  });

  const columns = [
    { 
      key: 'id', 
      label: 'Audit ID',
      render: (value) => <strong>{value}</strong>
    },
    { key: 'auditTitle', label: 'Audit Title' },
    { 
      key: 'auditType', 
      label: 'Type',
      render: (value) => (
        <span className={`badge ${
          value === 'Internal Audit' ? 'badge-primary' :
          value === 'External Audit' ? 'badge-warning' :
          'badge-info'
        }`}>
          {value}
        </span>
      )
    },
    { key: 'department', label: 'Department' },
    { key: 'auditor', label: 'Auditor' },
    { key: 'scheduledDate', label: 'Start Date' },
    { key: 'endDate', label: 'End Date' },
    { 
      key: 'status', 
      label: 'Status',
      render: (value) => (
        <span className={`badge ${
          value === 'Completed' ? 'badge-success' :
          value === 'In Progress' ? 'badge-primary' :
          value === 'Overdue' ? 'badge-danger' :
          'badge-secondary'
        }`}>
          {value}
        </span>
      )
    },
    { 
      key: 'priority', 
      label: 'Priority',
      render: (value) => (
        <span className={`badge ${
          value === 'Critical' ? 'badge-danger' :
          value === 'High' ? 'badge-warning' :
          'badge-info'
        }`}>
          {value}
        </span>
      )
    },
    { 
      key: 'completionPercentage', 
      label: 'Progress',
      render: (value) => (
        <div style={{ width: '100px' }}>
          <div className="progress-bar" style={{ background: '#f0f0f0', height: '8px', borderRadius: '4px' }}>
            <div 
              className="progress-fill" 
              style={{ 
                width: `${value}%`, 
                background: value === 100 ? '#28a745' : value > 70 ? '#007bff' : '#ffc107',
                height: '100%',
                borderRadius: '4px'
              }}
            ></div>
          </div>
          <small>{value}%</small>
        </div>
      )
    },
    { 
      key: 'findings', 
      label: 'Findings',
      render: (value, row) => (
        <div style={{ textAlign: 'center' }}>
          <strong>{value}</strong>
          <br />
          <small>{row.recommendations} rec.</small>
        </div>
      )
    }
  ];

  const handleRowClick = (audit) => {
    setSelectedAudit(audit);
    setShowModal(true);
  };

  const handleNewAudit = () => {
    // Implementation for creating new audit
    alert('New Audit creation form would open here');
  };

  const summaryCards = [
    {
      title: 'Total Audits',
      value: auditMetrics.totalAudits,
      icon: <FaClipboardList />,
      color: '#007bff',
      change: '+2 from last month'
    },
    {
      title: 'Completed',
      value: auditMetrics.completedAudits,
      icon: <FaCheckCircle />,
      color: '#28a745',
      change: `${Math.round((auditMetrics.completedAudits/auditMetrics.totalAudits)*100)}% completion rate`
    },
    {
      title: 'In Progress',
      value: auditMetrics.inProgressAudits,
      icon: <FaClock />,
      color: '#ffc107',
      change: `Avg. ${metrics.averageCompletion}% complete`
    },
    {
      title: 'Overdue',
      value: auditMetrics.overdueAudits,
      icon: <FaExclamationTriangle />,
      color: '#dc3545',
      change: 'Requires immediate attention'
    }
  ];

  const statusOptions = ['All', 'Scheduled', 'In Progress', 'Completed', 'Overdue', 'Pending Review'];
  const typeOptions = ['All', 'Internal Audit', 'External Audit', 'Compliance Review', 'Risk Assessment', 'Operational Audit', 'IT Audit'];

  return (
    <div className="internal-audit">
      <div className="page-header">
        <h2><FaClipboardList /> Internal Audit</h2>
        <button className="btn btn-primary" onClick={handleNewAudit}>
          <FaCalendarAlt /> Schedule New Audit
        </button>
      </div>

      {/* Summary Cards */}
      <div className="summary-grid">
        {summaryCards.map((card, index) => (
          <div key={index} className="stat-card">
            <div className="stat-icon" style={{ backgroundColor: card.color }}>
              {card.icon}
            </div>
            <div className="stat-content">
              <h3>{card.value}</h3>
              <p>{card.title}</p>
              <small className="text-muted">{card.change}</small>
            </div>
          </div>
        ))}
      </div>

      {/* Audit Metrics */}
      <div className="metrics-section">
        <div className="metrics-grid">
          <div className="metric-card">
            <h4><FaTasks /> Audit Efficiency</h4>
            <div className="metrics-list">
              <div className="metric-item">
                <span className="metric-label">Planned Hours</span>
                <span className="metric-value">{metrics.totalPlannedHours.toLocaleString()}</span>
              </div>
              <div className="metric-item">
                <span className="metric-label">Actual Hours</span>
                <span className="metric-value">{metrics.totalActualHours.toLocaleString()}</span>
              </div>
              <div className="metric-item">
                <span className="metric-label">Efficiency Ratio</span>
                <span className="metric-value">{metrics.efficiencyRatio}%</span>
              </div>
              <div className="metric-item">
                <span className="metric-label">Avg. Findings per Audit</span>
                <span className="metric-value">{metrics.findingsPerAudit}</span>
              </div>
            </div>
          </div>
          
          <div className="metric-card">
            <h4><FaChartBar /> Performance Indicators</h4>
            <div className="metrics-list">
              <div className="metric-item">
                <span className="metric-label">On-time Completion</span>
                <span className="metric-value">85%</span>
              </div>
              <div className="metric-item">
                <span className="metric-label">Quality Score</span>
                <span className="metric-value">92%</span>
              </div>
              <div className="metric-item">
                <span className="metric-label">Client Satisfaction</span>
                <span className="metric-value">4.2/5</span>
              </div>
              <div className="metric-item">
                <span className="metric-label">Cost Variance</span>
                <span className="metric-value">-8%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="filters-section">
        <div className="filter-row">
          <div>
            <label>Status:</label>
            <select 
              value={statusFilter} 
              onChange={(e) => setStatusFilter(e.target.value)}
              className="form-control"
            >
              {statusOptions.map(status => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </div>
          <div>
            <label>Audit Type:</label>
            <select 
              value={typeFilter} 
              onChange={(e) => setTypeFilter(e.target.value)}
              className="form-control"
            >
              {typeOptions.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
          <div>
            <label>Quick Filters:</label>
            <div className="btn-group">
              <button 
                className={`btn btn-sm ${statusFilter === 'Overdue' ? 'btn-danger' : 'btn-outline-danger'}`}
                onClick={() => setStatusFilter('Overdue')}
              >
                Overdue
              </button>
              <button 
                className={`btn btn-sm ${statusFilter === 'In Progress' ? 'btn-primary' : 'btn-outline-primary'}`}
                onClick={() => setStatusFilter('In Progress')}
              >
                Active
              </button>
              <button 
                className={`btn btn-sm ${statusFilter === 'All' ? 'btn-secondary' : 'btn-outline-secondary'}`}
                onClick={() => setStatusFilter('All')}
              >
                All
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Export Buttons */}
      <ExportButtons 
        data={filteredData} 
        filename="audit-schedule" 
        title="Audit Schedule Report"
      />

      {/* Data Table */}
      <DataTable 
        columns={columns} 
        data={filteredData}
        onRowClick={handleRowClick}
      />

      {/* Audit Details Modal */}
      {showModal && selectedAudit && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content audit-details" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3><FaClipboardList /> Audit Details</h3>
              <button className="close-btn" onClick={() => setShowModal(false)}>&times;</button>
            </div>
            <div className="modal-body">
              <div className="detail-grid">
                <div className="detail-section">
                  <h4>Basic Information</h4>
                  <div className="info-grid">
                    <div><strong>Audit ID:</strong> {selectedAudit.id}</div>
                    <div><strong>Title:</strong> {selectedAudit.auditTitle}</div>
                    <div><strong>Type:</strong> {selectedAudit.auditType}</div>
                    <div><strong>Department:</strong> {selectedAudit.department}</div>
                    <div><strong>Auditor:</strong> {selectedAudit.auditor}</div>
                    <div><strong>Priority:</strong> 
                      <span className={`badge ${
                        selectedAudit.priority === 'Critical' ? 'badge-danger' :
                        selectedAudit.priority === 'High' ? 'badge-warning' :
                        'badge-info'
                      }`} style={{ marginLeft: '10px' }}>
                        {selectedAudit.priority}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="detail-section">
                  <h4>Schedule & Progress</h4>
                  <div className="info-grid">
                    <div><strong>Start Date:</strong> {selectedAudit.scheduledDate}</div>
                    <div><strong>End Date:</strong> {selectedAudit.endDate}</div>
                    <div><strong>Status:</strong> 
                      <span className={`badge ${
                        selectedAudit.status === 'Completed' ? 'badge-success' :
                        selectedAudit.status === 'In Progress' ? 'badge-primary' :
                        selectedAudit.status === 'Overdue' ? 'badge-danger' :
                        'badge-secondary'
                      }`} style={{ marginLeft: '10px' }}>
                        {selectedAudit.status}
                      </span>
                    </div>
                    <div><strong>Progress:</strong> {selectedAudit.completionPercentage}%</div>
                    <div><strong>Estimated Hours:</strong> {selectedAudit.estimatedHours}</div>
                    <div><strong>Actual Hours:</strong> {selectedAudit.actualHours}</div>
                  </div>
                </div>

                <div className="detail-section full-width">
                  <h4>Audit Scope</h4>
                  <p>{selectedAudit.scope}</p>
                </div>

                <div className="detail-section">
                  <h4>Resources</h4>
                  <div className="resource-list">
                    {selectedAudit.resources.map((resource, index) => (
                      <span key={index} className="badge badge-outline" style={{ margin: '2px' }}>
                        <FaUsers /> {resource}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="detail-section">
                  <h4>Results Summary</h4>
                  <div className="info-grid">
                    <div><strong>Total Findings:</strong> {selectedAudit.findings}</div>
                    <div><strong>Recommendations:</strong> {selectedAudit.recommendations}</div>
                    <div><strong>Completion Rate:</strong> {selectedAudit.completionPercentage}%</div>
                    <div><strong>Efficiency:</strong> 
                      {selectedAudit.actualHours > 0 
                        ? Math.round((selectedAudit.estimatedHours / selectedAudit.actualHours) * 100)
                        : 100}%
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
                Close
              </button>
              <button className="btn btn-primary">
                View Full Report
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InternalAudit;
