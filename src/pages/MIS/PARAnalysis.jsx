import React, { useState, useMemo } from 'react';
import { 
  FiAlertTriangle, 
  FiTrendingDown, 
  FiFilter,
  FiCalendar,
  FiDownload,
  FiRefreshCw,
  FiTarget,
  FiBarChart,
  FiPieChart
} from 'react-icons/fi';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, Area, AreaChart } from "recharts";
import DataTable from "../../components/common/DataTable";
import ExportButtons from "../../components/common/ExportButtons";
import { parAnalysisData, getPARTrendData, loanAgingData } from '../../data/misData';

const PARAnalysis = () => {
  const [selectedBranch, setSelectedBranch] = useState('all');
  const [selectedPeriod, setSelectedPeriod] = useState('current');
  const [parThreshold, setPARThreshold] = useState(5);

  const parTrendData = useMemo(() => getPARTrendData(), []);

  const filteredPARData = useMemo(() => {
    if (selectedBranch === 'all') {
      return parAnalysisData;
    }
    return parAnalysisData.filter(item => item.branchName.toLowerCase().includes(selectedBranch.toLowerCase()));
  }, [selectedBranch]);

  const agingBucketsData = useMemo(() => {
    const buckets = {
      '1-30 Days': { count: 0, amount: 0 },
      '31-60 Days': { count: 0, amount: 0 },
      '61-90 Days': { count: 0, amount: 0 },
      '90+ Days': { count: 0, amount: 0 }
    };

    loanAgingData.forEach(loan => {
      if (buckets[loan.agingBucket]) {
        buckets[loan.agingBucket].count++;
        buckets[loan.agingBucket].amount += loan.overdueAmount;
      }
    });

    return Object.entries(buckets).map(([bucket, data]) => ({
      bucket,
      count: data.count,
      amount: data.amount / 1000000 // Convert to millions
    }));
  }, []);

  const riskCategoryData = useMemo(() => {
    const categories = {
      'Low': { count: 0, color: '#4CAF50' },
      'Medium': { count: 0, color: '#FF9800' },
      'High': { count: 0, color: '#FF5722' },
      'Very High': { count: 0, color: '#D32F2F' }
    };

    loanAgingData.forEach(loan => {
      if (categories[loan.riskCategory]) {
        categories[loan.riskCategory].count++;
      }
    });

    return Object.entries(categories).map(([category, data]) => ({
      name: category,
      value: data.count,
      color: data.color
    }));
  }, []);

  const columns = [
    { 
      key: 'branchName', 
      label: 'Branch',
      render: (value) => <strong>{value}</strong>
    },
    { 
      key: 'totalLoanPortfolio', 
      label: 'Total Portfolio (रू)',
      render: (value) => `रू ${(value / 1000000).toFixed(1)}M`
    },
    { 
      key: 'par1_30', 
      label: 'PAR 1-30 (रू)',
      render: (value) => (
        <span className="amount-cell warning">
          रू {(value / 100000).toFixed(1)}L
        </span>
      )
    },
    { 
      key: 'par31_60', 
      label: 'PAR 31-60 (रू)',
      render: (value) => (
        <span className="amount-cell danger">
          रू {(value / 100000).toFixed(1)}L
        </span>
      )
    },
    { 
      key: 'par61_90', 
      label: 'PAR 61-90 (रू)',
      render: (value) => (
        <span className="amount-cell danger">
          रू {(value / 100000).toFixed(1)}L
        </span>
      )
    },
    { 
      key: 'par90Plus', 
      label: 'PAR 90+ (रू)',
      render: (value) => (
        <span className="amount-cell critical">
          रू {(value / 100000).toFixed(1)}L
        </span>
      )
    },
    { 
      key: 'totalPAR', 
      label: 'Total PAR (रू)',
      render: (value) => (
        <strong className="amount-cell">
          रू {(value / 1000000).toFixed(1)}M
        </strong>
      )
    },
    { 
      key: 'parRate', 
      label: 'PAR Rate %',
      render: (value) => (
        <span className={`badge ${value > 5 ? 'badge-danger' : value > 3 ? 'badge-warning' : 'badge-success'}`}>
          {value}%
        </span>
      )
    },
    { 
      key: 'provisionCoverage', 
      label: 'Provision Coverage %',
      render: (value) => (
        <span className={`badge ${value < 50 ? 'badge-danger' : value < 70 ? 'badge-warning' : 'badge-success'}`}>
          {value.toFixed(1)}%
        </span>
      )
    }
  ];

  const agingColumns = [
    { 
      key: 'customerName', 
      label: 'Customer Name',
      render: (value) => <strong>{value}</strong>
    },
    { key: 'loanAccount', label: 'Loan Account' },
    { key: 'loanType', label: 'Loan Type' },
    { 
      key: 'outstandingAmount', 
      label: 'Outstanding (रू)',
      render: (value) => `रू ${value.toLocaleString()}`
    },
    { 
      key: 'daysOverdue', 
      label: 'Days Overdue',
      render: (value) => (
        <span className={`badge ${value > 90 ? 'badge-danger' : value > 60 ? 'badge-warning' : 'badge-info'}`}>
          {value} days
        </span>
      )
    },
    { 
      key: 'overdueAmount', 
      label: 'Overdue Amount (रू)',
      render: (value) => (
        <span className="amount-cell danger">
          रू {value.toLocaleString()}
        </span>
      )
    },
    { key: 'agingBucket', label: 'Aging Bucket' },
    { key: 'branch', label: 'Branch' },
    { 
      key: 'riskCategory', 
      label: 'Risk Category',
      render: (value) => (
        <span className={`badge ${
          value === 'Low' ? 'badge-success' : 
          value === 'Medium' ? 'badge-warning' : 
          value === 'High' ? 'badge-danger' : 'badge-critical'
        }`}>
          {value}
        </span>
      )
    }
  ];

  const totalPAR = filteredPARData.reduce((sum, item) => sum + item.totalPAR, 0);
  const totalPortfolio = filteredPARData.reduce((sum, item) => sum + item.totalLoanPortfolio, 0);
  const overallPARRate = totalPortfolio > 0 ? (totalPAR / totalPortfolio * 100).toFixed(2) : 0;

  return (
    <div className="par-analysis">
      {/* Header */}
      <div className="page-header">
        <div className="header-content">
          <h2>
            <FiAlertTriangle className="page-icon" />
            PAR Analysis
          </h2>
          <p>Portfolio at Risk analysis and monitoring dashboard</p>
        </div>
        <div className="header-actions">
          <ExportButtons 
            data={filteredPARData}
            filename="par_analysis"
            title="Portfolio at Risk Analysis Report"
          />
        </div>
      </div>

      {/* Filters */}
      <div className="filters-section">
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
            {parAnalysisData.map(item => (
              <option key={item.id} value={item.branchName}>{item.branchName}</option>
            ))}
          </select>
        </div>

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
          <label htmlFor="threshold">
            <FiTarget />
            PAR Threshold %
          </label>
          <input 
            type="number" 
            id="threshold"
            value={parThreshold}
            onChange={(e) => setPARThreshold(parseFloat(e.target.value))}
            min="1" 
            max="20" 
            step="0.5"
          />
        </div>

        <button className="btn btn-outline refresh-btn">
          <FiRefreshCw />
          Refresh
        </button>
      </div>

      {/* PAR Summary Cards */}
      <div className="par-summary-grid">
        <div className="par-summary-card critical">
          <div className="card-icon">
            <FiAlertTriangle />
          </div>
          <div className="card-content">
            <h3>रू {(totalPAR / 1000000).toFixed(1)}M</h3>
            <p>Total PAR Amount</p>
            <span className="card-change">+2.3% from last month</span>
          </div>
        </div>

        <div className="par-summary-card warning">
          <div className="card-icon">
            <FiTrendingDown />
          </div>
          <div className="card-content">
            <h3>{overallPARRate}%</h3>
            <p>Overall PAR Rate</p>
            <span className="card-change">-0.5% from last month</span>
          </div>
        </div>

        <div className="par-summary-card info">
          <div className="card-icon">
            <FiTarget />
          </div>
          <div className="card-content">
            <h3>{filteredPARData.filter(item => item.parRate > parThreshold).length}</h3>
            <p>Branches Above Threshold</p>
            <span className="card-change">Target: &lt;{parThreshold}%</span>
          </div>
        </div>

        <div className="par-summary-card success">
          <div className="card-icon">
            <FiBarChart />
          </div>
          <div className="card-content">
            <h3>{filteredPARData.reduce((sum, item) => sum + item.provisionsHeld, 0) / 1000000}M</h3>
            <p>Total Provisions (रू)</p>
            <span className="card-change">Coverage: 67.2%</span>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="charts-grid">
        {/* PAR Trend Analysis */}
        <div className="chart-container">
          <div className="chart-header">
            <h4>PAR Trend Analysis</h4>
            <FiTrendingDown />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={parTrendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value, name) => [`${value}%`, name]} />
              <Legend />
              <Area type="monotone" dataKey="par1_30" stackId="1" stroke="#FF9800" fill="#FF9800" name="PAR 1-30" />
              <Area type="monotone" dataKey="par31_60" stackId="1" stroke="#FF5722" fill="#FF5722" name="PAR 31-60" />
              <Area type="monotone" dataKey="par61_90" stackId="1" stroke="#D32F2F" fill="#D32F2F" name="PAR 61-90" />
              <Area type="monotone" dataKey="par90Plus" stackId="1" stroke="#B71C1C" fill="#B71C1C" name="PAR 90+" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Branch PAR Comparison */}
        <div className="chart-container">
          <div className="chart-header">
            <h4>Branch PAR Comparison</h4>
            <FiBarChart />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={filteredPARData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="branchName" angle={-45} textAnchor="end" height={80} />
              <YAxis />
              <Tooltip formatter={(value, name) => {
                if (name === 'parRate' || name === 'provisionCoverage') {
                  return [`${value}%`, name === 'parRate' ? 'PAR Rate' : 'Provision Coverage'];
                }
                return [`रू ${(value / 1000000).toFixed(1)}M`, 'Total PAR'];
              }} />
              <Legend />
              <Bar dataKey="parRate" fill="#FF5722" name="PAR Rate %" />
              <Bar dataKey="provisionCoverage" fill="#4CAF50" name="Provision Coverage %" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Aging Buckets Distribution */}
        <div className="chart-container">
          <div className="chart-header">
            <h4>Loan Aging Distribution</h4>
            <FiPieChart />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={agingBucketsData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="bucket" />
              <YAxis />
              <Tooltip formatter={(value, name) => {
                if (name === 'amount') {
                  return [`रू ${value.toFixed(1)}M`, 'Overdue Amount'];
                }
                return [value, 'Loan Count'];
              }} />
              <Legend />
              <Bar dataKey="count" fill="#2196F3" name="Loan Count" />
              <Bar dataKey="amount" fill="#FF5722" name="Amount (रू M)" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Risk Category Distribution */}
        <div className="chart-container">
          <div className="chart-header">
            <h4>Risk Category Distribution</h4>
            <FiTarget />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={riskCategoryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value, percent }) => `${name}: ${value} (${(percent * 100).toFixed(0)}%)`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {riskCategoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* PAR Analysis Table */}
      <div className="table-container">
        <div className="table-header">
          <h4>Branch-wise PAR Analysis</h4>
          <p>Detailed portfolio at risk analysis by branch</p>
        </div>
        <DataTable 
          columns={columns} 
          data={filteredPARData}
          searchable={true}
          sortable={true}
        />
      </div>

      {/* Loan Aging Details */}
      <div className="table-container">
        <div className="table-header">
          <h4>Loan Aging Details</h4>
          <p>Individual loan accounts with aging analysis</p>
        </div>
        <DataTable 
          columns={agingColumns} 
          data={loanAgingData}
          searchable={true}
          sortable={true}
        />
      </div>

      {/* PAR Analysis Summary */}
      <div className="analysis-summary">
        <h4>PAR Analysis Summary</h4>
        <div className="summary-content">
          <div className="summary-section">
            <h5>Key Findings</h5>
            <ul>
              <li>Overall PAR rate is {overallPARRate}% - {parseFloat(overallPARRate) > parThreshold ? 'Above threshold' : 'Within acceptable limits'}</li>
              <li>{filteredPARData.filter(item => item.parRate > parThreshold).length} branches are above the {parThreshold}% PAR threshold</li>
              <li>Total provision coverage is at 67.2% - adequate but could be improved</li>
              <li>Most overdue loans are in the 1-30 days category, indicating early intervention opportunities</li>
            </ul>
          </div>

          <div className="summary-section">
            <h5>Recommendations</h5>
            <ul>
              <li>Implement enhanced collection procedures for branches exceeding PAR threshold</li>
              <li>Strengthen early warning systems for loan delinquency</li>
              <li>Increase provision coverage to 70% minimum for better risk management</li>
              <li>Focus on loans in 61-90 days category to prevent them from becoming 90+ days</li>
            </ul>
          </div>

          <div className="summary-section">
            <h5>Action Items</h5>
            <ul>
              <li>Schedule branch visits for high PAR branches within next 2 weeks</li>
              <li>Review and update loan collection policies</li>
              <li>Conduct training sessions on collection best practices</li>
              <li>Implement monthly PAR monitoring dashboards</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PARAnalysis;
