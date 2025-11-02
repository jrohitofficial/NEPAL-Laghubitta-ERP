import React, { useRef } from 'react';
import { 
  PieChart, Pie, Cell, BarChart, Bar, LineChart, Line, 
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer 
} from 'recharts';
import { 
  FiUsers, FiDollarSign, FiCreditCard, FiTrendingUp, FiMapPin, FiShield 
} from 'react-icons/fi';
import StatCard from '../../components/common/StatCard';
import DataTable from '../../components/common/DataTable';
import ExportButtons from '../../components/common/ExportButtons';
import {
  getDashboardStats,
  getMonthlyData,
  getLoanDistribution,
  getSavingsDistribution,
  getBranchPerformance,
  getRecentTransactions
} from '../../data/dashboardData';
import { formatCurrency, formatDate } from '../../utils/helpers';
import './Dashboard.css';

const Dashboard = () => {
  const dashboardRef = useRef();
  const stats = getDashboardStats();
  const monthlyData = getMonthlyData();
  const loanDistribution = getLoanDistribution();
  const savingsDistribution = getSavingsDistribution();
  const branchPerformance = getBranchPerformance();
  const recentTransactions = getRecentTransactions();

  const COLORS = ['#c41e3a', '#1e3a8a', '#10b981', '#f59e0b', '#8b5cf6'];

  const transactionColumns = [
    { key: 'id', label: 'Transaction ID', sortable: true },
    { 
      key: 'date', 
      label: 'Date', 
      sortable: true,
      render: (value) => formatDate(value)
    },
    { key: 'type', label: 'Type', sortable: true },
    { key: 'customer', label: 'Customer', sortable: true },
    { 
      key: 'amount', 
      label: 'Amount', 
      sortable: true,
      render: (value) => formatCurrency(value)
    },
    { 
      key: 'status', 
      label: 'Status',
      render: (value) => <span className="badge badge-success">{value}</span>
    },
    { key: 'branch', label: 'Branch' }
  ];

  const exportData = recentTransactions.map(txn => ({
    'Transaction ID': txn.id,
    'Date': formatDate(txn.date),
    'Type': txn.type,
    'Customer': txn.customer,
    'Amount': formatCurrency(txn.amount),
    'Status': txn.status,
    'Branch': txn.branch
  }));

  const exportColumns = [
    { header: 'Transaction ID', dataKey: 'Transaction ID' },
    { header: 'Date', dataKey: 'Date' },
    { header: 'Type', dataKey: 'Type' },
    { header: 'Customer', dataKey: 'Customer' },
    { header: 'Amount', dataKey: 'Amount' },
    { header: 'Status', dataKey: 'Status' },
    { header: 'Branch', dataKey: 'Branch' }
  ];

  return (
    <div className="dashboard" ref={dashboardRef}>
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p>Overview of operations and performance</p>
        </div>
        <div className="no-print">
          <ExportButtons
            data={exportData}
            columns={exportColumns}
            filename="dashboard-report"
            title="Dashboard Report"
            elementRef={dashboardRef}
          />
        </div>
      </div>

      {/* Key Statistics */}
      <div className="stats-grid">
        <StatCard
          title="Total Customers"
          value={stats.totalCustomers.toLocaleString()}
          icon={FiUsers}
          trend={stats.customerGrowth}
          trendLabel="from last month"
          color="primary"
        />
        <StatCard
          title="Total Savings"
          value={formatCurrency(stats.totalSavings)}
          icon={FiDollarSign}
          trend={stats.savingsGrowth}
          trendLabel="from last month"
          color="success"
        />
        <StatCard
          title="Total Loans"
          value={formatCurrency(stats.totalLoans)}
          icon={FiCreditCard}
          trend={stats.loanGrowth}
          trendLabel="from last month"
          color="warning"
        />
        <StatCard
          title="Monthly Revenue"
          value={formatCurrency(stats.monthlyRevenue)}
          icon={FiTrendingUp}
          trend={stats.revenueGrowth}
          trendLabel="from last month"
          color="info"
        />
        <StatCard
          title="Active Branches"
          value={stats.totalBranches}
          icon={FiMapPin}
          color="primary"
        />
        <StatCard
          title="Insurance Policies"
          value={formatCurrency(stats.totalInsurance)}
          icon={FiShield}
          color="success"
        />
      </div>

      {/* Charts Section */}
      <div className="charts-grid">
        {/* Monthly Performance */}
        <div className="card">
          <div className="card-header">
            <h3>Monthly Performance Trends</h3>
          </div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => formatCurrency(value)} />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="savings" 
                  stroke="#10b981" 
                  strokeWidth={2}
                  name="Savings"
                />
                <Line 
                  type="monotone" 
                  dataKey="loans" 
                  stroke="#c41e3a" 
                  strokeWidth={2}
                  name="Loans"
                />
                <Line 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#3b82f6" 
                  strokeWidth={2}
                  name="Revenue"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Loan Distribution */}
        <div className="card">
          <div className="card-header">
            <h3>Loan Portfolio Distribution</h3>
          </div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={loanDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => `${entry.name}: ${entry.value}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {loanDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${value}%`} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Savings Distribution */}
        <div className="card">
          <div className="card-header">
            <h3>Savings Accounts Distribution</h3>
          </div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={savingsDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => `${entry.name}: ${entry.value}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {savingsDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${value}%`} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Branch Performance */}
        <div className="card">
          <div className="card-header">
            <h3>Branch Performance Comparison</h3>
          </div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={branchPerformance}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="branchName" angle={-15} textAnchor="end" height={80} />
                <YAxis />
                <Tooltip formatter={(value) => formatCurrency(value)} />
                <Legend />
                <Bar dataKey="savings" fill="#10b981" name="Savings" />
                <Bar dataKey="loans" fill="#c41e3a" name="Loans" />
                <Bar dataKey="revenue" fill="#3b82f6" name="Revenue" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="card">
        <div className="card-header">
          <h3>Recent Transactions</h3>
        </div>
        <div className="card-body">
          <DataTable
            data={recentTransactions}
            columns={transactionColumns}
            searchable={true}
            pagination={true}
            itemsPerPage={5}
          />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
