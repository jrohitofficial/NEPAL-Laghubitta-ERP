import React, { useState, useRef } from 'react';
import { FiDownload, FiCalendar, FiTrendingUp, FiUsers, FiDollarSign, FiPieChart } from 'react-icons/fi';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import ExportButtons from '../../components/common/ExportButtons';
import { getReports } from '../../data/reportsData';
import { formatCurrency } from '../../utils/helpers';
import './Reports.css';

const Reports = () => {
  const pageRef = useRef();
  const reports = getReports();
  
  const [dateRange, setDateRange] = useState({
    startDate: new Date(new Date().setMonth(new Date().getMonth() - 6)).toISOString().split('T')[0],
    endDate: new Date().toISOString().split('T')[0]
  });

  const COLORS = ['#c41e3a', '#2563eb', '#16a34a', '#f59e0b', '#8b5cf6', '#ef4444'];

  // Branch Performance Data
  const branchData = reports.branchPerformance.map(branch => ({
    name: branch.branchName,
    customers: branch.totalCustomers,
    deposits: branch.totalDeposits / 1000000,
    loans: branch.totalLoans / 1000000
  }));

  // Customer Account Types
  const accountTypeData = reports.customerStats.accountTypes.map((type, index) => ({
    name: type.type,
    value: type.count,
    color: COLORS[index % COLORS.length]
  }));

  // Loan Portfolio Analysis
  const loanPortfolioData = reports.loanAnalysis.monthlyData.map(month => ({
    month: month.month,
    disbursed: month.disbursed / 1000000,
    collected: month.collected / 1000000
  }));

  // Savings Growth
  const savingsGrowthData = reports.savingsAnalysis.monthlyGrowth.map(month => ({
    month: month.month,
    amount: month.amount / 1000000
  }));

  const exportData = [
    ...branchData.map(b => ({
      Category: 'Branch Performance',
      Name: b.name,
      Customers: b.customers,
      'Deposits (M)': b.deposits.toFixed(2),
      'Loans (M)': b.loans.toFixed(2)
    })),
    ...accountTypeData.map(a => ({
      Category: 'Account Types',
      Type: a.name,
      Count: a.value
    }))
  ];

  return (
    <div className="reports-page" ref={pageRef}>
      <div className="page-header">
        <div>
          <h1>Reports & Analytics</h1>
          <p>Comprehensive business intelligence and performance metrics</p>
        </div>
        <ExportButtons
          data={exportData}
          columns={[
            { header: 'Category', dataKey: 'Category' },
            { header: 'Name/Type', dataKey: 'Name' },
            { header: 'Value', dataKey: 'Customers' }
          ]}
          filename="reports-analytics"
          title="Reports & Analytics - NMB Microfinance"
          elementRef={pageRef}
        />
      </div>

      {/* Date Range Filter */}
      <div className="card filters-section">
        <div className="form-grid">
          <div className="form-group">
            <label><FiCalendar /> Start Date</label>
            <input
              type="date"
              value={dateRange.startDate}
              onChange={(e) => setDateRange({ ...dateRange, startDate: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label><FiCalendar /> End Date</label>
            <input
              type="date"
              value={dateRange.endDate}
              onChange={(e) => setDateRange({ ...dateRange, endDate: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>&nbsp;</label>
            <button className="btn btn-primary">
              <FiDownload /> Generate Report
            </button>
          </div>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#e3f2fd' }}>
            <FiUsers color="#2563eb" />
          </div>
          <div className="stat-info">
            <h3>{reports.customerStats.total.toLocaleString()}</h3>
            <p>Total Customers</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#f3e8ff' }}>
            <FiDollarSign color="#8b5cf6" />
          </div>
          <div className="stat-info">
            <h3>{formatCurrency(reports.loanAnalysis.totalDisbursed)}</h3>
            <p>Total Loans Disbursed</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#dcfce7' }}>
            <FiTrendingUp color="#16a34a" />
          </div>
          <div className="stat-info">
            <h3>{formatCurrency(reports.savingsAnalysis.totalSavings)}</h3>
            <p>Total Savings</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#fee2e2' }}>
            <FiPieChart color="#ef4444" />
          </div>
          <div className="stat-info">
            <h3>{reports.branchPerformance.length}</h3>
            <p>Active Branches</p>
          </div>
        </div>
      </div>

      {/* Branch Performance Chart */}
      <div className="card">
        <div className="card-header">
          <h3>Branch Performance Comparison</h3>
          <p>Customers, deposits, and loans by branch (in millions NPR)</p>
        </div>
        <div className="card-body">
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={branchData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip 
                formatter={(value) => typeof value === 'number' ? value.toFixed(2) : value}
              />
              <Legend />
              <Bar dataKey="customers" fill="#2563eb" name="Customers" />
              <Bar dataKey="deposits" fill="#16a34a" name="Deposits (M)" />
              <Bar dataKey="loans" fill="#c41e3a" name="Loans (M)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="reports-grid">
        {/* Customer Account Types */}
        <div className="card">
          <div className="card-header">
            <h3>Customer Account Distribution</h3>
            <p>Breakdown by account type</p>
          </div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={accountTypeData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {accountTypeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="legend-list">
              {accountTypeData.map((item, index) => (
                <div key={index} className="legend-item">
                  <span className="legend-color" style={{ backgroundColor: item.color }}></span>
                  <span>{item.name}: {item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Loan Portfolio Analysis */}
        <div className="card">
          <div className="card-header">
            <h3>Loan Portfolio Analysis</h3>
            <p>Monthly disbursement vs collection (in millions NPR)</p>
          </div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={loanPortfolioData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => value.toFixed(2)} />
                <Legend />
                <Line type="monotone" dataKey="disbursed" stroke="#c41e3a" name="Disbursed (M)" strokeWidth={2} />
                <Line type="monotone" dataKey="collected" stroke="#16a34a" name="Collected (M)" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Savings Growth Trend */}
        <div className="card full-width">
          <div className="card-header">
            <h3>Savings Growth Trend</h3>
            <p>Monthly savings growth (in millions NPR)</p>
          </div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={savingsGrowthData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => value.toFixed(2)} />
                <Legend />
                <Line type="monotone" dataKey="amount" stroke="#2563eb" name="Savings (M)" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Compliance Status */}
      <div className="card">
        <div className="card-header">
          <h3>Compliance & Regulatory Reports</h3>
          <p>Nepal Rastra Bank (NRB) reporting status</p>
        </div>
        <div className="card-body">
          <div className="compliance-grid">
            {reports.complianceStatus.map((item, index) => (
              <div key={index} className="compliance-item">
                <div className="compliance-header">
                  <h4>{item.reportType}</h4>
                  <span className={`badge badge-${item.status === 'Submitted' ? 'success' : item.status === 'Pending' ? 'warning' : 'danger'}`}>
                    {item.status}
                  </span>
                </div>
                <p className="text-muted">Due: {item.dueDate}</p>
                {item.submittedDate && <p className="text-muted">Submitted: {item.submittedDate}</p>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
