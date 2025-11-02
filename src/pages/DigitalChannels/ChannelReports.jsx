import React, { useState } from 'react';
import { 
  FaChartLine, 
  FaMobile, 
  FaDesktop, 
  FaCreditCard, 
  FaUsers,
  FaArrowUp,
  FaArrowDown,
  FaDownload,
  FaPrint,
  FaShare,
  FaCalendarAlt,
  FaFilter
} from 'react-icons/fa';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  LineChart, 
  Line, 
  AreaChart, 
  Area,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts';
import DataTable from "../../components/common/DataTable";
import ExportButtons from "../../components/common/ExportButtons";
import { 
  channelReportsData, 
  digitalChannelStats,
  getChannelTransactionSummary,
  getChannelPerformanceMetrics
} from '../../data/digitalChannelsData';

const ChannelReports = () => {
  const [dateRange, setDateRange] = useState('month');
  const [selectedChannel, setSelectedChannel] = useState('All');
  const [reportType, setReportType] = useState('overview');

  const performanceMetrics = getChannelPerformanceMetrics();
  const transactionSummary = getChannelTransactionSummary();

  // Chart colors
  const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

  // Performance comparison data
  const channelPerformance = [
    {
      channel: 'Online Banking',
      uptime: performanceMetrics.onlineBankingUptime,
      satisfaction: 4.5,
      responseTime: 1.8,
      transactions: transactionSummary.online
    },
    {
      channel: 'Mobile Banking', 
      uptime: performanceMetrics.mobileBankingUptime,
      satisfaction: 4.7,
      responseTime: 1.2,
      transactions: transactionSummary.mobile
    },
    {
      channel: 'ATM Network',
      uptime: performanceMetrics.atmNetworkUptime,
      satisfaction: 4.2,
      responseTime: 3.0,
      transactions: transactionSummary.atm
    }
  ];

  // Service adoption data
  const serviceAdoption = [
    { service: 'Fund Transfer', adoption: 85, growth: 12 },
    { service: 'Balance Inquiry', adoption: 95, growth: 5 },
    { service: 'Bill Payment', adoption: 78, growth: 18 },
    { service: 'QR Payment', adoption: 65, growth: 35 },
    { service: 'Mobile Recharge', adoption: 70, growth: 8 },
    { service: 'Statement Download', adoption: 60, growth: 15 }
  ];

  // Monthly trends data
  const monthlyTrends = channelReportsData.transactionTrends.map(trend => ({
    ...trend,
    total: trend.mobile + trend.online + trend.atm,
    mobileGrowth: Math.round(Math.random() * 20) - 10,
    onlineGrowth: Math.round(Math.random() * 15) - 5,
    atmGrowth: Math.round(Math.random() * 10) - 15
  }));

  // Customer segmentation data
  const customerSegments = [
    { segment: 'Digital Natives', users: 1245, percentage: 35, avgTransactions: 45 },
    { segment: 'Traditional Users', users: 987, percentage: 28, avgTransactions: 12 },
    { segment: 'Business Customers', users: 456, percentage: 13, avgTransactions: 67 },
    { segment: 'Senior Citizens', users: 234, percentage: 7, avgTransactions: 8 },
    { segment: 'Others', users: 578, percentage: 17, avgTransactions: 25 }
  ];

  // Regional performance data
  const regionalData = [
    { region: 'Kathmandu Valley', users: 1850, transactions: 15670, revenue: 4500000 },
    { region: 'Pokhara', users: 756, transactions: 6780, revenue: 1890000 },
    { region: 'Chitwan', users: 654, transactions: 5430, revenue: 1650000 },
    { region: 'Biratnagar', users: 432, transactions: 3890, revenue: 1200000 },
    { region: 'Others', users: 808, transactions: 7230, revenue: 2760000 }
  ];

  const columns = [
    {
      key: 'channel',
      label: 'Channel',
      render: (value, row) => (
        <div className="flex items-center">
          {value === 'Mobile Banking' && <FaMobile className="mr-2 text-blue-500" />}
          {value === 'Online Banking' && <FaDesktop className="mr-2 text-green-500" />}
          {value === 'ATM Network' && <FaCreditCard className="mr-2 text-purple-500" />}
          <span className="font-medium">{value}</span>
        </div>
      )
    },
    {
      key: 'users',
      label: 'Total Users',
      render: (value) => value.toLocaleString()
    },
    {
      key: 'transactions',
      label: 'Monthly Transactions',
      render: (value) => value.toLocaleString()
    },
    {
      key: 'percentage',
      label: 'Market Share',
      render: (value) => (
        <div className="flex items-center">
          <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
            <div 
              className="bg-blue-500 h-2 rounded-full"
              style={{ width: `${value}%` }}
            ></div>
          </div>
          <span className="text-sm">{value}%</span>
        </div>
      )
    }
  ];

  const renderOverviewReport = () => (
    <div className="space-y-8">
      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <FaUsers className="h-8 w-8 text-blue-500" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Total Digital Users</p>
              <p className="text-2xl font-semibold text-gray-900">
                {channelReportsData.overview.totalUsers.toLocaleString()}
              </p>
              <p className="text-xs text-green-600 flex items-center mt-1">
                <FaArrowUp className="mr-1" />
                +12% from last month
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <FaChartLine className="h-8 w-8 text-green-500" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Monthly Transactions</p>
              <p className="text-2xl font-semibold text-gray-900">
                {channelReportsData.overview.monthlyTransactions.toLocaleString()}
              </p>
              <p className="text-xs text-green-600 flex items-center mt-1">
                <FaArrowUp className="mr-1" />
                +18% from last month
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <FaCreditCard className="h-8 w-8 text-purple-500" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Transaction Value</p>
              <p className="text-2xl font-semibold text-gray-900">
                रू {(channelReportsData.overview.totalTransactionValue / 10000000).toFixed(1)}Cr
              </p>
              <p className="text-xs text-green-600 flex items-center mt-1">
                <FaArrowUp className="mr-1" />
                +15% from last month
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <FaMobile className="h-8 w-8 text-orange-500" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Mobile Adoption</p>
              <p className="text-2xl font-semibold text-gray-900">68%</p>
              <p className="text-xs text-green-600 flex items-center mt-1">
                <FaArrowUp className="mr-1" />
                +5% from last month
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Channel Usage Chart */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Channel Usage Distribution</h3>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={channelReportsData.channelUsage}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="channel" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="transactions" fill="#3B82F6" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Transaction Trends */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Transaction Trends</h3>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={channelReportsData.transactionTrends}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="mobile" stroke="#3B82F6" strokeWidth={2} name="Mobile Banking" />
            <Line type="monotone" dataKey="online" stroke="#10B981" strokeWidth={2} name="Online Banking" />
            <Line type="monotone" dataKey="atm" stroke="#F59E0B" strokeWidth={2} name="ATM Network" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );

  const renderPerformanceReport = () => (
    <div className="space-y-8">
      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h4 className="font-medium text-gray-900 mb-4">System Uptime</h4>
          <div className="space-y-3">
            {channelPerformance.map((channel, index) => (
              <div key={index}>
                <div className="flex justify-between text-sm">
                  <span>{channel.channel}</span>
                  <span className="font-medium">{channel.uptime}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${
                      channel.uptime >= 99 ? 'bg-green-500' : 
                      channel.uptime >= 95 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${channel.uptime}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h4 className="font-medium text-gray-900 mb-4">Customer Satisfaction</h4>
          <div className="space-y-3">
            {channelPerformance.map((channel, index) => (
              <div key={index}>
                <div className="flex justify-between text-sm">
                  <span>{channel.channel}</span>
                  <span className="font-medium">{channel.satisfaction}/5.0</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-500 h-2 rounded-full"
                    style={{ width: `${(channel.satisfaction / 5) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h4 className="font-medium text-gray-900 mb-4">Response Time (seconds)</h4>
          <div className="space-y-3">
            {channelPerformance.map((channel, index) => (
              <div key={index} className="flex justify-between items-center">
                <span className="text-sm">{channel.channel}</span>
                <span className={`text-sm font-medium ${
                  channel.responseTime <= 2 ? 'text-green-600' : 
                  channel.responseTime <= 5 ? 'text-yellow-600' : 'text-red-600'
                }`}>
                  {channel.responseTime}s
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Performance Radar Chart */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Channel Performance Comparison</h3>
        <ResponsiveContainer width="100%" height={400}>
          <RadarChart data={[
            { metric: 'Uptime', 'Online Banking': 99.2, 'Mobile Banking': 98.8, 'ATM Network': 94.5 },
            { metric: 'Satisfaction', 'Online Banking': 90, 'Mobile Banking': 94, 'ATM Network': 84 },
            { metric: 'Response Time', 'Online Banking': 91, 'Mobile Banking': 94, 'ATM Network': 70 },
            { metric: 'Availability', 'Online Banking': 95, 'Mobile Banking': 92, 'ATM Network': 88 },
            { metric: 'Security', 'Online Banking': 96, 'Mobile Banking': 94, 'ATM Network': 92 }
          ]}>
            <PolarGrid />
            <PolarAngleAxis dataKey="metric" />
            <PolarRadiusAxis angle={90} domain={[0, 100]} />
            <Radar name="Online Banking" dataKey="Online Banking" stroke="#10B981" fill="#10B981" fillOpacity={0.6} />
            <Radar name="Mobile Banking" dataKey="Mobile Banking" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.6} />
            <Radar name="ATM Network" dataKey="ATM Network" stroke="#F59E0B" fill="#F59E0B" fillOpacity={0.6} />
            <Tooltip />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );

  const renderUsageReport = () => (
    <div className="space-y-8">
      {/* Device Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Device Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={channelReportsData.deviceAnalytics}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ device, percentage }) => `${device}: ${percentage}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="users"
              >
                {channelReportsData.deviceAnalytics.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Service Usage</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={channelReportsData.serviceUsage} layout="horizontal">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="service" type="category" width={120} />
              <Tooltip />
              <Bar dataKey="count" fill="#3B82F6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Service Adoption Trends */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Service Adoption & Growth</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Service</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Adoption Rate</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Growth Rate</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Trend</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {serviceAdoption.map((service, index) => (
                <tr key={index}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {service.service}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-16 bg-gray-200 rounded-full h-2 mr-3">
                        <div 
                          className="bg-blue-500 h-2 rounded-full"
                          style={{ width: `${service.adoption}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-gray-900">{service.adoption}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <span className={`inline-flex items-center ${
                      service.growth > 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {service.growth > 0 ? <FaArrowUp className="mr-1" /> : <FaArrowDown className="mr-1" />}
                      {service.growth > 0 ? '+' : ''}{service.growth}%
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      service.growth > 15 ? 'bg-green-100 text-green-800' :
                      service.growth > 5 ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {service.growth > 15 ? 'High Growth' :
                       service.growth > 5 ? 'Moderate Growth' :
                       'Low Growth'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Customer Segmentation */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Customer Segmentation</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {customerSegments.map((segment, index) => (
            <div key={index} className="text-center p-4 border rounded-lg">
              <h4 className="font-medium text-gray-900 mb-2">{segment.segment}</h4>
              <p className="text-2xl font-bold text-blue-600">{segment.users}</p>
              <p className="text-sm text-gray-500">{segment.percentage}% of users</p>
              <p className="text-xs text-gray-400 mt-1">{segment.avgTransactions} avg txns/month</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderRegionalReport = () => (
    <div className="space-y-8">
      {/* Regional Performance */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Regional Performance</h3>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={regionalData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="region" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="users" fill="#3B82F6" name="Users" />
            <Bar dataKey="transactions" fill="#10B981" name="Transactions" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Regional Revenue */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Regional Revenue Distribution</h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={regionalData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ region, revenue }) => `${region}: रू ${(revenue/1000000).toFixed(1)}M`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="revenue"
            >
              {regionalData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => [`रू ${(value/1000000).toFixed(1)}M`, 'Revenue']} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );

  const getReportContent = () => {
    switch (reportType) {
      case 'performance':
        return renderPerformanceReport();
      case 'usage':
        return renderUsageReport();
      case 'regional':
        return renderRegionalReport();
      default:
        return renderOverviewReport();
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Channel Reports & Analytics</h1>
        <p className="mt-2 text-gray-600">
          Comprehensive reports and analytics for all digital channels
        </p>
      </div>

      {/* Report Controls */}
      <div className="mb-8 bg-white rounded-lg shadow p-6">
        <div className="flex flex-wrap gap-4 items-center justify-between">
          <div className="flex flex-wrap gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Report Type</label>
              <select
                value={reportType}
                onChange={(e) => setReportType(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="overview">Overview Report</option>
                <option value="performance">Performance Report</option>
                <option value="usage">Usage Analytics</option>
                <option value="regional">Regional Analysis</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date Range</label>
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="week">Last 7 Days</option>
                <option value="month">Last 30 Days</option>
                <option value="quarter">Last Quarter</option>
                <option value="year">Last Year</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Channel</label>
              <select
                value={selectedChannel}
                onChange={(e) => setSelectedChannel(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="All">All Channels</option>
                <option value="Mobile Banking">Mobile Banking</option>
                <option value="Online Banking">Online Banking</option>
                <option value="ATM Network">ATM Network</option>
              </select>
            </div>
          </div>
          
          <div className="flex gap-2">
            <ExportButtons
              data={channelReportsData}
              filename={`channel_report_${reportType}_${dateRange}`}
              title={`Digital Channel ${reportType} Report`}
              showPrint={true}
              showShare={true}
            />
          </div>
        </div>
      </div>

      {/* Report Content */}
      {getReportContent()}

      {/* Channel Comparison Table */}
      <div className="mt-8 bg-white rounded-lg shadow overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Channel Performance Summary</h3>
        </div>
        <DataTable
          columns={columns}
          data={channelReportsData.channelUsage}
          searchable={false}
          itemsPerPage={10}
        />
      </div>

      {/* Export Summary */}
      <div className="mt-8 bg-gray-50 rounded-lg p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-medium text-gray-900">Report Summary</h3>
            <p className="text-sm text-gray-600 mt-1">
              Generated on {new Date().toLocaleDateString()} | 
              Report Type: {reportType.charAt(0).toUpperCase() + reportType.slice(1)} | 
              Date Range: {dateRange.charAt(0).toUpperCase() + dateRange.slice(1)}
            </p>
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <FaCalendarAlt />
            <span>Auto-refresh: Every 30 minutes</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChannelReports;
