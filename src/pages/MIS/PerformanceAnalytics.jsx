import React, { useState, useMemo } from 'react';
import { 
  FiTrendingUp, 
  FiBarChart, 
  FiPieChart, 
  FiDownload, 
  FiRefreshCw,
  FiFilter,
  FiCalendar,
  FiUsers,
  FiDollarSign,
  FiTarget
} from 'react-icons/fi';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";
import DataTable from "../../components/common/DataTable";
import ExportButtons from "../../components/common/ExportButtons";
import { branchData, kpiData, analyticsChartData, getBranchRankings } from '../../data/misData';

const PerformanceAnalytics = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('current');
  const [selectedBranch, setSelectedBranch] = useState('all');
  const [selectedMetric, setSelectedMetric] = useState('all');

  const branchRankings = useMemo(() => getBranchRankings(), []);

  const columns = [
    { key: 'branchName', label: 'Branch Name', render: (value) => <strong>{value}</strong> },
    { key: 'branchCode', label: 'Code' },
    { key: 'manager', label: 'Manager' },
    { key: 'totalCustomers', label: 'Customers', render: (value) => value.toLocaleString() },
    { key: 'totalDeposits', label: 'Deposits (रू)', render: (value) => `रू ${(value / 1000000).toFixed(1)}M` },
    { key: 'totalLoanAmount', label: 'Loans (रू)', render: (value) => `रू ${(value / 1000000).toFixed(1)}M` },
    { key: 'parPercentage', label: 'PAR %', render: (value) => `${value}%` },
    { key: 'roi', label: 'ROI %', render: (value) => `${value}%` },
    { key: 'performanceScore', label: 'Score', render: (value) => <span className="badge badge-success">{value}</span> }
  ];

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

  const kpiCards = [
    {
      title: 'Total Assets',
      value: `रू ${(kpiData.financial.totalAssets / 1000000).toFixed(0)}M`,
      icon: <FiDollarSign />,
      color: '#4CAF50',
      change: '+5.2%'
    },
    {
      title: 'Total Customers',
      value: kpiData.operational.totalCustomers.toLocaleString(),
      icon: <FiUsers />,
      color: '#2196F3',
      change: '+15.2%'
    },
    {
      title: 'CAR Ratio',
      value: `${kpiData.financial.capitalAdequacyRatio}%`,
      icon: <FiTarget />,
      color: '#FF9800',
      change: '+2.1%'
    },
    {
      title: 'ROA',
      value: `${kpiData.financial.returnOnAssets}%`,
      icon: <FiTrendingUp />,
      color: '#9C27B0',
      change: '+0.8%'
    }
  ];

  return (
    <div className="performance-analytics">
      {/* Header */}
      <div className="page-header">
        <div className="header-content">
          <h2>
            <FiBarChart className="page-icon" />
            Performance Analytics
          </h2>
          <p>Comprehensive branch and organizational performance analysis</p>
        </div>
        <div className="header-actions">
          <ExportButtons 
            data={branchRankings}
            filename="performance_analytics"
            title="Performance Analytics Report"
          />
        </div>
      </div>

      {/* Filters */}
      <div className="filters-section">
        <div className="filter-group">
          <label htmlFor="period-select">
            <FiCalendar />
            Period
          </label>
          <select 
            id="period-select"
            value={selectedPeriod} 
            onChange={(e) => setSelectedPeriod(e.target.value)}
          >
            <option value="current">Current Month</option>
            <option value="quarterly">Quarterly</option>
            <option value="ytd">Year to Date</option>
            <option value="annual">Annual</option>
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="branch-select">
            <FiFilter />
            Branch
          </label>
          <select 
            id="branch-select"
            value={selectedBranch} 
            onChange={(e) => setSelectedBranch(e.target.value)}
          >
            <option value="all">All Branches</option>
            {branchData.map(branch => (
              <option key={branch.id} value={branch.id}>{branch.branchName}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="metric-select">
            <FiBarChart />
            Metric
          </label>
          <select 
            id="metric-select"
            value={selectedMetric} 
            onChange={(e) => setSelectedMetric(e.target.value)}
          >
            <option value="all">All Metrics</option>
            <option value="financial">Financial</option>
            <option value="operational">Operational</option>
            <option value="risk">Risk Metrics</option>
          </select>
        </div>

        <button className="btn btn-outline refresh-btn">
          <FiRefreshCw />
          Refresh
        </button>
      </div>

      {/* KPI Cards */}
      <div className="kpi-grid">
        {kpiCards.map((kpi, index) => (
          <div key={index} className="kpi-card">
            <div className="kpi-icon" style={{ backgroundColor: kpi.color }}>
              {kpi.icon}
            </div>
            <div className="kpi-content">
              <h3>{kpi.value}</h3>
              <p>{kpi.title}</p>
              <span className="kpi-change positive">{kpi.change}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="charts-grid">
        {/* Branch Performance Chart */}
        <div className="chart-container">
          <div className="chart-header">
            <h4>Branch Performance Comparison</h4>
            <FiBarChart />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={analyticsChartData.branchComparison}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="branch" />
              <YAxis />
              <Tooltip formatter={(value, name) => {
                if (name === 'deposits' || name === 'loans') {
                  return [`रू ${value}M`, name.charAt(0).toUpperCase() + name.slice(1)];
                }
                return [value, name.charAt(0).toUpperCase() + name.slice(1)];
              }} />
              <Legend />
              <Bar dataKey="deposits" fill="#4CAF50" name="Deposits (रू M)" />
              <Bar dataKey="loans" fill="#2196F3" name="Loans (रू M)" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Monthly Trend Chart */}
        <div className="chart-container">
          <div className="chart-header">
            <h4>Monthly Trend Analysis</h4>
            <FiTrendingUp />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={analyticsChartData.monthlyTrend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip formatter={(value, name) => {
                if (name === 'deposits' || name === 'loans') {
                  return [`रू ${(value / 1000000).toFixed(0)}M`, name.charAt(0).toUpperCase() + name.slice(1)];
                }
                return [`${value}%`, 'PAR Rate'];
              }} />
              <Legend />
              <Line yAxisId="left" type="monotone" dataKey="deposits" stroke="#4CAF50" strokeWidth={2} name="Deposits" />
              <Line yAxisId="left" type="monotone" dataKey="loans" stroke="#2196F3" strokeWidth={2} name="Loans" />
              <Line yAxisId="right" type="monotone" dataKey="par" stroke="#FF5722" strokeWidth={2} name="PAR Rate %" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Portfolio Composition */}
        <div className="chart-container">
          <div className="chart-header">
            <h4>Loan Portfolio Composition</h4>
            <FiPieChart />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={analyticsChartData.portfolioComposition}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name} (${value}%)`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {analyticsChartData.portfolioComposition.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value, name, props) => [`रू ${(props.payload.amount / 1000000).toFixed(1)}M (${value}%)`, name]} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Risk Distribution */}
        <div className="chart-container">
          <div className="chart-header">
            <h4>Risk Distribution</h4>
            <FiTarget />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={analyticsChartData.riskDistribution} layout="horizontal">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="category" type="category" />
              <Tooltip formatter={(value, name) => [`${value}%`, 'Percentage']} />
              <Bar dataKey="percentage" fill="#FF9800" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Performance Rankings Table */}
      <div className="table-container">
        <div className="table-header">
          <h4>Branch Performance Rankings</h4>
          <p>Branches ranked by overall performance score</p>
        </div>
        <DataTable 
          columns={columns} 
          data={branchRankings}
          searchable={true}
          sortable={true}
        />
      </div>

      {/* Detailed Analytics */}
      <div className="analytics-grid">
        <div className="analytics-card">
          <h4>Financial Performance</h4>
          <div className="metrics-list">
            <div className="metric-item">
              <span className="metric-label">Return on Assets (ROA)</span>
              <span className="metric-value">{kpiData.financial.returnOnAssets}%</span>
            </div>
            <div className="metric-item">
              <span className="metric-label">Return on Equity (ROE)</span>
              <span className="metric-value">{kpiData.financial.returnOnEquity}%</span>
            </div>
            <div className="metric-item">
              <span className="metric-label">Net Interest Margin</span>
              <span className="metric-value">{kpiData.financial.netInterestMargin}%</span>
            </div>
            <div className="metric-item">
              <span className="metric-label">Capital Adequacy Ratio</span>
              <span className="metric-value">{kpiData.financial.capitalAdequacyRatio}%</span>
            </div>
          </div>
        </div>

        <div className="analytics-card">
          <h4>Operational Excellence</h4>
          <div className="metrics-list">
            <div className="metric-item">
              <span className="metric-label">Staff Productivity</span>
              <span className="metric-value">{kpiData.operational.staffProductivity}</span>
            </div>
            <div className="metric-item">
              <span className="metric-label">Customer Growth Rate</span>
              <span className="metric-value">{kpiData.operational.customerGrowthRate}%</span>
            </div>
            <div className="metric-item">
              <span className="metric-label">Digital Adoption Rate</span>
              <span className="metric-value">{kpiData.operational.digitalAdoptionRate}%</span>
            </div>
            <div className="metric-item">
              <span className="metric-label">Customer Satisfaction</span>
              <span className="metric-value">{kpiData.operational.customerSatisfactionScore}/5</span>
            </div>
          </div>
        </div>

        <div className="analytics-card">
          <h4>Risk Management</h4>
          <div className="metrics-list">
            <div className="metric-item">
              <span className="metric-label">Overall PAR Rate</span>
              <span className="metric-value">{kpiData.riskMetrics.overallPARRate}%</span>
            </div>
            <div className="metric-item">
              <span className="metric-label">Write-off Rate</span>
              <span className="metric-value">{kpiData.riskMetrics.writeOffRate}%</span>
            </div>
            <div className="metric-item">
              <span className="metric-label">Provision Coverage</span>
              <span className="metric-value">{kpiData.riskMetrics.provisionCoverage}%</span>
            </div>
            <div className="metric-item">
              <span className="metric-label">Liquidity Ratio</span>
              <span className="metric-value">{kpiData.riskMetrics.liquidityRatio}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PerformanceAnalytics;
