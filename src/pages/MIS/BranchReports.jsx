import React, { useState, useMemo } from 'react';
import { 
  FiFileText, 
  FiDownload, 
  FiFilter,
  FiCalendar,
  FiMapPin,
  FiUsers,
  FiTrendingUp,
  FiPieChart,
  FiBarChart
} from 'react-icons/fi';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from "recharts";
import DataTable from "../../components/common/DataTable";
import ExportButtons from "../../components/common/ExportButtons";
import { branchData, calculateBranchMetrics, generateMISReport } from '../../data/misData';

const BranchReports = () => {
  const [selectedBranch, setSelectedBranch] = useState('all');
  const [selectedPeriod, setSelectedPeriod] = useState('monthly');
  const [reportType, setReportType] = useState('comprehensive');
  const [dateRange, setDateRange] = useState({
    startDate: '2024-01-01',
    endDate: '2024-01-31'
  });

  const filteredBranchData = useMemo(() => {
    if (selectedBranch === 'all') {
      return branchData;
    }
    return branchData.filter(branch => branch.id.toString() === selectedBranch);
  }, [selectedBranch]);

  const branchMetrics = useMemo(() => {
    return filteredBranchData.map(branch => ({
      ...branch,
      ...calculateBranchMetrics(branch.id)
    }));
  }, [filteredBranchData]);

  const columns = [
    { 
      key: 'branchName', 
      label: 'Branch Name',
      render: (value, row) => (
        <div className="branch-info">
          <strong>{value}</strong>
          <small>{row.branchCode}</small>
        </div>
      )
    },
    { key: 'location', label: 'Location' },
    { key: 'manager', label: 'Manager' },
    { 
      key: 'totalCustomers', 
      label: 'Customers',
      render: (value) => (
        <div className="metric-cell">
          <span className="metric-value">{value.toLocaleString()}</span>
        </div>
      )
    },
    { 
      key: 'totalDeposits', 
      label: 'Deposits (रू)',
      render: (value) => (
        <div className="metric-cell">
          <span className="metric-value">रू {(value / 1000000).toFixed(1)}M</span>
        </div>
      )
    },
    { 
      key: 'totalLoanAmount', 
      label: 'Loans (रू)',
      render: (value) => (
        <div className="metric-cell">
          <span className="metric-value">रू {(value / 1000000).toFixed(1)}M</span>
        </div>
      )
    },
    { 
      key: 'loanToDepositRatio', 
      label: 'LDR %',
      render: (value) => (
        <span className={`badge ${parseFloat(value) > 80 ? 'badge-warning' : 'badge-success'}`}>
          {value}%
        </span>
      )
    },
    { 
      key: 'parPercentage', 
      label: 'PAR %',
      render: (value) => (
        <span className={`badge ${value > 5 ? 'badge-danger' : value > 3 ? 'badge-warning' : 'badge-success'}`}>
          {value}%
        </span>
      )
    },
    { 
      key: 'netIncome', 
      label: 'Net Income (रू)',
      render: (value) => (
        <div className="metric-cell positive">
          <span className="metric-value">रू {(value / 1000000).toFixed(1)}M</span>
        </div>
      )
    }
  ];

  const generateReport = () => {
    const report = generateMISReport(reportType, `${dateRange.startDate} to ${dateRange.endDate}`);
    console.log('Generated Report:', report);
    // In a real application, this would trigger report generation and download
  };

  const branchPerformanceData = branchData.map(branch => ({
    name: branch.branchName.split(' ')[0],
    deposits: branch.totalDeposits / 1000000,
    loans: branch.totalLoanAmount / 1000000,
    customers: branch.totalCustomers,
    par: branch.parPercentage,
    netIncome: branch.netIncome / 1000000
  }));

  const regionalData = [
    { 
      region: 'Central', 
      branches: branchData.filter(b => b.region === 'Central').length,
      customers: branchData.filter(b => b.region === 'Central').reduce((sum, b) => sum + b.totalCustomers, 0),
      deposits: branchData.filter(b => b.region === 'Central').reduce((sum, b) => sum + b.totalDeposits, 0) / 1000000,
      loans: branchData.filter(b => b.region === 'Central').reduce((sum, b) => sum + b.totalLoanAmount, 0) / 1000000
    },
    { 
      region: 'Western', 
      branches: branchData.filter(b => b.region === 'Western').length,
      customers: branchData.filter(b => b.region === 'Western').reduce((sum, b) => sum + b.totalCustomers, 0),
      deposits: branchData.filter(b => b.region === 'Western').reduce((sum, b) => sum + b.totalDeposits, 0) / 1000000,
      loans: branchData.filter(b => b.region === 'Western').reduce((sum, b) => sum + b.totalLoanAmount, 0) / 1000000
    },
    { 
      region: 'Eastern', 
      branches: branchData.filter(b => b.region === 'Eastern').length,
      customers: branchData.filter(b => b.region === 'Eastern').reduce((sum, b) => sum + b.totalCustomers, 0),
      deposits: branchData.filter(b => b.region === 'Eastern').reduce((sum, b) => sum + b.totalDeposits, 0) / 1000000,
      loans: branchData.filter(b => b.region === 'Eastern').reduce((sum, b) => sum + b.totalLoanAmount, 0) / 1000000
    },
    { 
      region: 'Far Western', 
      branches: branchData.filter(b => b.region === 'Far Western').length,
      customers: branchData.filter(b => b.region === 'Far Western').reduce((sum, b) => sum + b.totalCustomers, 0),
      deposits: branchData.filter(b => b.region === 'Far Western').reduce((sum, b) => sum + b.totalDeposits, 0) / 1000000,
      loans: branchData.filter(b => b.region === 'Far Western').reduce((sum, b) => sum + b.totalLoanAmount, 0) / 1000000
    }
  ];

  return (
    <div className="branch-reports">
      {/* Header */}
      <div className="page-header">
        <div className="header-content">
          <h2>
            <FiFileText className="page-icon" />
            Branch Reports
          </h2>
          <p>Comprehensive branch-wise performance and operational reports</p>
        </div>
        <div className="header-actions">
          <ExportButtons 
            data={branchMetrics}
            filename="branch_reports"
            title="Branch Performance Report"
          />
        </div>
      </div>

      {/* Filters and Report Generation */}
      <div className="filters-section">
        <div className="filter-row">
          <div className="filter-group">
            <label htmlFor="branch-select">
              <FiMapPin />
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

          <div className="filter-group">
            <label htmlFor="report-type">
              <FiFileText />
              Report Type
            </label>
            <select 
              id="report-type"
              value={reportType} 
              onChange={(e) => setReportType(e.target.value)}
            >
              <option value="comprehensive">Comprehensive Report</option>
              <option value="financial">Financial Performance</option>
              <option value="operational">Operational Metrics</option>
              <option value="customer">Customer Analysis</option>
              <option value="risk">Risk Assessment</option>
            </select>
          </div>
        </div>

        <div className="filter-row">
          <div className="filter-group">
            <label htmlFor="start-date">Start Date</label>
            <input 
              type="date" 
              id="start-date"
              value={dateRange.startDate}
              onChange={(e) => setDateRange(prev => ({...prev, startDate: e.target.value}))}
            />
          </div>

          <div className="filter-group">
            <label htmlFor="end-date">End Date</label>
            <input 
              type="date" 
              id="end-date"
              value={dateRange.endDate}
              onChange={(e) => setDateRange(prev => ({...prev, endDate: e.target.value}))}
            />
          </div>

          <button className="btn btn-primary" onClick={generateReport}>
            <FiDownload />
            Generate Report
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="summary-grid">
        <div className="summary-card">
          <div className="summary-icon">
            <FiMapPin />
          </div>
          <div className="summary-content">
            <h3>{filteredBranchData.length}</h3>
            <p>{selectedBranch === 'all' ? 'Total Branches' : 'Selected Branch'}</p>
          </div>
        </div>

        <div className="summary-card">
          <div className="summary-icon">
            <FiUsers />
          </div>
          <div className="summary-content">
            <h3>{filteredBranchData.reduce((sum, branch) => sum + branch.totalCustomers, 0).toLocaleString()}</h3>
            <p>Total Customers</p>
          </div>
        </div>

        <div className="summary-card">
          <div className="summary-icon">
            <FiTrendingUp />
          </div>
          <div className="summary-content">
            <h3>रू {(filteredBranchData.reduce((sum, branch) => sum + branch.totalDeposits, 0) / 1000000).toFixed(0)}M</h3>
            <p>Total Deposits</p>
          </div>
        </div>

        <div className="summary-card">
          <div className="summary-icon">
            <FiPieChart />
          </div>
          <div className="summary-content">
            <h3>रू {(filteredBranchData.reduce((sum, branch) => sum + branch.totalLoanAmount, 0) / 1000000).toFixed(0)}M</h3>
            <p>Total Loans</p>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="charts-grid">
        {/* Branch Performance Comparison */}
        <div className="chart-container">
          <div className="chart-header">
            <h4>Branch Performance Comparison</h4>
            <FiBarChart />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={branchPerformanceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip formatter={(value, name) => {
                if (name === 'deposits' || name === 'loans' || name === 'netIncome') {
                  return [`रू ${value.toFixed(1)}M`, name.charAt(0).toUpperCase() + name.slice(1)];
                }
                if (name === 'par') {
                  return [`${value}%`, 'PAR Rate'];
                }
                return [value, name.charAt(0).toUpperCase() + name.slice(1)];
              }} />
              <Legend />
              <Bar dataKey="deposits" fill="#4CAF50" name="Deposits" />
              <Bar dataKey="loans" fill="#2196F3" name="Loans" />
              <Bar dataKey="netIncome" fill="#FF9800" name="Net Income" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Regional Analysis */}
        <div className="chart-container">
          <div className="chart-header">
            <h4>Regional Performance Analysis</h4>
            <FiMapPin />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={regionalData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="region" />
              <YAxis />
              <Tooltip formatter={(value, name) => {
                if (name === 'deposits' || name === 'loans') {
                  return [`रू ${value.toFixed(1)}M`, name.charAt(0).toUpperCase() + name.slice(1)];
                }
                return [value, name.charAt(0).toUpperCase() + name.slice(1)];
              }} />
              <Legend />
              <Bar dataKey="customers" fill="#9C27B0" name="Customers" />
              <Bar dataKey="deposits" fill="#4CAF50" name="Deposits (रू M)" />
              <Bar dataKey="loans" fill="#2196F3" name="Loans (रू M)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Detailed Branch Table */}
      <div className="table-container">
        <div className="table-header">
          <h4>Branch Performance Details</h4>
          <p>Comprehensive branch-wise performance metrics and analysis</p>
        </div>
        <DataTable 
          columns={columns} 
          data={branchMetrics}
          searchable={true}
          sortable={true}
        />
      </div>

      {/* Regional Summary */}
      <div className="regional-summary">
        <h4>Regional Summary</h4>
        <div className="regional-grid">
          {regionalData.map((region, index) => (
            <div key={index} className="regional-card">
              <div className="regional-header">
                <h5>{region.region} Region</h5>
                <span className="branch-count">{region.branches} Branches</span>
              </div>
              <div className="regional-metrics">
                <div className="regional-metric">
                  <span className="metric-label">Customers</span>
                  <span className="metric-value">{region.customers.toLocaleString()}</span>
                </div>
                <div className="regional-metric">
                  <span className="metric-label">Deposits</span>
                  <span className="metric-value">रू {region.deposits.toFixed(1)}M</span>
                </div>
                <div className="regional-metric">
                  <span className="metric-label">Loans</span>
                  <span className="metric-value">रू {region.loans.toFixed(1)}M</span>
                </div>
                <div className="regional-metric">
                  <span className="metric-label">LDR</span>
                  <span className="metric-value">{((region.loans / region.deposits) * 100).toFixed(1)}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Report Generation Status */}
      <div className="report-status">
        <div className="status-header">
          <h4>Report Generation</h4>
        </div>
        <div className="status-content">
          <p><strong>Selected Period:</strong> {selectedPeriod}</p>
          <p><strong>Date Range:</strong> {dateRange.startDate} to {dateRange.endDate}</p>
          <p><strong>Report Type:</strong> {reportType}</p>
          <p><strong>Branches:</strong> {selectedBranch === 'all' ? `All ${branchData.length} branches` : branchData.find(b => b.id.toString() === selectedBranch)?.branchName}</p>
        </div>
      </div>
    </div>
  );
};

export default BranchReports;
