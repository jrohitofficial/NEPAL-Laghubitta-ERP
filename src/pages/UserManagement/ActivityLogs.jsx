import React, { useState, useMemo } from 'react';
import { 
  FaEye, FaDownload, FaFilter, FaCalendarAlt, FaUser, 
  FaShieldAlt, FaCog, FaDatabase, FaSignInAlt, FaSignOutAlt,
  FaEdit, FaTrash, FaPlus, FaExclamationTriangle, FaCheck,
  FaClock, FaMapMarkerAlt, FaDesktop, FaMobile, FaBan
} from 'react-icons/fa';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell, AreaChart, Area
} from 'recharts';
import DataTable from "../../components/common/DataTable";
import ExportButtons from "../../components/common/ExportButtons";
import Modal from "../../components/common/Modal";
import StatCard from "../../components/common/StatCard";
import { 
  activityLogsData, 
  userAccountsData,
  userManagementStats
} from '../../data/userManagementData';

const ActivityLogs = () => {
  const [logs, setLogs] = useState(activityLogsData);
  const [selectedLog, setSelectedLog] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [userFilter, setUserFilter] = useState('all');
  const [moduleFilter, setModuleFilter] = useState('all');
  const [severityFilter, setSeverityFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [dateRange, setDateRange] = useState('today');

  // Filter logs based on search and filters
  const filteredLogs = useMemo(() => {
    let filtered = logs.filter(log => {
      const matchesSearch = log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          log.details.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          log.username.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesUser = userFilter === 'all' || log.username === userFilter;
      const matchesModule = moduleFilter === 'all' || log.module === moduleFilter;
      const matchesSeverity = severityFilter === 'all' || log.severity === severityFilter;
      const matchesCategory = categoryFilter === 'all' || log.category === categoryFilter;
      
      return matchesSearch && matchesUser && matchesModule && matchesSeverity && matchesCategory;
    });

    // Apply date filter
    const now = new Date();
    if (dateRange === 'today') {
      const today = now.toISOString().split('T')[0];
      filtered = filtered.filter(log => log.timestamp.split(' ')[0] === today);
    } else if (dateRange === 'week') {
      const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      filtered = filtered.filter(log => new Date(log.timestamp) >= weekAgo);
    } else if (dateRange === 'month') {
      const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
      filtered = filtered.filter(log => new Date(log.timestamp) >= monthAgo);
    }

    return filtered.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  }, [logs, searchTerm, userFilter, moduleFilter, severityFilter, categoryFilter, dateRange]);

  // Calculate activity statistics
  const activityStats = {
    totalActivities: logs.length,
    todayActivities: logs.filter(log => 
      log.timestamp.split(' ')[0] === new Date().toISOString().split('T')[0]
    ).length,
    securityEvents: logs.filter(log => log.category === 'Security').length,
    failedActions: logs.filter(log => log.result === 'Failed').length
  };

  // Get unique values for filters
  const uniqueUsers = [...new Set(logs.map(log => log.username))];
  const uniqueModules = [...new Set(logs.map(log => log.module))];
  const severityLevels = ['Low', 'Medium', 'High'];
  const categories = ['Transaction', 'Administrative', 'Security', 'Configuration', 'Reporting'];

  // Analytics data for charts
  const activityByHour = Array.from({ length: 24 }, (_, hour) => {
    const hourStr = hour.toString().padStart(2, '0') + ':00';
    const count = logs.filter(log => {
      const logHour = new Date(log.timestamp).getHours();
      return logHour === hour;
    }).length;
    return { hour: hourStr, count };
  });

  const activityByUser = uniqueUsers.slice(0, 5).map(username => ({
    user: username,
    count: logs.filter(log => log.username === username).length
  }));

  const activityByCategory = categories.map(category => ({
    category,
    count: logs.filter(log => log.category === category).length
  }));

  const activityBySeverity = severityLevels.map(severity => ({
    severity,
    count: logs.filter(log => log.severity === severity).length
  }));

  // Table columns
  const columns = [
    {
      key: 'timestamp',
      header: 'Timestamp',
      render: (value) => (
        <div className="text-sm">
          <div>{new Date(value).toLocaleDateString()}</div>
          <div className="text-gray-500">{new Date(value).toLocaleTimeString()}</div>
        </div>
      )
    },
    {
      key: 'username',
      header: 'User',
      render: (value) => {
        const user = userAccountsData.find(u => u.username === value);
        return (
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
              <FaUser className="text-blue-600 text-xs" />
            </div>
            <div>
              <div className="text-sm font-medium">{user?.fullName || value}</div>
              <div className="text-xs text-gray-500">@{value}</div>
            </div>
          </div>
        );
      }
    },
    {
      key: 'action',
      header: 'Action',
      render: (value) => <span className="font-medium text-sm">{value}</span>
    },
    {
      key: 'module',
      header: 'Module',
      render: (value) => (
        <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">
          {value}
        </span>
      )
    },
    {
      key: 'category',
      header: 'Category',
      render: (value) => (
        <span className={`px-2 py-1 rounded-full text-xs ${
          value === 'Security' ? 'bg-red-100 text-red-800' :
          value === 'Transaction' ? 'bg-green-100 text-green-800' :
          value === 'Administrative' ? 'bg-purple-100 text-purple-800' :
          value === 'Configuration' ? 'bg-orange-100 text-orange-800' :
          'bg-gray-100 text-gray-800'
        }`}>
          {value}
        </span>
      )
    },
    {
      key: 'severity',
      header: 'Severity',
      render: (value) => (
        <span className={`px-2 py-1 rounded-full text-xs ${
          value === 'High' ? 'bg-red-100 text-red-800' :
          value === 'Medium' ? 'bg-orange-100 text-orange-800' :
          'bg-green-100 text-green-800'
        }`}>
          {value}
        </span>
      )
    },
    {
      key: 'result',
      header: 'Result',
      render: (value) => (
        <span className={`px-2 py-1 rounded-full text-xs ${
          value === 'Success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
        }`}>
          {value === 'Success' ? <FaCheck className="inline mr-1" /> : <FaBan className="inline mr-1" />}
          {value}
        </span>
      )
    },
    {
      key: 'ipAddress',
      header: 'IP Address',
      render: (value) => <span className="font-mono text-xs">{value}</span>
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (_, row) => (
        <div className="flex gap-2">
          <button
            onClick={() => handleViewLog(row)}
            className="p-1 text-blue-600 hover:bg-blue-50 rounded"
            title="View Details"
          >
            <FaEye />
          </button>
        </div>
      )
    }
  ];

  // Event handlers
  const handleViewLog = (log) => {
    setSelectedLog(log);
    setShowModal(true);
  };

  const handleExportLogs = () => {
    // This would typically trigger a server-side export
    alert('Activity logs export initiated. You will receive an email with the download link.');
  };

  // Chart colors
  const COLORS = ['#3B82F6', '#EF4444', '#F59E0B', '#10B981', '#8B5CF6'];

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Activity Logs</h1>
          <p className="text-gray-600 mt-1">Monitor and audit user activities and system events</p>
        </div>
        <div className="flex gap-3">
          <ExportButtons
            data={filteredLogs}
            filename="activity_logs"
            title="Activity Logs Report"
          />
          <button
            onClick={handleExportLogs}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 flex items-center gap-2"
          >
            <FaDownload /> Export All
          </button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <StatCard
          title="Total Activities"
          value={activityStats.totalActivities}
          icon={FaDatabase}
          color="blue"
        />
        <StatCard
          title="Today's Activities"
          value={activityStats.todayActivities}
          icon={FaClock}
          color="green"
        />
        <StatCard
          title="Security Events"
          value={activityStats.securityEvents}
          icon={FaShieldAlt}
          color="red"
        />
        <StatCard
          title="Failed Actions"
          value={activityStats.failedActions}
          icon={FaExclamationTriangle}
          color="orange"
        />
      </div>

      {/* Activity Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Activity by Hour */}
        <div className="bg-white rounded-lg shadow-sm border p-4">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Activity by Hour</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={activityByHour}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="hour" />
              <YAxis />
              <Tooltip />
              <Line 
                type="monotone" 
                dataKey="count" 
                stroke="#3B82F6" 
                strokeWidth={2}
                name="Activities"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Activity by Category */}
        <div className="bg-white rounded-lg shadow-sm border p-4">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Activity by Category</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={activityByCategory}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ category, percent }) => `${category} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="count"
              >
                {activityByCategory.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Top Active Users */}
        <div className="bg-white rounded-lg shadow-sm border p-4">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Most Active Users</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={activityByUser} layout="horizontal">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="user" type="category" width={100} />
              <Tooltip />
              <Bar dataKey="count" fill="#3B82F6" name="Activities" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Activity by Severity */}
        <div className="bg-white rounded-lg shadow-sm border p-4">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Activity by Severity</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={activityBySeverity}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="severity" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#F59E0B" name="Count" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border p-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
            <input
              type="text"
              placeholder="Search activities..."
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Date Range</label>
            <select
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
            >
              <option value="all">All Time</option>
              <option value="today">Today</option>
              <option value="week">Last 7 Days</option>
              <option value="month">Last 30 Days</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">User</label>
            <select
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              value={userFilter}
              onChange={(e) => setUserFilter(e.target.value)}
            >
              <option value="all">All Users</option>
              {uniqueUsers.map(user => (
                <option key={user} value={user}>{user}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Module</label>
            <select
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              value={moduleFilter}
              onChange={(e) => setModuleFilter(e.target.value)}
            >
              <option value="all">All Modules</option>
              {uniqueModules.map(module => (
                <option key={module} value={module}>{module}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Severity</label>
            <select
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value)}
            >
              <option value="all">All Levels</option>
              {severityLevels.map(level => (
                <option key={level} value={level}>{level}</option>
              ))}
            </select>
          </div>
          <div className="flex items-end">
            <button
              onClick={() => {
                setSearchTerm('');
                setUserFilter('all');
                setModuleFilter('all');
                setSeverityFilter('all');
                setCategoryFilter('all');
                setDateRange('all');
              }}
              className="px-4 py-2 text-gray-600 border rounded-lg hover:bg-gray-50 flex items-center gap-2"
            >
              <FaFilter /> Clear
            </button>
          </div>
        </div>
      </div>

      {/* Activity Logs Table */}
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="p-4 border-b">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold text-gray-800">
              Activity Logs ({filteredLogs.length})
            </h3>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <FaClock />
              <span>Real-time monitoring</span>
            </div>
          </div>
        </div>
        <DataTable
          columns={columns}
          data={filteredLogs}
          searchable={false}
          pageSize={15}
        />
      </div>

      {/* Log Details Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Activity Log Details"
        size="lg"
      >
        {selectedLog && (
          <LogDetailsView log={selectedLog} />
        )}
      </Modal>
    </div>
  );
};

// Log Details View Component
const LogDetailsView = ({ log }) => {
  const user = userAccountsData.find(u => u.username === log.username);

  return (
    <div className="space-y-6">
      {/* Basic Information */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Activity Information</h3>
          <div className="space-y-3">
            <div><span className="font-medium">Log ID:</span> {log.id}</div>
            <div><span className="font-medium">Timestamp:</span> {log.timestamp}</div>
            <div><span className="font-medium">Action:</span> {log.action}</div>
            <div><span className="font-medium">Module:</span> {log.module}</div>
            <div><span className="font-medium">Category:</span> 
              <span className={`ml-2 px-2 py-1 rounded-full text-xs ${
                log.category === 'Security' ? 'bg-red-100 text-red-800' :
                log.category === 'Transaction' ? 'bg-green-100 text-green-800' :
                log.category === 'Administrative' ? 'bg-purple-100 text-purple-800' :
                'bg-gray-100 text-gray-800'
              }`}>
                {log.category}
              </span>
            </div>
            <div><span className="font-medium">Severity:</span> 
              <span className={`ml-2 px-2 py-1 rounded-full text-xs ${
                log.severity === 'High' ? 'bg-red-100 text-red-800' :
                log.severity === 'Medium' ? 'bg-orange-100 text-orange-800' :
                'bg-green-100 text-green-800'
              }`}>
                {log.severity}
              </span>
            </div>
            <div><span className="font-medium">Result:</span> 
              <span className={`ml-2 px-2 py-1 rounded-full text-xs ${
                log.result === 'Success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
              }`}>
                {log.result}
              </span>
            </div>
          </div>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-3">User & System Information</h3>
          <div className="space-y-3">
            <div><span className="font-medium">User:</span> {user?.fullName || log.username}</div>
            <div><span className="font-medium">Username:</span> {log.username}</div>
            <div><span className="font-medium">Session ID:</span> {log.sessionId || 'N/A'}</div>
            <div><span className="font-medium">IP Address:</span> {log.ipAddress}</div>
            <div><span className="font-medium">User Agent:</span> 
              <div className="text-sm text-gray-600 mt-1 break-all">{log.userAgent}</div>
            </div>
            <div><span className="font-medium">Affected Record:</span> {log.affectedRecord || 'N/A'}</div>
          </div>
        </div>
      </div>

      {/* Activity Details */}
      <div>
        <h3 className="text-lg font-semibold text-gray-800 mb-3">Activity Details</h3>
        <div className="bg-gray-50 p-4 rounded-lg">
          <p className="text-gray-700">{log.details}</p>
        </div>
      </div>

      {/* Changes Made */}
      {(log.oldValue || log.newValue) && (
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Changes Made</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {log.oldValue && (
              <div>
                <h4 className="font-medium text-gray-700 mb-2">Before:</h4>
                <div className="bg-red-50 p-3 rounded border-l-4 border-red-400">
                  <code className="text-sm text-red-800">{log.oldValue}</code>
                </div>
              </div>
            )}
            {log.newValue && (
              <div>
                <h4 className="font-medium text-gray-700 mb-2">After:</h4>
                <div className="bg-green-50 p-3 rounded border-l-4 border-green-400">
                  <code className="text-sm text-green-800">{log.newValue}</code>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Security Analysis */}
      <div>
        <h3 className="text-lg font-semibold text-gray-800 mb-3">Security Analysis</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h4 className="font-medium text-gray-700 mb-2">Risk Level:</h4>
            <span className={`px-3 py-2 rounded-lg text-sm ${
              log.severity === 'High' ? 'bg-red-100 text-red-800' :
              log.severity === 'Medium' ? 'bg-orange-100 text-orange-800' :
              'bg-green-100 text-green-800'
            }`}>
              {log.severity} Risk
            </span>
          </div>
          <div>
            <h4 className="font-medium text-gray-700 mb-2">Action Required:</h4>
            <span className={`px-3 py-2 rounded-lg text-sm ${
              log.severity === 'High' ? 'bg-red-100 text-red-800' :
              log.severity === 'Medium' ? 'bg-orange-100 text-orange-800' :
              'bg-green-100 text-green-800'
            }`}>
              {log.severity === 'High' ? 'Immediate Review' :
               log.severity === 'Medium' ? 'Monitor Closely' : 'No Action Required'}
            </span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 pt-4 border-t">
        <button
          onClick={() => alert('Activity flagged for security review')}
          className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700"
        >
          Flag for Review
        </button>
        <button
          onClick={() => alert('Related activities exported')}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Export Related Activities
        </button>
        <button
          onClick={() => alert('Investigation case created')}
          className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
        >
          Create Investigation
        </button>
      </div>
    </div>
  );
};

export default ActivityLogs;
