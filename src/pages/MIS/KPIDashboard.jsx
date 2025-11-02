import React, { useState, useMemo } from 'react';
import { 
  FiActivity, 
  FiTarget, 
  FiTrendingUp,
  FiRefreshCw,
  FiFilter,
  FiCalendar,
  FiDownload,
  FiBarChart,
  FiPieChart,
  FiUsers,
  FiDollarSign,
  FiPercent,
  FiArrowUp,
  FiArrowDown
} from 'react-icons/fi';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, AreaChart, Area } from "recharts";
import DataTable from "../../components/common/DataTable";
import ExportButtons from "../../components/common/ExportButtons";
import { kpiData, branchData, analyticsChartData, calculateOverallMetrics, getBranchRankings } from '../../data/misData';

const KPIDashboard = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('monthly');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [autoRefresh, setAutoRefresh] = useState(false);
  const [dashboardView, setDashboardView] = useState('overview');

  const overallMetrics = useMemo(() => calculateOverallMetrics(), []);
  const branchRankings = useMemo(() => getBranchRankings(), []);

  // KPI Cards Configuration
  const kpiCards = [
    {
      category: 'financial',
      title: 'Return on Assets',
      value: `${kpiData.financial.returnOnAssets}%`,
      target: '3.5%',
      icon: <FiTrendingUp />,
      color: '#4CAF50',
      trend: '+0.3%',
      trendDirection: 'up',
      description: 'Measures how efficiently assets generate profit'
    },
    {
      category: 'financial',
      title: 'Capital Adequacy Ratio',
      value: `${kpiData.financial.capitalAdequacyRatio}%`,
      target: '12%',
      icon: <FiTarget />,
      color: '#2196F3',
      trend: '+1.2%',
      trendDirection: 'up',
      description: 'Regulatory capital requirement compliance'
    },
    {
      category: 'operational',
      title: 'Customer Growth Rate',
      value: `${kpiData.operational.customerGrowthRate}%`,
      target: '12%',
      icon: <FiUsers />,
      color: '#FF9800',
      trend: '+2.8%',
      trendDirection: 'up',
      description: 'Monthly customer acquisition rate'
    },
    {
      category: 'operational',
      title: 'Digital Adoption',
      value: `${kpiData.operational.digitalAdoptionRate}%`,
      target: '70%',
      icon: <FiActivity />,
      color: '#9C27B0',
      trend: '-1.5%',
      trendDirection: 'down',
      description: 'Percentage using digital banking services'
    },
    {
      category: 'risk',
      title: 'Overall PAR Rate',
      value: `${kpiData.riskMetrics.overallPARRate}%`,
      target: '<3%',
      icon: <FiPercent />,
      color: '#FF5722',
      trend: '-0.2%',
      trendDirection: 'up',
      description: 'Portfolio at risk percentage'
    },
    {
      category: 'financial',
      title: 'Net Interest Margin',
      value: `${kpiData.financial.netInterestMargin}%`,
      target: '5%',
      icon: <FiDollarSign />,
      color: '#00BCD4',
      trend: '+0.1%',
      trendDirection: 'up',
      description: 'Interest income efficiency measure'
    },
    {
      category: 'operational',
      title: 'Staff Productivity',
      value: kpiData.operational.staffProductivity,
      target: '100',
      icon: <FiBarChart />,
      color: '#8BC34A',
      trend: '+5.2',
      trendDirection: 'up',
      description: 'Customers per staff member'
    },
    {
      category: 'risk',
      title: 'Liquidity Ratio',
      value: `${kpiData.riskMetrics.liquidityRatio}%`,
      target: '25%',
      icon: <FiActivity />,
      color: '#607D8B',
      trend: '+2.1%',
      trendDirection: 'up',
      description: 'Short-term liquidity coverage'
    }
  ];

  const filteredKPIs = useMemo(() => {
    if (selectedCategory === 'all') {
      return kpiCards;
    }
    return kpiCards.filter(kpi => kpi.category === selectedCategory);
  }, [selectedCategory]);

  // Performance trend data
  const performanceTrend = [
    { month: 'Jul', roa: 2.8, car: 14.2, growth: 12.5, par: 5.2 },
    { month: 'Aug', roa: 2.9, car: 14.5, growth: 13.1, par: 5.1 },
    { month: 'Sep', roa: 3.0, car: 15.0, growth: 14.2, par: 5.0 },
    { month: 'Oct', roa: 3.1, car: 15.2, growth: 14.8, par: 5.1 },
    { month: 'Nov', roa: 3.2, car: 15.4, growth: 15.0, par: 5.0 },
    { month: 'Dec', roa: 3.2, car: 15.6, growth: 15.2, par: 5.0 }
  ];

  // Branch performance radar chart data
  const branchRadarData = branchData.slice(0, 3).map(branch => ({
    branch: branch.branchName.split(' ')[0],
    profitability: (branch.roi / 5) * 100,
    efficiency: ((branch.totalCustomers / branch.staffCount) / 100) * 100,
    riskManagement: ((10 - branch.parPercentage) / 10) * 100,
    growth: Math.random() * 30 + 70, // Simulated growth score
    customerSatisfaction: Math.random() * 20 + 80 // Simulated satisfaction score
  }));

  // Performance distribution data
  const performanceDistribution = [
    { range: 'Excellent (90-100)', count: 2, percentage: 40 },
    { range: 'Good (70-89)', count: 2, percentage: 40 },
    { range: 'Average (50-69)', count: 1, percentage: 20 },
    { range: 'Poor (<50)', count: 0, percentage: 0 }
  ];

  const COLORS = ['#4CAF50', '#2196F3', '#FF9800', '#F44336', '#9C27B0'];

  const columns = [
    { 
      key: 'branchName', 
      label: 'Branch',
      render: (value) => <strong>{value}</strong>
    },
    { 
      key: 'roi', 
      label: 'ROI %',
      render: (value) => (
        <span className={`kpi-value ${value > 4 ? 'excellent' : value > 3 ? 'good' : 'average'}`}>
          {value}%
        </span>
      )
    },
    { 
      key: 'parPercentage', 
      label: 'PAR %',
      render: (value) => (
        <span className={`kpi-value ${value < 3 ? 'excellent' : value < 5 ? 'good' : 'poor'}`}>
          {value}%
        </span>
      )
    },
    { 
      key: 'totalCustomers', 
      label: 'Customers',
      render: (value) => value.toLocaleString()
    },
    { 
      key: 'performanceScore', 
      label: 'Performance Score',
      render: (value) => (
        <div className="performance-score">
          <span className={`score ${parseFloat(value) > 8 ? 'excellent' : parseFloat(value) > 6 ? 'good' : 'average'}`}>
            {value}
          </span>
          <div className="score-bar">
            <div 
              className="score-fill" 
              style={{ width: `${(parseFloat(value) / 10) * 100}%` }}
            ></div>
          </div>
        </div>
      )
    },
    { 
      key: 'netIncome', 
      label: 'Net Income (रू)',
      render: (value) => `रू ${(value / 1000000).toFixed(1)}M`
    }
  ];

  const refreshDashboard = () => {
    console.log('Refreshing dashboard data...');
    // In a real application, this would fetch fresh data
  };

  return (
    <div className="kpi-dashboard">
      {/* Header */}
      <div className="page-header">
        <div className="header-content">
          <h2>
            <FiActivity className="page-icon" />
            KPI Dashboard
          </h2>
          <p>Real-time key performance indicators and business metrics</p>
        </div>
        <div className="header-actions">
          <ExportButtons 
            data={filteredKPIs}
            filename="kpi_dashboard"
            title="KPI Dashboard Report"
          />
        </div>
      </div>

      {/* Controls */}
      <div className="dashboard-controls">
        <div className="control-group">
          <label htmlFor="period-select">
            <FiCalendar />
            Period
          </label>
          <select 
            id="period-select"
            value={selectedPeriod} 
            onChange={(e) => setSelectedPeriod(e.target.value)}
          >
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
            <option value="quarterly">Quarterly</option>
            <option value="annual">Annual</option>
          </select>
        </div>

        <div className="control-group">
          <label htmlFor="category-select">
            <FiFilter />
            Category
          </label>
          <select 
            id="category-select"
            value={selectedCategory} 
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="all">All Categories</option>
            <option value="financial">Financial</option>
            <option value="operational">Operational</option>
            <option value="risk">Risk Metrics</option>
          </select>
        </div>

        <div className="control-group">
          <label htmlFor="view-select">
            <FiBarChart />
            View
          </label>
          <select 
            id="view-select"
            value={dashboardView} 
            onChange={(e) => setDashboardView(e.target.value)}
          >
            <option value="overview">Overview</option>
            <option value="detailed">Detailed Analysis</option>
            <option value="trends">Trend Analysis</option>
            <option value="comparison">Branch Comparison</option>
          </select>
        </div>

        <div className="control-actions">
          <label className="auto-refresh">
            <input 
              type="checkbox" 
              checked={autoRefresh}
              onChange={(e) => setAutoRefresh(e.target.checked)}
            />
            Auto-refresh
          </label>
          
          <button className="btn btn-outline" onClick={refreshDashboard}>
            <FiRefreshCw />
            Refresh
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="kpi-cards-grid">
        {filteredKPIs.map((kpi, index) => (
          <div key={index} className={`kpi-card ${kpi.category}`}>
            <div className="kpi-card-header">
              <div className="kpi-icon" style={{ backgroundColor: kpi.color }}>
                {kpi.icon}
              </div>
              <div className="kpi-trend">
                {kpi.trendDirection === 'up' ? (
                  <FiArrowUp className="trend-up" />
                ) : (
                  <FiArrowDown className="trend-down" />
                )}
                <span className={`trend-value ${kpi.trendDirection}`}>
                  {kpi.trend}
                </span>
              </div>
            </div>
            
            <div className="kpi-content">
              <h3 className="kpi-value">{kpi.value}</h3>
              <p className="kpi-title">{kpi.title}</p>
              <div className="kpi-target">
                Target: {kpi.target}
              </div>
              <small className="kpi-description">{kpi.description}</small>
            </div>

            <div className="kpi-progress">
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ 
                    width: `${Math.min((parseFloat(kpi.value) / parseFloat(kpi.target)) * 100, 100)}%`,
                    backgroundColor: kpi.color 
                  }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="dashboard-charts">
        {/* Performance Trend */}
        <div className="chart-container large">
          <div className="chart-header">
            <h4>Performance Trend Analysis</h4>
            <FiTrendingUp />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={performanceTrend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip formatter={(value, name) => {
                const labels = {
                  roa: 'Return on Assets (%)',
                  car: 'Capital Adequacy Ratio (%)',
                  growth: 'Customer Growth (%)',
                  par: 'PAR Rate (%)'
                };
                return [`${value}%`, labels[name] || name];
              }} />
              <Legend />
              <Line yAxisId="left" type="monotone" dataKey="roa" stroke="#4CAF50" strokeWidth={2} name="ROA" />
              <Line yAxisId="left" type="monotone" dataKey="car" stroke="#2196F3" strokeWidth={2} name="CAR" />
              <Line yAxisId="left" type="monotone" dataKey="growth" stroke="#FF9800" strokeWidth={2} name="Growth" />
              <Line yAxisId="right" type="monotone" dataKey="par" stroke="#F44336" strokeWidth={2} name="PAR" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Branch Performance Radar */}
        <div className="chart-container">
          <div className="chart-header">
            <h4>Branch Performance Radar</h4>
            <FiTarget />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={branchRadarData}>
              <PolarGrid />
              <PolarAngleAxis dataKey="branch" />
              <PolarRadiusAxis domain={[0, 100]} />
              <Radar name="Profitability" dataKey="profitability" stroke="#4CAF50" fill="#4CAF50" fillOpacity={0.3} />
              <Radar name="Efficiency" dataKey="efficiency" stroke="#2196F3" fill="#2196F3" fillOpacity={0.3} />
              <Radar name="Risk Management" dataKey="riskManagement" stroke="#FF9800" fill="#FF9800" fillOpacity={0.3} />
              <Legend />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Performance Distribution */}
        <div className="chart-container">
          <div className="chart-header">
            <h4>Performance Distribution</h4>
            <FiPieChart />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={performanceDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ range, percentage }) => `${percentage}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="count"
              >
                {performanceDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value, name, props) => [
                `${value} branches (${props.payload.percentage}%)`, 
                props.payload.range
              ]} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Monthly KPI Comparison */}
        <div className="chart-container">
          <div className="chart-header">
            <h4>Monthly KPI Overview</h4>
            <FiBarChart />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={analyticsChartData.monthlyTrend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value, name) => {
                if (name === 'deposits' || name === 'loans') {
                  return [`रू ${(value / 1000000).toFixed(0)}M`, name.charAt(0).toUpperCase() + name.slice(1)];
                }
                return [`${value}%`, 'PAR Rate'];
              }} />
              <Legend />
              <Area type="monotone" dataKey="deposits" stackId="1" stroke="#4CAF50" fill="#4CAF50" />
              <Area type="monotone" dataKey="loans" stackId="1" stroke="#2196F3" fill="#2196F3" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Branch Performance Table */}
      <div className="table-container">
        <div className="table-header">
          <h4>Branch Performance Scorecard</h4>
          <p>Comprehensive branch performance metrics and rankings</p>
        </div>
        <DataTable 
          columns={columns} 
          data={branchRankings}
          searchable={true}
          sortable={true}
        />
      </div>

      {/* KPI Summary Analysis */}
      <div className="kpi-analysis">
        <h4>KPI Analysis Summary</h4>
        <div className="analysis-grid">
          <div className="analysis-card financial">
            <h5>Financial Health</h5>
            <div className="analysis-metrics">
              <div className="metric-row">
                <span className="metric-label">ROA Performance</span>
                <span className="metric-status good">Above Target</span>
              </div>
              <div className="metric-row">
                <span className="metric-label">Capital Adequacy</span>
                <span className="metric-status excellent">Strong</span>
              </div>
              <div className="metric-row">
                <span className="metric-label">Net Interest Margin</span>
                <span className="metric-status good">Healthy</span>
              </div>
            </div>
            <p className="analysis-summary">
              Financial metrics show strong performance with ROA exceeding targets and healthy capital ratios.
            </p>
          </div>

          <div className="analysis-card operational">
            <h5>Operational Excellence</h5>
            <div className="analysis-metrics">
              <div className="metric-row">
                <span className="metric-label">Customer Growth</span>
                <span className="metric-status excellent">Exceeding Target</span>
              </div>
              <div className="metric-row">
                <span className="metric-label">Staff Productivity</span>
                <span className="metric-status good">Optimal</span>
              </div>
              <div className="metric-row">
                <span className="metric-label">Digital Adoption</span>
                <span className="metric-status average">Needs Improvement</span>
              </div>
            </div>
            <p className="analysis-summary">
              Strong customer growth and productivity, but digital adoption requires focused improvement.
            </p>
          </div>

          <div className="analysis-card risk">
            <h5>Risk Management</h5>
            <div className="analysis-metrics">
              <div className="metric-row">
                <span className="metric-label">PAR Rate</span>
                <span className="metric-status average">Within Limits</span>
              </div>
              <div className="metric-row">
                <span className="metric-label">Liquidity Position</span>
                <span className="metric-status good">Adequate</span>
              </div>
              <div className="metric-row">
                <span className="metric-label">Provision Coverage</span>
                <span className="metric-status good">Sufficient</span>
              </div>
            </div>
            <p className="analysis-summary">
              Risk metrics are within acceptable ranges with room for improvement in portfolio quality.
            </p>
          </div>
        </div>
      </div>

      {/* Action Items */}
      <div className="action-items">
        <h4>Recommended Actions</h4>
        <div className="action-categories">
          <div className="action-category high-priority">
            <h5>High Priority</h5>
            <ul>
              <li>Implement digital banking promotion campaign to improve adoption rate</li>
              <li>Review PAR management strategies for underperforming branches</li>
              <li>Enhance customer satisfaction measurement and improvement programs</li>
            </ul>
          </div>

          <div className="action-category medium-priority">
            <h5>Medium Priority</h5>
            <ul>
              <li>Optimize staff allocation across branches for better productivity</li>
              <li>Develop branch-specific growth strategies for lagging regions</li>
              <li>Strengthen provision management and collection procedures</li>
            </ul>
          </div>

          <div className="action-category monitoring">
            <h5>Continuous Monitoring</h5>
            <ul>
              <li>Monthly review of all KPIs against targets and benchmarks</li>
              <li>Quarterly deep-dive analysis of underperforming metrics</li>
              <li>Regular board reporting on key performance indicators</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KPIDashboard;
