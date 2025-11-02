import React, { useState } from 'react';
import { FaFileAlt, FaChartBar, FaDownload, FaEye, FaCalendarAlt, FaUsers, FaCheckCircle, FaClock, FaTimesCircle, FaExclamationTriangle, FaShieldAlt, FaArrowUp, FaArrowDown } from 'react-icons/fa';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area, ResponsiveContainer } from 'recharts';
import ExportButtons from "../../components/common/ExportButtons";
import { documentReportsData, getDocumentInsights, getExpiringDocuments, getKYCComplianceRate } from '../../data/documentKycData';

const DocumentReports = () => {
  const [selectedTimeframe, setSelectedTimeframe] = useState('6months');
  const [selectedMetric, setSelectedMetric] = useState('verification');

  const insights = getDocumentInsights();
  const expiringDocuments = getExpiringDocuments(30);
  const kycComplianceRate = getKYCComplianceRate();

  const COLORS = ['#10B981', '#F59E0B', '#EF4444', '#6366F1', '#8B5CF6', '#EC4899'];

  const stats = [
    {
      title: 'Total Documents',
      value: documentReportsData.overview.totalDocuments,
      icon: <FaFileAlt className="text-blue-600" />,
      color: 'bg-blue-50',
      trend: '+12%',
      trendUp: true
    },
    {
      title: 'Verified Documents',
      value: documentReportsData.overview.verifiedDocuments,
      icon: <FaCheckCircle className="text-green-600" />,
      color: 'bg-green-50',
      trend: '+8%',
      trendUp: true
    },
    {
      title: 'KYC Completed',
      value: documentReportsData.overview.kycCompleted,
      icon: <FaUsers className="text-purple-600" />,
      color: 'bg-purple-50',
      trend: '+15%',
      trendUp: true
    },
    {
      title: 'Compliance Rate',
      value: `${documentReportsData.complianceMetrics.kycComplianceRate}%`,
      icon: <FaShieldAlt className="text-indigo-600" />,
      color: 'bg-indigo-50',
      trend: '+3%',
      trendUp: true
    }
  ];

  const complianceMetrics = [
    {
      name: 'KYC Compliance Rate',
      value: documentReportsData.complianceMetrics.kycComplianceRate,
      target: 95,
      unit: '%'
    },
    {
      name: 'Document Verification Rate',
      value: documentReportsData.complianceMetrics.documentVerificationRate,
      target: 85,
      unit: '%'
    },
    {
      name: 'NRB Compliance Score',
      value: documentReportsData.complianceMetrics.nrbComplianceScore,
      target: 90,
      unit: '%'
    },
    {
      name: 'Average Processing Time',
      value: documentReportsData.complianceMetrics.averageProcessingTime,
      target: 5,
      unit: ' days'
    },
    {
      name: 'Error Rate',
      value: documentReportsData.complianceMetrics.errorRate,
      target: 5,
      unit: '%'
    },
    {
      name: 'Customer Satisfaction',
      value: documentReportsData.complianceMetrics.customerSatisfaction,
      target: 4,
      unit: '/5'
    }
  ];

  return (
    <div className="document-reports-container">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Document Reports</h1>
          <p className="page-subtitle">
            Comprehensive document management analytics and compliance reports
          </p>
        </div>
        <div className="header-actions">
          <div className="timeframe-selector">
            <select
              value={selectedTimeframe}
              onChange={(e) => setSelectedTimeframe(e.target.value)}
              className="filter-select"
            >
              <option value="1month">Last Month</option>
              <option value="3months">Last 3 Months</option>
              <option value="6months">Last 6 Months</option>
              <option value="1year">Last Year</option>
            </select>
          </div>
          <ExportButtons 
            data={documentReportsData}
            filename="document_reports_analytics"
            title="Document Management Analytics Report"
          />
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className={`stat-card ${stat.color}`}>
            <div className="stat-icon">
              {stat.icon}
            </div>
            <div className="stat-content">
              <div className="stat-value">{stat.value}</div>
              <div className="stat-title">{stat.title}</div>
              <div className="stat-trend">
                {stat.trendUp ? (
                  <FaArrowUp className="text-green-500 mr-1" />
                ) : (
                  <FaArrowDown className="text-red-500 mr-1" />
                )}
                <span className={stat.trendUp ? 'text-green-600' : 'text-red-600'}>
                  {stat.trend}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Insights and Alerts */}
      {insights.length > 0 && (
        <div className="alerts-section">
          <h2 className="section-title">Key Insights & Alerts</h2>
          <div className="alerts-grid">
            {insights.map((insight, index) => (
              <div key={index} className={`alert-card alert-${insight.type}`}>
                <div className="alert-icon">
                  {insight.type === 'warning' && <FaExclamationTriangle />}
                  {insight.type === 'info' && <FaFileAlt />}
                  {insight.type === 'error' && <FaTimesCircle />}
                </div>
                <div className="alert-content">
                  <div className="alert-title">{insight.title}</div>
                  <div className="alert-message">{insight.message}</div>
                  <div className="alert-action">{insight.action}</div>
                </div>
                <div className="alert-priority">
                  <span className={`priority-badge priority-${insight.priority.toLowerCase()}`}>
                    {insight.priority}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Charts Section */}
      <div className="charts-section">
        <div className="charts-grid">
          {/* Document Type Distribution */}
          <div className="chart-card">
            <div className="chart-header">
              <h3 className="chart-title">Document Types Distribution</h3>
              <div className="chart-actions">
                <button className="chart-action-btn">
                  <FaEye />
                </button>
                <button className="chart-action-btn">
                  <FaDownload />
                </button>
              </div>
            </div>
            <div className="chart-content">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={documentReportsData.documentTypes}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ type, percentage }) => `${type} (${percentage}%)`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="count"
                  >
                    {documentReportsData.documentTypes.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Verification Trends */}
          <div className="chart-card">
            <div className="chart-header">
              <h3 className="chart-title">Verification Trends</h3>
              <div className="chart-actions">
                <button className="chart-action-btn">
                  <FaEye />
                </button>
                <button className="chart-action-btn">
                  <FaDownload />
                </button>
              </div>
            </div>
            <div className="chart-content">
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={documentReportsData.verificationTrends}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="submitted" stroke="#3B82F6" strokeWidth={2} name="Submitted" />
                  <Line type="monotone" dataKey="verified" stroke="#10B981" strokeWidth={2} name="Verified" />
                  <Line type="monotone" dataKey="rejected" stroke="#EF4444" strokeWidth={2} name="Rejected" />
                  <Line type="monotone" dataKey="pending" stroke="#F59E0B" strokeWidth={2} name="Pending" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Document Status Overview */}
          <div className="chart-card">
            <div className="chart-header">
              <h3 className="chart-title">Document Status Overview</h3>
              <div className="chart-actions">
                <button className="chart-action-btn">
                  <FaEye />
                </button>
                <button className="chart-action-btn">
                  <FaDownload />
                </button>
              </div>
            </div>
            <div className="chart-content">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={documentReportsData.documentTypes}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="type" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="count" fill="#3B82F6" name="Total Documents" />
                  <Bar dataKey="verificationRate" fill="#10B981" name="Verification Rate %" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Risk Analysis */}
          <div className="chart-card">
            <div className="chart-header">
              <h3 className="chart-title">Risk Analysis Distribution</h3>
              <div className="chart-actions">
                <button className="chart-action-btn">
                  <FaEye />
                </button>
                <button className="chart-action-btn">
                  <FaDownload />
                </button>
              </div>
            </div>
            <div className="chart-content">
              <div className="risk-analysis-grid">
                <div className="risk-item">
                  <div className="risk-label">Low Risk</div>
                  <div className="risk-value text-green-600">{documentReportsData.riskAnalysis.lowRisk}</div>
                </div>
                <div className="risk-item">
                  <div className="risk-label">Medium Risk</div>
                  <div className="risk-value text-yellow-600">{documentReportsData.riskAnalysis.mediumRisk}</div>
                </div>
                <div className="risk-item">
                  <div className="risk-label">High Risk</div>
                  <div className="risk-value text-red-600">{documentReportsData.riskAnalysis.highRisk}</div>
                </div>
                <div className="risk-item">
                  <div className="risk-label">Compliance Issues</div>
                  <div className="risk-value text-orange-600">{documentReportsData.riskAnalysis.complianceIssues}</div>
                </div>
                <div className="risk-item">
                  <div className="risk-label">Fraud Detected</div>
                  <div className="risk-value text-red-600">{documentReportsData.riskAnalysis.fraudDetected}</div>
                </div>
                <div className="risk-item">
                  <div className="risk-label">Suspicious Activities</div>
                  <div className="risk-value text-purple-600">{documentReportsData.riskAnalysis.suspiciousActivities}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Compliance Metrics */}
      <div className="compliance-section">
        <h2 className="section-title">Compliance Metrics</h2>
        <div className="compliance-metrics-grid">
          {complianceMetrics.map((metric, index) => (
            <div key={index} className="compliance-metric-card">
              <div className="metric-header">
                <div className="metric-name">{metric.name}</div>
                <div className="metric-target">Target: {metric.target}{metric.unit}</div>
              </div>
              <div className="metric-content">
                <div className="metric-value">
                  {metric.value}{metric.unit}
                </div>
                <div className="metric-progress">
                  <div className="progress-bar">
                    <div 
                      className={`progress-fill ${metric.value >= metric.target ? 'bg-green-500' : metric.value >= metric.target * 0.8 ? 'bg-yellow-500' : 'bg-red-500'}`}
                      style={{ width: `${Math.min((metric.value / metric.target) * 100, 100)}%` }}
                    ></div>
                  </div>
                  <div className={`progress-status ${metric.value >= metric.target ? 'text-green-600' : metric.value >= metric.target * 0.8 ? 'text-yellow-600' : 'text-red-600'}`}>
                    {metric.value >= metric.target ? 'On Track' : metric.value >= metric.target * 0.8 ? 'Needs Attention' : 'Critical'}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Expiring Documents */}
      {expiringDocuments.length > 0 && (
        <div className="expiring-section">
          <h2 className="section-title">Documents Expiring Soon</h2>
          <div className="expiring-documents-table">
            <div className="table-header">
              <div className="header-cell">Customer ID</div>
              <div className="header-cell">Document Type</div>
              <div className="header-cell">Expiry Date</div>
              <div className="header-cell">Days Remaining</div>
              <div className="header-cell">Status</div>
            </div>
            {documentReportsData.expiringDocuments.map((doc, index) => (
              <div key={index} className="table-row">
                <div className="table-cell">{doc.customerId}</div>
                <div className="table-cell">{doc.documentType}</div>
                <div className="table-cell">{new Date(doc.expiryDate).toLocaleDateString('en-US')}</div>
                <div className="table-cell">
                  <span className={`days-badge ${doc.daysRemaining <= 30 ? 'bg-red-100 text-red-800' : doc.daysRemaining <= 60 ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}`}>
                    {doc.daysRemaining} days
                  </span>
                </div>
                <div className="table-cell">
                  <span className={`status-badge ${doc.daysRemaining <= 30 ? 'bg-red-100 text-red-800' : doc.daysRemaining <= 60 ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}`}>
                    {doc.daysRemaining <= 30 ? 'Urgent' : doc.daysRemaining <= 60 ? 'Warning' : 'Normal'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Summary Report */}
      <div className="summary-section">
        <h2 className="section-title">Executive Summary</h2>
        <div className="summary-content">
          <div className="summary-item">
            <h4>Document Management Overview</h4>
            <p>
              Total of {documentReportsData.overview.totalDocuments} documents processed with {documentReportsData.overview.verifiedDocuments} successfully verified. 
              Current verification rate stands at {documentReportsData.complianceMetrics.documentVerificationRate}% with an average processing time of {documentReportsData.complianceMetrics.averageProcessingTime} days.
            </p>
          </div>
          <div className="summary-item">
            <h4>KYC Compliance Status</h4>
            <p>
              KYC compliance rate is {documentReportsData.complianceMetrics.kycComplianceRate}% with {documentReportsData.overview.kycCompleted} customers having completed full verification. 
              {documentReportsData.overview.kycPending} KYC verifications are currently pending review.
            </p>
          </div>
          <div className="summary-item">
            <h4>Risk Assessment</h4>
            <p>
              Risk distribution shows {documentReportsData.riskAnalysis.lowRisk} low-risk, {documentReportsData.riskAnalysis.mediumRisk} medium-risk, and {documentReportsData.riskAnalysis.highRisk} high-risk profiles. 
              {documentReportsData.riskAnalysis.complianceIssues} compliance issues identified with {documentReportsData.riskAnalysis.fraudDetected} fraud cases detected.
            </p>
          </div>
          <div className="summary-item">
            <h4>Recommendations</h4>
            <ul>
              <li>Focus on completing {documentReportsData.overview.kycPending} pending KYC verifications</li>
              <li>Address {documentReportsData.overview.rejectedDocuments} rejected documents requiring resubmission</li>
              <li>Monitor {documentReportsData.expiringDocuments.length} documents expiring within 30 days</li>
              <li>Maintain NRB compliance score of {documentReportsData.complianceMetrics.nrbComplianceScore}%</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DocumentReports;
