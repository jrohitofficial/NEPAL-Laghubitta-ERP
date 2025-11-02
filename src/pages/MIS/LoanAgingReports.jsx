import React, { useState, useMemo } from 'react';
import { 
  FiClock, 
  FiAlertTriangle, 
  FiFilter,
  FiCalendar,
  FiDownload,
  FiUser,
  FiMapPin,
  FiDollarSign,
  FiTrendingUp,
  FiBarChart
} from 'react-icons/fi';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import DataTable from "../../components/common/DataTable";
import ExportButtons from "../../components/common/ExportButtons";
import { loanAgingData, branchData } from '../../data/misData';

const LoanAgingReports = () => {
  const [selectedBranch, setSelectedBranch] = useState('all');
  const [selectedAgingBucket, setSelectedAgingBucket] = useState('all');
  const [selectedRiskCategory, setSelectedRiskCategory] = useState('all');
  const [sortBy, setSortBy] = useState('daysOverdue');
  const [sortOrder, setSortOrder] = useState('desc');

  const filteredData = useMemo(() => {
    let filtered = [...loanAgingData];

    if (selectedBranch !== 'all') {
      filtered = filtered.filter(loan => loan.branch === selectedBranch);
    }

    if (selectedAgingBucket !== 'all') {
      filtered = filtered.filter(loan => loan.agingBucket === selectedAgingBucket);
    }

    if (selectedRiskCategory !== 'all') {
      filtered = filtered.filter(loan => loan.riskCategory === selectedRiskCategory);
    }

    // Sort the data
    filtered.sort((a, b) => {
      let aValue = a[sortBy];
      let bValue = b[sortBy];

      if (typeof aValue === 'string') {
        aValue = aValue.toLowerCase();
        bValue = bValue.toLowerCase();
      }

      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    return filtered;
  }, [selectedBranch, selectedAgingBucket, selectedRiskCategory, sortBy, sortOrder]);

  const agingSummary = useMemo(() => {
    const summary = {
      '1-30 Days': { count: 0, amount: 0, overdue: 0 },
      '31-60 Days': { count: 0, amount: 0, overdue: 0 },
      '61-90 Days': { count: 0, amount: 0, overdue: 0 },
      '90+ Days': { count: 0, amount: 0, overdue: 0 }
    };

    loanAgingData.forEach(loan => {
      if (summary[loan.agingBucket]) {
        summary[loan.agingBucket].count++;
        summary[loan.agingBucket].amount += loan.outstandingAmount;
        summary[loan.agingBucket].overdue += loan.overdueAmount;
      }
    });

    return Object.entries(summary).map(([bucket, data]) => ({
      bucket,
      count: data.count,
      amount: data.amount / 1000000, // Convert to millions
      overdue: data.overdue / 1000000 // Convert to millions
    }));
  }, []);

  const branchAgingSummary = useMemo(() => {
    const branchSummary = {};

    loanAgingData.forEach(loan => {
      if (!branchSummary[loan.branch]) {
        branchSummary[loan.branch] = {
          branch: loan.branch,
          totalLoans: 0,
          totalOverdue: 0,
          totalOutstanding: 0,
          avgDaysOverdue: 0
        };
      }

      branchSummary[loan.branch].totalLoans++;
      branchSummary[loan.branch].totalOverdue += loan.overdueAmount;
      branchSummary[loan.branch].totalOutstanding += loan.outstandingAmount;
      branchSummary[loan.branch].avgDaysOverdue += loan.daysOverdue;
    });

    return Object.values(branchSummary).map(branch => ({
      ...branch,
      avgDaysOverdue: Math.round(branch.avgDaysOverdue / branch.totalLoans),
      overduePercentage: ((branch.totalOverdue / branch.totalOutstanding) * 100).toFixed(2)
    }));
  }, []);

  const riskDistribution = useMemo(() => {
    const distribution = {
      'Low': { count: 0, color: '#4CAF50' },
      'Medium': { count: 0, color: '#FF9800' },
      'High': { count: 0, color: '#FF5722' },
      'Very High': { count: 0, color: '#D32F2F' }
    };

    loanAgingData.forEach(loan => {
      if (distribution[loan.riskCategory]) {
        distribution[loan.riskCategory].count++;
      }
    });

    return Object.entries(distribution).map(([category, data]) => ({
      name: category,
      value: data.count,
      color: data.color,
      percentage: ((data.count / loanAgingData.length) * 100).toFixed(1)
    }));
  }, []);

  const columns = [
    { 
      key: 'customerName', 
      label: 'Customer Name',
      render: (value, row) => (
        <div className="customer-info">
          <strong>{value}</strong>
          <small>{row.loanAccount}</small>
        </div>
      )
    },
    { key: 'loanType', label: 'Loan Type' },
    { 
      key: 'outstandingAmount', 
      label: 'Outstanding (रू)',
      render: (value) => `रू ${value.toLocaleString()}`
    },
    { 
      key: 'overdueAmount', 
      label: 'Overdue (रू)',
      render: (value) => (
        <span className="amount-cell danger">
          रू {value.toLocaleString()}
        </span>
      )
    },
    { 
      key: 'daysOverdue', 
      label: 'Days Overdue',
      render: (value) => (
        <span className={`badge ${
          value > 90 ? 'badge-danger' : 
          value > 60 ? 'badge-warning' : 
          value > 30 ? 'badge-info' : 'badge-success'
        }`}>
          {value} days
        </span>
      )
    },
    { 
      key: 'agingBucket', 
      label: 'Aging Bucket',
      render: (value) => (
        <span className={`aging-bucket ${
          value === '1-30 Days' ? 'days-1-30' : 
          value === '31-60 Days' ? 'days-31-60' : 
          value === '61-90 Days' ? 'days-61-90' : 
          'days-90-plus'
        }`}>
          {value}
        </span>
      )
    },
    { key: 'branch', label: 'Branch' },
    { key: 'loanOfficer', label: 'Loan Officer' },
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
    },
    { key: 'lastPaymentDate', label: 'Last Payment' },
    { key: 'nextDueDate', label: 'Next Due Date' }
  ];

  const branchColumns = [
    { key: 'branch', label: 'Branch', render: (value) => <strong>{value}</strong> },
    { 
      key: 'totalLoans', 
      label: 'Total Loans',
      render: (value) => value.toLocaleString()
    },
    { 
      key: 'totalOutstanding', 
      label: 'Outstanding (रू)',
      render: (value) => `रू ${(value / 1000000).toFixed(1)}M`
    },
    { 
      key: 'totalOverdue', 
      label: 'Overdue Amount (रू)',
      render: (value) => (
        <span className="amount-cell danger">
          रू {(value / 1000000).toFixed(1)}M
        </span>
      )
    },
    { 
      key: 'overduePercentage', 
      label: 'Overdue %',
      render: (value) => (
        <span className={`badge ${
          parseFloat(value) > 10 ? 'badge-danger' : 
          parseFloat(value) > 5 ? 'badge-warning' : 'badge-success'
        }`}>
          {value}%
        </span>
      )
    },
    { 
      key: 'avgDaysOverdue', 
      label: 'Avg Days Overdue',
      render: (value) => `${value} days`
    }
  ];

  const uniqueBranches = [...new Set(loanAgingData.map(loan => loan.branch))];
  const uniqueAgingBuckets = [...new Set(loanAgingData.map(loan => loan.agingBucket))];
  const uniqueRiskCategories = [...new Set(loanAgingData.map(loan => loan.riskCategory))];

  const totalOverdueAmount = filteredData.reduce((sum, loan) => sum + loan.overdueAmount, 0);
  const totalOutstandingAmount = filteredData.reduce((sum, loan) => sum + loan.outstandingAmount, 0);
  const avgDaysOverdue = Math.round(filteredData.reduce((sum, loan) => sum + loan.daysOverdue, 0) / filteredData.length);

  return (
    <div className="loan-aging-reports">
      {/* Header */}
      <div className="page-header">
        <div className="header-content">
          <h2>
            <FiClock className="page-icon" />
            Loan Aging Reports
          </h2>
          <p>Comprehensive loan portfolio aging analysis and delinquency tracking</p>
        </div>
        <div className="header-actions">
          <ExportButtons 
            data={filteredData}
            filename="loan_aging_report"
            title="Loan Aging Analysis Report"
          />
        </div>
      </div>

      {/* Filters */}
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
              {uniqueBranches.map(branch => (
                <option key={branch} value={branch}>{branch}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="aging-select">
              <FiClock />
              Aging Bucket
            </label>
            <select 
              id="aging-select"
              value={selectedAgingBucket} 
              onChange={(e) => setSelectedAgingBucket(e.target.value)}
            >
              <option value="all">All Buckets</option>
              {uniqueAgingBuckets.map(bucket => (
                <option key={bucket} value={bucket}>{bucket}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="risk-select">
              <FiAlertTriangle />
              Risk Category
            </label>
            <select 
              id="risk-select"
              value={selectedRiskCategory} 
              onChange={(e) => setSelectedRiskCategory(e.target.value)}
            >
              <option value="all">All Categories</option>
              {uniqueRiskCategories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="sort-select">
              <FiFilter />
              Sort By
            </label>
            <select 
              id="sort-select"
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="daysOverdue">Days Overdue</option>
              <option value="overdueAmount">Overdue Amount</option>
              <option value="outstandingAmount">Outstanding Amount</option>
              <option value="customerName">Customer Name</option>
              <option value="branch">Branch</option>
            </select>
          </div>

          <button 
            className="btn btn-outline"
            onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
          >
            {sortOrder === 'asc' ? '↑' : '↓'} {sortOrder.toUpperCase()}
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="aging-summary-grid">
        <div className="aging-summary-card">
          <div className="card-icon">
            <FiUser />
          </div>
          <div className="card-content">
            <h3>{filteredData.length}</h3>
            <p>Total Overdue Loans</p>
            <span className="card-change">
              {((filteredData.length / loanAgingData.length) * 100).toFixed(1)}% of portfolio
            </span>
          </div>
        </div>

        <div className="aging-summary-card">
          <div className="card-icon">
            <FiDollarSign />
          </div>
          <div className="card-content">
            <h3>रू {(totalOverdueAmount / 1000000).toFixed(1)}M</h3>
            <p>Total Overdue Amount</p>
            <span className="card-change">
              {((totalOverdueAmount / totalOutstandingAmount) * 100).toFixed(1)}% of outstanding
            </span>
          </div>
        </div>

        <div className="aging-summary-card">
          <div className="card-icon">
            <FiClock />
          </div>
          <div className="card-content">
            <h3>{avgDaysOverdue}</h3>
            <p>Avg Days Overdue</p>
            <span className="card-change">
              {avgDaysOverdue > 30 ? 'Needs attention' : 'Within range'}
            </span>
          </div>
        </div>

        <div className="aging-summary-card">
          <div className="card-icon">
            <FiAlertTriangle />
          </div>
          <div className="card-content">
            <h3>{filteredData.filter(loan => loan.riskCategory === 'Very High').length}</h3>
            <p>High Risk Loans</p>
            <span className="card-change">
              Immediate action required
            </span>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="charts-grid">
        {/* Aging Distribution Chart */}
        <div className="chart-container">
          <div className="chart-header">
            <h4>Loan Aging Distribution</h4>
            <FiBarChart />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={agingSummary}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="bucket" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip formatter={(value, name) => {
                if (name === 'count') {
                  return [value, 'Loan Count'];
                }
                return [`रू ${value.toFixed(1)}M`, name === 'amount' ? 'Outstanding Amount' : 'Overdue Amount'];
              }} />
              <Legend />
              <Bar yAxisId="left" dataKey="count" fill="#2196F3" name="Loan Count" />
              <Bar yAxisId="right" dataKey="overdue" fill="#FF5722" name="Overdue Amount (रू M)" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Branch Comparison Chart */}
        <div className="chart-container">
          <div className="chart-header">
            <h4>Branch-wise Overdue Analysis</h4>
            <FiMapPin />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={branchAgingSummary}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="branch" angle={-45} textAnchor="end" height={80} />
              <YAxis />
              <Tooltip formatter={(value, name) => {
                if (name === 'totalLoans') {
                  return [value, 'Total Loans'];
                }
                if (name === 'overduePercentage') {
                  return [`${value}%`, 'Overdue Percentage'];
                }
                return [`रू ${(value / 1000000).toFixed(1)}M`, 'Overdue Amount'];
              }} />
              <Legend />
              <Bar dataKey="totalLoans" fill="#4CAF50" name="Total Loans" />
              <Bar dataKey="totalOverdue" fill="#FF5722" name="Overdue Amount (रू)" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Risk Distribution Pie Chart */}
        <div className="chart-container">
          <div className="chart-header">
            <h4>Risk Category Distribution</h4>
            <FiAlertTriangle />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={riskDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percentage }) => `${name}: ${percentage}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {riskDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value, name, props) => [
                `${value} loans (${props.payload.percentage}%)`, 
                props.payload.name
              ]} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Branch Summary Table */}
      <div className="table-container">
        <div className="table-header">
          <h4>Branch-wise Aging Summary</h4>
          <p>Summary of overdue loans by branch</p>
        </div>
        <DataTable 
          columns={branchColumns} 
          data={branchAgingSummary}
          searchable={true}
          sortable={true}
        />
      </div>

      {/* Detailed Loan Aging Table */}
      <div className="table-container">
        <div className="table-header">
          <h4>Detailed Loan Aging Analysis</h4>
          <p>Individual loan accounts with aging details</p>
        </div>
        <DataTable 
          columns={columns} 
          data={filteredData}
          searchable={true}
          sortable={true}
        />
      </div>

      {/* Action Items Section */}
      <div className="action-items">
        <h4>Recommended Actions</h4>
        <div className="action-categories">
          <div className="action-category immediate">
            <h5>Immediate Actions (90+ Days)</h5>
            <ul>
              {filteredData
                .filter(loan => loan.agingBucket === '90+ Days')
                .slice(0, 5)
                .map(loan => (
                  <li key={loan.id}>
                    <strong>{loan.customerName}</strong> - रू {loan.overdueAmount.toLocaleString()} 
                    ({loan.daysOverdue} days) - Contact loan officer: {loan.loanOfficer}
                  </li>
                ))}
            </ul>
          </div>

          <div className="action-category urgent">
            <h5>Urgent Actions (61-90 Days)</h5>
            <ul>
              {filteredData
                .filter(loan => loan.agingBucket === '61-90 Days')
                .slice(0, 5)
                .map(loan => (
                  <li key={loan.id}>
                    <strong>{loan.customerName}</strong> - रू {loan.overdueAmount.toLocaleString()} 
                    ({loan.daysOverdue} days) - Escalate to branch manager
                  </li>
                ))}
            </ul>
          </div>

          <div className="action-category followup">
            <h5>Follow-up Required (31-60 Days)</h5>
            <ul>
              {filteredData
                .filter(loan => loan.agingBucket === '31-60 Days')
                .slice(0, 5)
                .map(loan => (
                  <li key={loan.id}>
                    <strong>{loan.customerName}</strong> - रू {loan.overdueAmount.toLocaleString()} 
                    ({loan.daysOverdue} days) - Schedule payment plan discussion
                  </li>
                ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoanAgingReports;
