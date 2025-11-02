import React, { useState } from 'react';
import { FaCheckCircle, FaExclamationTriangle, FaClock, FaClipboardCheck, FaSearch, FaFilter, FaFileAlt, FaCalendarAlt } from "react-icons/fa";
import { PieChart, Pie, Cell, BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import DataTable from "../../components/common/DataTable";
import ExportButtons from "../../components/common/ExportButtons";
import { complianceData, getComplianceScore, riskDashboardData } from '../../data/auditData';

const ComplianceMonitoring = () => {
  const [selectedCompliance, setSelectedCompliance] = useState(null);
  const [statusFilter, setStatusFilter] = useState('All');
  const [departmentFilter, setDepartmentFilter] = useState('All');
  const [showModal, setShowModal] = useState(false);

  const complianceScore = getComplianceScore();

  // Filter data based on selected filters
  const filteredData = complianceData.filter(item => {
    const statusMatch = statusFilter === 'All' || item.status === statusFilter;
    const departmentMatch = departmentFilter === 'All' || item.department === departmentFilter;
    return statusMatch && departmentMatch;
  });

  const columns = [
    { 
      key: 'id', 
      label: 'Compliance ID',
      render: (value) => <strong>{value}</strong>
    },
    { 
      key: 'regulation', 
      label: 'Regulation',
      render: (value) => (
        <div style={{ maxWidth: '200px' }}>
          <strong>{value.split(' (')[0]}</strong>
          <br />
          <small className="text-muted">{value.includes('(') ? value.split('(')[1].replace(')', '') : ''}</small>
        </div>
      )
    },
    { 
      key: 'requirement', 
      label: 'Requirement',
      render: (value) => (
        <div style={{ maxWidth: '250px', fontSize: '0.9em' }}>
          {value}
        </div>
      )
    },
    { key: 'department', label: 'Department' },
    { 
      key: 'frequency', 
      label: 'Frequency',
      render: (value) => (
        <span className={`badge ${
          value === 'Daily' ? 'badge-primary' :
          value === 'Weekly' ? 'badge-info' :
          value === 'Monthly' ? 'badge-warning' :
          value === 'Quarterly' ? 'badge-secondary' :
          'badge-light'
        }`}>
          {value}
        </span>
      )
    },
    { 
      key: 'status', 
      label: 'Status',
      render: (value) => (
        <span className={`badge ${
          value === 'Compliant' ? 'badge-success' :
          value === 'Pending' ? 'badge-warning' :
          value === 'Overdue' ? 'badge-danger' :
          'badge-secondary'
        }`}>
          {value}
        </span>
      )
    },
    { key: 'lastSubmission', label: 'Last Submission' },
    { key: 'nextDueDate', label: 'Next Due Date' },
    { key: 'responsible', label: 'Responsible Person' },
    { 
      key: 'penalties', 
      label: 'Penalties',
      render: (value) => (
        <span className={value > 0 ? 'text-danger' : 'text-success'}>
          {value > 0 ? `${value} penalty(s)` : 'None'}
        </span>
      )
    }
  ];

  const handleRowClick = (compliance) => {
    setSelectedCompliance(compliance);
    setShowModal(true);
  };

  const summaryCards = [
    {
      title: 'Overall Compliance Score',
      value: `${complianceScore.score}%`,
      icon: <FaCheckCircle />,
      color: complianceScore.score >= 90 ? '#28a745' : complianceScore.score >= 70 ? '#ffc107' : '#dc3545',
      change: `${complianceScore.compliantItems}/${complianceScore.totalItems} compliant`
    },
    {
      title: 'Compliant Items',
      value: complianceScore.compliantItems,
      icon: <FaCheckCircle />,
      color: '#28a745',
      change: 'Meeting requirements'
    },
    {
      title: 'Pending Items',
      value: complianceScore.pendingItems,
      icon: <FaClock />,
      color: '#ffc107',
      change: 'Requires attention'
    },
    {
      title: 'Overdue Items',
      value: complianceScore.overdueItems,
      icon: <FaExclamationTriangle />,
      color: '#dc3545',
      change: 'Immediate action needed'
    }
  ];

  const statusOptions = ['All', 'Compliant', 'Pending', 'Overdue', 'Non-Compliant'];
  const departments = [...new Set(complianceData.map(item => item.department))];
  const departmentOptions = ['All', ...departments];

  const complianceStatusData = [
    { name: 'Compliant', value: complianceScore.compliantItems, color: '#28a745' },
    { name: 'Pending', value: complianceScore.pendingItems, color: '#ffc107' },
    { name: 'Overdue', value: complianceScore.overdueItems, color: '#dc3545' }
  ];

  const complianceByDepartment = departments.map(dept => ({
    department: dept,
    compliant: complianceData.filter(item => item.department === dept && item.status === 'Compliant').length,
    pending: complianceData.filter(item => item.department === dept && item.status === 'Pending').length,
    overdue: complianceData.filter(item => item.department === dept && item.status === 'Overdue').length,
    total: complianceData.filter(item => item.department === dept).length
  }));

  return (
    <div className="compliance-monitoring">
      <div className="page-header">
        <h2><FaClipboardCheck /> Compliance Monitoring</h2>
        <div className="header-actions">
          <button className="btn btn-secondary">
            <FaFileAlt /> Generate Compliance Report
          </button>
          <button className="btn btn-primary">
            <FaCalendarAlt /> Schedule Review
          </button>
        </div>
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

      {/* Compliance Dashboard */}
      <div className="compliance-dashboard">
        <div className="dashboard-charts">
          <div className="chart-container">
            <div className="chart-header">
              <h4>Compliance Status Distribution</h4>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={complianceStatusData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label={({ name, value }) => `${name}: ${value}`}
                >
                  {complianceStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-container">
            <div className="chart-header">
              <h4>Compliance by Department</h4>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={complianceByDepartment}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="department" angle={-45} textAnchor="end" height={80} />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="compliant" fill="#28a745" name="Compliant" />
                <Bar dataKey="pending" fill="#ffc107" name="Pending" />
                <Bar dataKey="overdue" fill="#dc3545" name="Overdue" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-container large">
            <div className="chart-header">
              <h4>Compliance Score Trend</h4>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={riskDashboardData.complianceStatus}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="regulation" angle={-45} textAnchor="end" height={80} />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="compliant" stroke="#28a745" strokeWidth={3} name="Compliance %" />
                <Line type="monotone" dataKey="nonCompliant" stroke="#dc3545" strokeWidth={3} name="Non-Compliance %" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Compliance Analysis */}
      <div className="compliance-analysis">
        <h4><FaClipboardCheck /> Compliance Analysis</h4>
        <div className="analysis-grid">
          <div className="analysis-card">
            <h5>Regulatory Categories</h5>
            <div className="regulatory-categories">
              <div className="category-item">
                <span className="category-name">NRB Directives</span>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: '85%', backgroundColor: '#28a745' }}></div>
                </div>
                <span className="category-score">85%</span>
              </div>
              <div className="category-item">
                <span className="category-name">AML/CFT</span>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: '92%', backgroundColor: '#28a745' }}></div>
                </div>
                <span className="category-score">92%</span>
              </div>
              <div className="category-item">
                <span className="category-name">Corporate Governance</span>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: '78%', backgroundColor: '#ffc107' }}></div>
                </div>
                <span className="category-score">78%</span>
              </div>
              <div className="category-item">
                <span className="category-name">Consumer Protection</span>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: '88%', backgroundColor: '#28a745' }}></div>
                </div>
                <span className="category-score">88%</span>
              </div>
            </div>
          </div>

          <div className="analysis-card">
            <h5>Key Compliance Metrics</h5>
            <div className="metrics-list">
              <div className="metric-item">
                <span className="metric-label">Regulatory Violations (YTD)</span>
                <span className="metric-value text-danger">2</span>
              </div>
              <div className="metric-item">
                <span className="metric-label">Penalty Amount (रू)</span>
                <span className="metric-value text-danger">रू 25,000</span>
              </div>
              <div className="metric-item">
                <span className="metric-label">On-time Submissions</span>
                <span className="metric-value text-success">95%</span>
              </div>
              <div className="metric-item">
                <span className="metric-label">Training Completion</span>
                <span className="metric-value text-success">87%</span>
              </div>
              <div className="metric-item">
                <span className="metric-label">Policy Updates</span>
                <span className="metric-value">12 this year</span>
              </div>
              <div className="metric-item">
                <span className="metric-label">Audit Findings Resolved</span>
                <span className="metric-value text-success">89%</span>
              </div>
            </div>
          </div>

          <div className="analysis-card">
            <h5>Upcoming Deadlines</h5>
            <div className="upcoming-deadlines">
              <div className="deadline-item urgent">
                <div className="deadline-date">Mar 15</div>
                <div className="deadline-details">
                  <strong>CIB Submission</strong>
                  <small>Credit Information Bureau Report</small>
                </div>
                <span className="deadline-status urgent">Due Soon</span>
              </div>
              <div className="deadline-item normal">
                <div className="deadline-date">Mar 31</div>
                <div className="deadline-details">
                  <strong>Interest Rate Report</strong>
                  <small>Monthly Interest Spread Report</small>
                </div>
                <span className="deadline-status normal">Upcoming</span>
              </div>
              <div className="deadline-item normal">
                <div className="deadline-date">Apr 15</div>
                <div className="deadline-details">
                  <strong>Board Meeting</strong>
                  <small>Bi-monthly Board Meeting</small>
                </div>
                <span className="deadline-status normal">Scheduled</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="filters-section">
        <div className="filter-row">
          <div>
            <label><FaFilter /> Status:</label>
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
            <label>Department:</label>
            <select 
              value={departmentFilter} 
              onChange={(e) => setDepartmentFilter(e.target.value)}
              className="form-control"
            >
              {departmentOptions.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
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
                className={`btn btn-sm ${statusFilter === 'Pending' ? 'btn-warning' : 'btn-outline-warning'}`}
                onClick={() => setStatusFilter('Pending')}
              >
                Pending
              </button>
              <button 
                className={`btn btn-sm ${statusFilter === 'Compliant' ? 'btn-success' : 'btn-outline-success'}`}
                onClick={() => setStatusFilter('Compliant')}
              >
                Compliant
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Export Buttons */}
      <ExportButtons 
        data={filteredData} 
        filename="compliance-monitoring" 
        title="Compliance Monitoring Report"
      />

      {/* Data Table */}
      <DataTable 
        columns={columns} 
        data={filteredData}
        onRowClick={handleRowClick}
      />

      {/* Compliance Details Modal */}
      {showModal && selectedCompliance && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content compliance-details" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3><FaClipboardCheck /> Compliance Details</h3>
              <button className="close-btn" onClick={() => setShowModal(false)}>&times;</button>
            </div>
            <div className="modal-body">
              <div className="detail-grid">
                <div className="detail-section">
                  <h4>Regulation Information</h4>
                  <div className="info-grid">
                    <div><strong>Compliance ID:</strong> {selectedCompliance.id}</div>
                    <div><strong>Regulation:</strong> {selectedCompliance.regulation}</div>
                    <div><strong>Department:</strong> {selectedCompliance.department}</div>
                    <div><strong>Frequency:</strong> {selectedCompliance.frequency}</div>
                    <div><strong>Responsible Person:</strong> {selectedCompliance.responsible}</div>
                    <div><strong>Status:</strong> 
                      <span className={`badge ${
                        selectedCompliance.status === 'Compliant' ? 'badge-success' :
                        selectedCompliance.status === 'Pending' ? 'badge-warning' :
                        selectedCompliance.status === 'Overdue' ? 'badge-danger' :
                        'badge-secondary'
                      }`} style={{ marginLeft: '10px' }}>
                        {selectedCompliance.status}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="detail-section">
                  <h4>Timeline Information</h4>
                  <div className="info-grid">
                    <div><strong>Last Submission:</strong> {selectedCompliance.lastSubmission}</div>
                    <div><strong>Next Due Date:</strong> {selectedCompliance.nextDueDate}</div>
                    <div><strong>Penalties:</strong> 
                      <span className={selectedCompliance.penalties > 0 ? 'text-danger' : 'text-success'}>
                        {selectedCompliance.penalties > 0 ? `${selectedCompliance.penalties} penalty(s)` : 'None'}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="detail-section full-width">
                  <h4>Requirement Details</h4>
                  <p>{selectedCompliance.requirement}</p>
                </div>

                <div className="detail-section full-width">
                  <h4>Supporting Documents</h4>
                  <div className="documents-list">
                    {selectedCompliance.documents.map((doc, index) => (
                      <span key={index} className="badge badge-outline badge-info" style={{ margin: '2px' }}>
                        <FaFileAlt /> {doc}
                      </span>
                    ))}
                  </div>
                </div>

                {selectedCompliance.comments && (
                  <div className="detail-section full-width">
                    <h4>Comments</h4>
                    <div className="comments-box">
                      <p>{selectedCompliance.comments}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
                Close
              </button>
              <button className="btn btn-warning">
                Update Status
              </button>
              <button className="btn btn-primary">
                View Documents
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ComplianceMonitoring;
