import React, { useState } from 'react';
import { FaFileAlt, FaChartBar, FaDownload, FaPrint, FaShare, FaSearch, FaFilter, FaCalendarAlt, FaExclamationTriangle } from "react-icons/fa";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import DataTable from "../../components/common/DataTable";
import ExportButtons from "../../components/common/ExportButtons";
import { auditFindingsData, auditScheduleData, generateAuditReport, riskDashboardData } from '../../data/auditData';

const AuditReports = () => {
  const [selectedReport, setSelectedReport] = useState(null);
  const [reportType, setReportType] = useState('Findings');
  const [auditFilter, setAuditFilter] = useState('All');
  const [severityFilter, setSeverityFilter] = useState('All');
  const [showModal, setShowModal] = useState(false);

  // Filter data based on report type and filters
  const getReportData = () => {
    if (reportType === 'Findings') {
      return auditFindingsData.filter(finding => {
        const auditMatch = auditFilter === 'All' || finding.auditId === auditFilter;
        const severityMatch = severityFilter === 'All' || finding.severity === severityFilter;
        return auditMatch && severityMatch;
      });
    } else {
      return auditScheduleData;
    }
  };

  const filteredData = getReportData();

  // Define columns based on report type
  const getColumns = () => {
    if (reportType === 'Findings') {
      return [
        { 
          key: 'id', 
          label: 'Finding ID',
          render: (value) => <strong>{value}</strong>
        },
        { 
          key: 'auditTitle', 
          label: 'Audit',
          render: (value) => (
            <div style={{ maxWidth: '150px' }}>
              <strong>{value.split(' - ')[0]}</strong>
              <br />
              <small className="text-muted">{value.split(' - ')[1] || ''}</small>
            </div>
          )
        },
        { 
          key: 'finding', 
          label: 'Finding',
          render: (value) => (
            <div style={{ maxWidth: '200px' }}>
              {value}
            </div>
          )
        },
        { 
          key: 'category', 
          label: 'Category',
          render: (value) => (
            <span className={`badge ${
              value === 'Security' ? 'badge-danger' :
              value === 'Compliance' ? 'badge-warning' :
              value === 'Operations' ? 'badge-info' :
              'badge-secondary'
            }`}>
              {value}
            </span>
          )
        },
        { 
          key: 'severity', 
          label: 'Severity',
          render: (value) => (
            <span className={`badge ${
              value === 'Critical' ? 'badge-danger' :
              value === 'Major' ? 'badge-warning' :
              value === 'Moderate' ? 'badge-info' :
              'badge-success'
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
              value === 'Closed' ? 'badge-success' :
              value === 'In Progress' ? 'badge-primary' :
              'badge-warning'
            }`}>
              {value}
            </span>
          )
        },
        { key: 'responsible', label: 'Responsible' },
        { key: 'targetDate', label: 'Target Date' },
        { 
          key: 'riskRating', 
          label: 'Risk Rating',
          render: (value) => (
            <span className={`badge badge-outline ${
              value === 'High' ? 'badge-danger' :
              value === 'Medium' ? 'badge-warning' :
              'badge-success'
            }`}>
              {value}
            </span>
          )
        }
      ];
    } else {
      return [
        { key: 'id', label: 'Audit ID' },
        { key: 'auditTitle', label: 'Audit Title' },
        { key: 'auditType', label: 'Type' },
        { key: 'status', label: 'Status' },
        { key: 'findings', label: 'Findings' },
        { key: 'recommendations', label: 'Recommendations' },
        { key: 'completionPercentage', label: 'Completion %' }
      ];
    }
  };

  const handleRowClick = (item) => {
    setSelectedReport(item);
    setShowModal(true);
  };

  const handleGenerateReport = (auditId) => {
    const report = generateAuditReport(auditId);
    if (report) {
      console.log('Generated report:', report);
      alert('Full audit report generated successfully!');
    }
  };

  // Generate summary statistics
  const getSummaryStats = () => {
    if (reportType === 'Findings') {
      const totalFindings = auditFindingsData.length;
      const criticalFindings = auditFindingsData.filter(f => f.severity === 'Critical').length;
      const majorFindings = auditFindingsData.filter(f => f.severity === 'Major').length;
      const openFindings = auditFindingsData.filter(f => f.status === 'Open').length;
      const closedFindings = auditFindingsData.filter(f => f.status === 'Closed').length;
      
      return [
        { title: 'Total Findings', value: totalFindings, color: '#007bff' },
        { title: 'Critical Findings', value: criticalFindings, color: '#dc3545' },
        { title: 'Major Findings', value: majorFindings, color: '#fd7e14' },
        { title: 'Open Findings', value: openFindings, color: '#ffc107' },
        { title: 'Closed Findings', value: closedFindings, color: '#28a745' }
      ];
    } else {
      const totalAudits = auditScheduleData.length;
      const completedAudits = auditScheduleData.filter(a => a.status === 'Completed').length;
      const inProgressAudits = auditScheduleData.filter(a => a.status === 'In Progress').length;
      const overdueAudits = auditScheduleData.filter(a => a.status === 'Overdue').length;
      
      return [
        { title: 'Total Audits', value: totalAudits, color: '#007bff' },
        { title: 'Completed', value: completedAudits, color: '#28a745' },
        { title: 'In Progress', value: inProgressAudits, color: '#ffc107' },
        { title: 'Overdue', value: overdueAudits, color: '#dc3545' }
      ];
    }
  };

  const summaryStats = getSummaryStats();

  // Chart data for audit effectiveness
  const findingsBySeverity = [
    { severity: 'Critical', count: auditFindingsData.filter(f => f.severity === 'Critical').length },
    { severity: 'Major', count: auditFindingsData.filter(f => f.severity === 'Major').length },
    { severity: 'Moderate', count: auditFindingsData.filter(f => f.severity === 'Moderate').length },
    { severity: 'Minor', count: auditFindingsData.filter(f => f.severity === 'Minor').length }
  ];

  const findingsByCategory = [
    { category: 'Security', count: auditFindingsData.filter(f => f.category === 'Security').length },
    { category: 'Compliance', count: auditFindingsData.filter(f => f.category === 'Compliance').length },
    { category: 'Operations', count: auditFindingsData.filter(f => f.category === 'Operations').length },
    { category: 'Credit', count: auditFindingsData.filter(f => f.category === 'Credit').length }
  ];

  const auditOptions = ['All', ...auditScheduleData.map(audit => audit.id)];
  const severityOptions = ['All', 'Critical', 'Major', 'Moderate', 'Minor'];

  const pieChartColors = ['#dc3545', '#fd7e14', '#ffc107', '#28a745'];

  return (
    <div className="audit-reports">
      <div className="page-header">
        <h2><FaFileAlt /> Audit Reports</h2>
        <div className="header-actions">
          <button className="btn btn-secondary">
            <FaPrint /> Print Report
          </button>
          <button className="btn btn-primary">
            <FaDownload /> Download All Reports
          </button>
        </div>
      </div>

      {/* Report Type Selection */}
      <div className="report-type-selection">
        <div className="btn-group">
          <button 
            className={`btn ${reportType === 'Findings' ? 'btn-primary' : 'btn-outline-primary'}`}
            onClick={() => setReportType('Findings')}
          >
            <FaExclamationTriangle /> Findings Report
          </button>
          <button 
            className={`btn ${reportType === 'Audits' ? 'btn-primary' : 'btn-outline-primary'}`}
            onClick={() => setReportType('Audits')}
          >
            <FaChartBar /> Audit Summary Report
          </button>
        </div>
      </div>

      {/* Summary Statistics */}
      <div className="summary-grid">
        {summaryStats.map((stat, index) => (
          <div key={index} className="stat-card">
            <div className="stat-icon" style={{ backgroundColor: stat.color }}>
              <FaChartBar />
            </div>
            <div className="stat-content">
              <h3>{stat.value}</h3>
              <p>{stat.title}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Report Analytics Charts */}
      <div className="report-analytics">
        <div className="dashboard-charts">
          <div className="chart-container">
            <div className="chart-header">
              <h4>Findings by Severity</h4>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={findingsBySeverity}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="severity" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#007bff" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-container">
            <div className="chart-header">
              <h4>Findings by Category</h4>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={findingsByCategory}
                  dataKey="count"
                  nameKey="category"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label={({ category, count }) => `${category}: ${count}`}
                >
                  {findingsByCategory.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={pieChartColors[index % pieChartColors.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-container large">
            <div className="chart-header">
              <h4>Audit Effectiveness Trend</h4>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={riskDashboardData.auditEffectiveness}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="quarter" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="planned" stroke="#007bff" strokeWidth={3} name="Planned Audits" />
                <Line type="monotone" dataKey="completed" stroke="#28a745" strokeWidth={3} name="Completed Audits" />
                <Line type="monotone" dataKey="findings" stroke="#ffc107" strokeWidth={3} name="Total Findings" />
                <Line type="monotone" dataKey="resolved" stroke="#17a2b8" strokeWidth={3} name="Resolved Issues" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Key Insights */}
      <div className="report-insights">
        <h4><FaChartBar /> Key Insights & Trends</h4>
        <div className="insights-grid">
          <div className="insight-card">
            <h5>Audit Performance</h5>
            <div className="metrics-list">
              <div className="metric-item">
                <span className="metric-label">Average Completion Time</span>
                <span className="metric-value">18 days</span>
              </div>
              <div className="metric-item">
                <span className="metric-label">Audit Effectiveness Score</span>
                <span className="metric-value">87%</span>
              </div>
              <div className="metric-item">
                <span className="metric-label">Finding Resolution Rate</span>
                <span className="metric-value">89%</span>
              </div>
              <div className="metric-item">
                <span className="metric-label">Repeat Issues</span>
                <span className="metric-value">12%</span>
              </div>
            </div>
          </div>
          
          <div className="insight-card">
            <h5>Risk Areas</h5>
            <div className="risk-areas-list">
              <div className="risk-area-item">
                <span className="area-name">IT Security</span>
                <div className="area-bar">
                  <div className="area-fill" style={{ width: '85%', backgroundColor: '#dc3545' }}></div>
                </div>
                <span className="area-score">High Risk</span>
              </div>
              <div className="risk-area-item">
                <span className="area-name">Compliance</span>
                <div className="area-bar">
                  <div className="area-fill" style={{ width: '70%', backgroundColor: '#ffc107' }}></div>
                </div>
                <span className="area-score">Medium Risk</span>
              </div>
              <div className="risk-area-item">
                <span className="area-name">Operations</span>
                <div className="area-bar">
                  <div className="area-fill" style={{ width: '45%', backgroundColor: '#28a745' }}></div>
                </div>
                <span className="area-score">Low Risk</span>
              </div>
            </div>
          </div>

          <div className="insight-card">
            <h5>Recommendations</h5>
            <ul className="recommendations-list">
              <li>Enhance IT security controls and monitoring</li>
              <li>Implement automated compliance tracking</li>
              <li>Increase audit frequency for high-risk areas</li>
              <li>Strengthen management response tracking</li>
              <li>Develop predictive risk analytics</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Filters */}
      {reportType === 'Findings' && (
        <div className="filters-section">
          <div className="filter-row">
            <div>
              <label><FaFilter /> Audit:</label>
              <select 
                value={auditFilter} 
                onChange={(e) => setAuditFilter(e.target.value)}
                className="form-control"
              >
                {auditOptions.map(audit => (
                  <option key={audit} value={audit}>{audit}</option>
                ))}
              </select>
            </div>
            <div>
              <label>Severity:</label>
              <select 
                value={severityFilter} 
                onChange={(e) => setSeverityFilter(e.target.value)}
                className="form-control"
              >
                {severityOptions.map(severity => (
                  <option key={severity} value={severity}>{severity}</option>
                ))}
              </select>
            </div>
            <div>
              <label>Quick Filters:</label>
              <div className="btn-group">
                <button 
                  className={`btn btn-sm ${severityFilter === 'Critical' ? 'btn-danger' : 'btn-outline-danger'}`}
                  onClick={() => setSeverityFilter('Critical')}
                >
                  Critical
                </button>
                <button 
                  className={`btn btn-sm ${severityFilter === 'Major' ? 'btn-warning' : 'btn-outline-warning'}`}
                  onClick={() => setSeverityFilter('Major')}
                >
                  Major
                </button>
                <button 
                  className={`btn btn-sm ${severityFilter === 'All' ? 'btn-secondary' : 'btn-outline-secondary'}`}
                  onClick={() => setSeverityFilter('All')}
                >
                  All
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Export Buttons */}
      <ExportButtons 
        data={filteredData} 
        filename={`audit-${reportType.toLowerCase()}-report`} 
        title={`Audit ${reportType} Report`}
      />

      {/* Data Table */}
      <DataTable 
        columns={getColumns()} 
        data={filteredData}
        onRowClick={handleRowClick}
      />

      {/* Report Details Modal */}
      {showModal && selectedReport && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content report-details" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3><FaFileAlt /> {reportType === 'Findings' ? 'Finding' : 'Audit'} Details</h3>
              <button className="close-btn" onClick={() => setShowModal(false)}>&times;</button>
            </div>
            <div className="modal-body">
              {reportType === 'Findings' ? (
                <div className="detail-grid">
                  <div className="detail-section">
                    <h4>Finding Information</h4>
                    <div className="info-grid">
                      <div><strong>Finding ID:</strong> {selectedReport.id}</div>
                      <div><strong>Audit:</strong> {selectedReport.auditTitle}</div>
                      <div><strong>Category:</strong> {selectedReport.category}</div>
                      <div><strong>Severity:</strong> 
                        <span className={`badge ${
                          selectedReport.severity === 'Critical' ? 'badge-danger' :
                          selectedReport.severity === 'Major' ? 'badge-warning' :
                          'badge-info'
                        }`} style={{ marginLeft: '10px' }}>
                          {selectedReport.severity}
                        </span>
                      </div>
                      <div><strong>Risk Rating:</strong> {selectedReport.riskRating}</div>
                      <div><strong>Status:</strong> 
                        <span className={`badge ${
                          selectedReport.status === 'Closed' ? 'badge-success' :
                          selectedReport.status === 'In Progress' ? 'badge-primary' :
                          'badge-warning'
                        }`} style={{ marginLeft: '10px' }}>
                          {selectedReport.status}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="detail-section">
                    <h4>Management Response</h4>
                    <div className="info-grid">
                      <div><strong>Responsible:</strong> {selectedReport.responsible}</div>
                      <div><strong>Target Date:</strong> {selectedReport.targetDate}</div>
                      <div><strong>Implementation Date:</strong> {selectedReport.implementationDate || 'Pending'}</div>
                    </div>
                  </div>

                  <div className="detail-section full-width">
                    <h4>Finding Description</h4>
                    <p>{selectedReport.description}</p>
                  </div>

                  <div className="detail-section full-width">
                    <h4>Recommendation</h4>
                    <p>{selectedReport.recommendation}</p>
                  </div>

                  <div className="detail-section full-width">
                    <h4>Management Response</h4>
                    <p>{selectedReport.managementResponse}</p>
                  </div>

                  <div className="detail-section full-width">
                    <h4>Business Impact</h4>
                    <p>{selectedReport.businessImpact}</p>
                  </div>
                </div>
              ) : (
                <div className="detail-grid">
                  <div className="detail-section">
                    <h4>Audit Summary</h4>
                    <div className="info-grid">
                      <div><strong>Audit ID:</strong> {selectedReport.id}</div>
                      <div><strong>Title:</strong> {selectedReport.auditTitle}</div>
                      <div><strong>Type:</strong> {selectedReport.auditType}</div>
                      <div><strong>Status:</strong> {selectedReport.status}</div>
                      <div><strong>Findings:</strong> {selectedReport.findings}</div>
                      <div><strong>Recommendations:</strong> {selectedReport.recommendations}</div>
                    </div>
                  </div>
                  <div className="audit-actions">
                    <button 
                      className="btn btn-primary"
                      onClick={() => handleGenerateReport(selectedReport.id)}
                    >
                      <FaDownload /> Generate Full Report
                    </button>
                  </div>
                </div>
              )}
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
                Close
              </button>
              <button className="btn btn-info">
                <FaShare /> Share Report
              </button>
              <button className="btn btn-primary">
                <FaPrint /> Print Report
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AuditReports;
