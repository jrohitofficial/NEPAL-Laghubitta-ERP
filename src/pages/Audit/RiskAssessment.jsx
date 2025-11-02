import React, { useState } from 'react';
import { FaExclamationTriangle, FaShieldAlt, FaChartLine, FaEye, FaPlus, FaFilter, FaArrowUp, FaArrowDown } from "react-icons/fa";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import DataTable from "../../components/common/DataTable";
import ExportButtons from "../../components/common/ExportButtons";
import { riskAssessmentData, riskDashboardData, calculateRiskMetrics } from '../../data/auditData';

const RiskAssessment = () => {
  const [selectedRisk, setSelectedRisk] = useState(null);
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [levelFilter, setLevelFilter] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [showNewRiskForm, setShowNewRiskForm] = useState(false);

  const metrics = calculateRiskMetrics();

  // Filter data based on selected filters
  const filteredData = riskAssessmentData.filter(risk => {
    const categoryMatch = categoryFilter === 'All' || risk.category === categoryFilter;
    const levelMatch = levelFilter === 'All' || risk.riskLevel === levelFilter;
    return categoryMatch && levelMatch;
  });

  const columns = [
    { 
      key: 'id', 
      label: 'Risk ID',
      render: (value) => <strong>{value}</strong>
    },
    { key: 'riskTitle', label: 'Risk Title' },
    { 
      key: 'category', 
      label: 'Category',
      render: (value) => (
        <span className={`badge ${
          value === 'Credit' ? 'badge-primary' :
          value === 'Operational' ? 'badge-info' :
          value === 'Compliance' ? 'badge-warning' :
          value === 'Technology' ? 'badge-danger' :
          'badge-secondary'
        }`}>
          {value}
        </span>
      )
    },
    { 
      key: 'riskLevel', 
      label: 'Risk Level',
      render: (value) => (
        <span className={`badge ${
          value === 'Critical' ? 'badge-danger' :
          value === 'High' ? 'badge-warning' :
          value === 'Medium' ? 'badge-info' :
          'badge-success'
        }`}>
          {value}
        </span>
      )
    },
    { 
      key: 'riskScore', 
      label: 'Risk Score',
      render: (value) => (
        <div style={{ textAlign: 'center' }}>
          <div className={`risk-score ${
            value >= 70 ? 'critical' : 
            value >= 50 ? 'high' : 
            value >= 30 ? 'medium' : 'low'
          }`}>
            {value}
          </div>
        </div>
      )
    },
    { key: 'identifiedBy', label: 'Identified By' },
    { key: 'owner', label: 'Risk Owner' },
    { key: 'reviewDate', label: 'Review Date' },
    { 
      key: 'status', 
      label: 'Status',
      render: (value) => (
        <span className={`badge ${
          value === 'Active' ? 'badge-warning' :
          value === 'Mitigated' ? 'badge-success' :
          'badge-secondary'
        }`}>
          {value}
        </span>
      )
    },
    { 
      key: 'residualRisk', 
      label: 'Residual Risk',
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

  const handleRowClick = (risk) => {
    setSelectedRisk(risk);
    setShowModal(true);
  };

  const handleNewRisk = () => {
    setShowNewRiskForm(true);
  };

  const summaryCards = [
    {
      title: 'Total Risks',
      value: metrics.totalRisks,
      icon: <FaExclamationTriangle />,
      color: '#6c757d',
      change: '+3 new risks identified',
      trend: 'up'
    },
    {
      title: 'Critical Risks',
      value: metrics.criticalRisks,
      icon: <FaShieldAlt />,
      color: '#dc3545',
      change: 'Immediate attention required',
      trend: 'stable'
    },
    {
      title: 'High Risks',
      value: metrics.highRisks,
      icon: <FaExclamationTriangle />,
      color: '#fd7e14',
      change: 'Monitor closely',
      trend: 'down'
    },
    {
      title: 'Avg Risk Score',
      value: metrics.averageRiskScore,
      icon: <FaChartLine />,
      color: '#007bff',
      change: `${metrics.mitigatedRisks} risks mitigated`,
      trend: 'down'
    }
  ];

  const categoryOptions = ['All', 'Operational', 'Credit', 'Market', 'Liquidity', 'Compliance', 'Strategic', 'Technology', 'Reputational'];
  const levelOptions = ['All', 'Low', 'Medium', 'High', 'Critical'];

  const riskScoreColors = {
    critical: '#dc3545',
    high: '#fd7e14', 
    medium: '#ffc107',
    low: '#28a745'
  };

  const pieChartColors = ['#007bff', '#28a745', '#ffc107', '#dc3545', '#6f42c1', '#20c997', '#fd7e14', '#6c757d'];

  return (
    <div className="risk-assessment">
      <div className="page-header">
        <h2><FaShieldAlt /> Risk Assessment</h2>
        <button className="btn btn-primary" onClick={handleNewRisk}>
          <FaPlus /> Add New Risk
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
              <div className="stat-change">
                {card.trend === 'up' && <FaArrowUp className="trend-up" />}
                {card.trend === 'down' && <FaArrowDown className="trend-down" />}
                <small className="text-muted">{card.change}</small>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Risk Dashboard Charts */}
      <div className="dashboard-charts">
        <div className="chart-container">
          <div className="chart-header">
            <h4>Risk Distribution by Category</h4>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={riskDashboardData.riskByCategory}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="category" angle={-45} textAnchor="end" height={80} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#007bff" name="Risk Count" />
              <Bar dataKey="avgScore" fill="#ffc107" name="Avg Score" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-container">
          <div className="chart-header">
            <h4>Risk Level Distribution</h4>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={metrics.riskDistribution}
                dataKey="count"
                nameKey="level"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label={({ level, percentage }) => `${level}: ${percentage}%`}
              >
                {metrics.riskDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={pieChartColors[index % pieChartColors.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-container large">
          <div className="chart-header">
            <h4>Risk Trend Analysis</h4>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={riskDashboardData.riskTrend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="identified" stroke="#dc3545" strokeWidth={3} name="Identified" />
              <Line type="monotone" dataKey="mitigated" stroke="#28a745" strokeWidth={3} name="Mitigated" />
              <Line type="monotone" dataKey="residual" stroke="#ffc107" strokeWidth={3} name="Residual" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Risk Analysis Summary */}
      <div className="risk-analysis-summary">
        <h4><FaChartLine /> Risk Analysis Summary</h4>
        <div className="analysis-grid">
          <div className="analysis-card">
            <h5>Key Risk Indicators</h5>
            <div className="metrics-list">
              <div className="metric-item">
                <span className="metric-label">Risk Appetite Utilization</span>
                <span className="metric-value">78%</span>
              </div>
              <div className="metric-item">
                <span className="metric-label">Risk Concentration Index</span>
                <span className="metric-value">2.3</span>
              </div>
              <div className="metric-item">
                <span className="metric-label">Mitigation Effectiveness</span>
                <span className="metric-value">85%</span>
              </div>
              <div className="metric-item">
                <span className="metric-label">Risk Response Time</span>
                <span className="metric-value">5.2 days</span>
              </div>
            </div>
          </div>
          
          <div className="analysis-card">
            <h5>Top Risk Areas</h5>
            <div className="risk-areas">
              <div className="risk-area">
                <span className="risk-category">Credit Risk</span>
                <div className="risk-level-bar">
                  <div className="risk-fill" style={{ width: '85%', backgroundColor: '#dc3545' }}></div>
                </div>
                <span className="risk-score">85</span>
              </div>
              <div className="risk-area">
                <span className="risk-category">Technology Risk</span>
                <div className="risk-level-bar">
                  <div className="risk-fill" style={{ width: '72%', backgroundColor: '#fd7e14' }}></div>
                </div>
                <span className="risk-score">72</span>
              </div>
              <div className="risk-area">
                <span className="risk-category">Compliance Risk</span>
                <div className="risk-level-bar">
                  <div className="risk-fill" style={{ width: '68%', backgroundColor: '#ffc107' }}></div>
                </div>
                <span className="risk-score">68</span>
              </div>
            </div>
          </div>

          <div className="analysis-card">
            <h5>Risk Management Recommendations</h5>
            <ul className="recommendations-list">
              <li>Enhance credit risk monitoring with advanced analytics</li>
              <li>Implement comprehensive cybersecurity framework</li>
              <li>Regular compliance training for all staff</li>
              <li>Develop contingency plans for operational disruptions</li>
              <li>Strengthen third-party risk management</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="filters-section">
        <div className="filter-row">
          <div>
            <label><FaFilter /> Category:</label>
            <select 
              value={categoryFilter} 
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="form-control"
            >
              {categoryOptions.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
          <div>
            <label>Risk Level:</label>
            <select 
              value={levelFilter} 
              onChange={(e) => setLevelFilter(e.target.value)}
              className="form-control"
            >
              {levelOptions.map(level => (
                <option key={level} value={level}>{level}</option>
              ))}
            </select>
          </div>
          <div>
            <label>Quick Filters:</label>
            <div className="btn-group">
              <button 
                className={`btn btn-sm ${levelFilter === 'Critical' ? 'btn-danger' : 'btn-outline-danger'}`}
                onClick={() => setLevelFilter('Critical')}
              >
                Critical
              </button>
              <button 
                className={`btn btn-sm ${levelFilter === 'High' ? 'btn-warning' : 'btn-outline-warning'}`}
                onClick={() => setLevelFilter('High')}
              >
                High
              </button>
              <button 
                className={`btn btn-sm ${levelFilter === 'All' ? 'btn-secondary' : 'btn-outline-secondary'}`}
                onClick={() => setLevelFilter('All')}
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
        filename="risk-assessment" 
        title="Risk Assessment Report"
      />

      {/* Data Table */}
      <DataTable 
        columns={columns} 
        data={filteredData}
        onRowClick={handleRowClick}
      />

      {/* Risk Details Modal */}
      {showModal && selectedRisk && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content risk-details" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3><FaShieldAlt /> Risk Details</h3>
              <button className="close-btn" onClick={() => setShowModal(false)}>&times;</button>
            </div>
            <div className="modal-body">
              <div className="detail-grid">
                <div className="detail-section">
                  <h4>Risk Information</h4>
                  <div className="info-grid">
                    <div><strong>Risk ID:</strong> {selectedRisk.id}</div>
                    <div><strong>Title:</strong> {selectedRisk.riskTitle}</div>
                    <div><strong>Category:</strong> 
                      <span className="badge badge-primary" style={{ marginLeft: '10px' }}>
                        {selectedRisk.category}
                      </span>
                    </div>
                    <div><strong>Risk Level:</strong> 
                      <span className={`badge ${
                        selectedRisk.riskLevel === 'Critical' ? 'badge-danger' :
                        selectedRisk.riskLevel === 'High' ? 'badge-warning' :
                        selectedRisk.riskLevel === 'Medium' ? 'badge-info' :
                        'badge-success'
                      }`} style={{ marginLeft: '10px' }}>
                        {selectedRisk.riskLevel}
                      </span>
                    </div>
                    <div><strong>Risk Score:</strong> 
                      <span className={`risk-score ${
                        selectedRisk.riskScore >= 70 ? 'critical' : 
                        selectedRisk.riskScore >= 50 ? 'high' : 
                        selectedRisk.riskScore >= 30 ? 'medium' : 'low'
                      }`} style={{ marginLeft: '10px' }}>
                        {selectedRisk.riskScore}
                      </span>
                    </div>
                    <div><strong>Residual Risk:</strong> 
                      <span className={`badge badge-outline ${
                        selectedRisk.residualRisk === 'High' ? 'badge-danger' :
                        selectedRisk.residualRisk === 'Medium' ? 'badge-warning' :
                        'badge-success'
                      }`} style={{ marginLeft: '10px' }}>
                        {selectedRisk.residualRisk}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="detail-section">
                  <h4>Risk Scoring</h4>
                  <div className="info-grid">
                    <div><strong>Probability Score:</strong> {selectedRisk.probabilityScore}/10</div>
                    <div><strong>Impact Score:</strong> {selectedRisk.impactScore}/10</div>
                    <div><strong>Identified By:</strong> {selectedRisk.identifiedBy}</div>
                    <div><strong>Identified Date:</strong> {selectedRisk.identifiedDate}</div>
                    <div><strong>Risk Owner:</strong> {selectedRisk.owner}</div>
                    <div><strong>Review Date:</strong> {selectedRisk.reviewDate}</div>
                  </div>
                </div>

                <div className="detail-section full-width">
                  <h4>Risk Description</h4>
                  <p>{selectedRisk.description}</p>
                </div>

                <div className="detail-section full-width">
                  <h4>Mitigation Strategy</h4>
                  <p>{selectedRisk.mitigation}</p>
                  <div style={{ marginTop: '10px' }}>
                    <strong>Action Plan:</strong> {selectedRisk.actionPlan}
                  </div>
                </div>

                <div className="detail-section">
                  <h4>Risk Controls</h4>
                  <div className="controls-list">
                    {selectedRisk.controls.map((control, index) => (
                      <span key={index} className="badge badge-outline badge-info" style={{ margin: '2px' }}>
                        {control}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="detail-section">
                  <h4>Key Risk Indicators</h4>
                  <div className="indicators-list">
                    {selectedRisk.indicators.map((indicator, index) => (
                      <span key={index} className="badge badge-outline badge-warning" style={{ margin: '2px' }}>
                        {indicator}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
                Close
              </button>
              <button className="btn btn-warning">
                Update Risk
              </button>
              <button className="btn btn-primary">
                Generate Report
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New Risk Form Modal */}
      {showNewRiskForm && (
        <div className="modal-overlay" onClick={() => setShowNewRiskForm(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3><FaPlus /> Add New Risk</h3>
              <button className="close-btn" onClick={() => setShowNewRiskForm(false)}>&times;</button>
            </div>
            <div className="modal-body">
              <p>New risk assessment form would be implemented here.</p>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowNewRiskForm(false)}>
                Cancel
              </button>
              <button className="btn btn-primary">
                Save Risk
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RiskAssessment;
