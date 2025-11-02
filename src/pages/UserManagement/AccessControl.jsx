import React, { useState, useMemo } from 'react';
import { 
  FaDesktop, FaMobile, FaLock, FaUnlock, FaSignOutAlt, 
  FaMapMarkerAlt, FaClock, FaUser, FaShieldAlt, FaExclamationTriangle,
  FaEye, FaBan, FaKey, FaUserShield, FaGlobe, FaWifi
} from 'react-icons/fa';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, AreaChart, Area
} from 'recharts';
import DataTable from "../../components/common/DataTable";
import ExportButtons from "../../components/common/ExportButtons";
import Modal from "../../components/common/Modal";
import StatCard from "../../components/common/StatCard";
import { 
  accessControlData, 
  userAccountsData,
  securityMetrics,
  userManagementStats,
  getSecurityAlerts
} from '../../data/userManagementData';

const AccessControl = () => {
  const [sessions, setSessions] = useState(accessControlData);
  const [selectedSession, setSelectedSession] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [deviceFilter, setDeviceFilter] = useState('all');

  // Security alerts
  const securityAlerts = getSecurityAlerts();

  // Filter sessions based on search and filters
  const filteredSessions = useMemo(() => {
    return sessions.filter(session => {
      const matchesSearch = session.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          session.ipAddress.includes(searchTerm) ||
                          session.location.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesStatus = statusFilter === 'all' || session.status === statusFilter;
      const matchesDevice = deviceFilter === 'all' || 
                           (deviceFilter === 'desktop' && session.device.toLowerCase().includes('desktop')) ||
                           (deviceFilter === 'mobile' && session.device.toLowerCase().includes('mobile'));
      
      return matchesSearch && matchesStatus && matchesDevice;
    });
  }, [sessions, searchTerm, statusFilter, deviceFilter]);

  // Calculate access control statistics
  const accessStats = {
    totalSessions: sessions.length,
    activeSessions: sessions.filter(s => s.status === 'Active').length,
    suspiciousSessions: sessions.filter(s => s.failedAttempts > 0).length,
    longSessions: sessions.filter(s => s.status === 'Active' && 
      parseInt(s.sessionDuration.split('h')[0] || '0') > 4).length
  };

  // Table columns
  const columns = [
    {
      key: 'username',
      header: 'User',
      render: (value, row) => {
        const user = userAccountsData.find(u => u.username === value);
        return (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
              <FaUser className="text-blue-600 text-xs" />
            </div>
            <div>
              <div className="font-medium">{user?.fullName || value}</div>
              <div className="text-sm text-gray-500">@{value}</div>
            </div>
          </div>
        );
      }
    },
    {
      key: 'device',
      header: 'Device',
      render: (value) => (
        <div className="flex items-center gap-2">
          {value.toLowerCase().includes('desktop') ? <FaDesktop /> : <FaMobile />}
          <span className="text-sm">{value}</span>
        </div>
      )
    },
    {
      key: 'ipAddress',
      header: 'IP Address',
      render: (value) => <span className="font-mono text-sm">{value}</span>
    },
    {
      key: 'location',
      header: 'Location',
      render: (value) => (
        <div className="flex items-center gap-1">
          <FaMapMarkerAlt className="text-gray-400 text-xs" />
          <span className="text-sm">{value}</span>
        </div>
      )
    },
    {
      key: 'loginTime',
      header: 'Login Time',
      render: (value) => (
        <div className="text-sm">
          <div>{new Date(value).toLocaleDateString()}</div>
          <div className="text-gray-500">{new Date(value).toLocaleTimeString()}</div>
        </div>
      )
    },
    {
      key: 'sessionDuration',
      header: 'Duration',
      render: (value, row) => (
        <div className="flex items-center gap-1">
          <FaClock className="text-gray-400 text-xs" />
          <span className={`text-sm ${
            row.status === 'Active' && parseInt(value.split('h')[0] || '0') > 6
              ? 'text-orange-600 font-medium' : ''
          }`}>
            {value}
          </span>
        </div>
      )
    },
    {
      key: 'status',
      header: 'Status',
      render: (value, row) => (
        <div className="flex items-center gap-2">
          <span className={`px-2 py-1 rounded-full text-xs ${
            value === 'Active' 
              ? 'bg-green-100 text-green-800' 
              : 'bg-gray-100 text-gray-800'
          }`}>
            {value}
          </span>
          {row.failedAttempts > 0 && (
            <FaExclamationTriangle className="text-orange-500 text-xs" title="Failed login attempts" />
          )}
        </div>
      )
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (_, row) => (
        <div className="flex gap-2">
          <button
            onClick={() => handleViewSession(row)}
            className="p-1 text-blue-600 hover:bg-blue-50 rounded"
            title="View Details"
          >
            <FaEye />
          </button>
          {row.status === 'Active' && (
            <button
              onClick={() => handleTerminateSession(row)}
              className="p-1 text-red-600 hover:bg-red-50 rounded"
              title="Terminate Session"
            >
              <FaSignOutAlt />
            </button>
          )}
          <button
            onClick={() => handleBlockIP(row)}
            className="p-1 text-orange-600 hover:bg-orange-50 rounded"
            title="Block IP Address"
          >
            <FaBan />
          </button>
        </div>
      )
    }
  ];

  // Event handlers
  const handleViewSession = (session) => {
    setSelectedSession(session);
    setShowModal(true);
  };

  const handleTerminateSession = (session) => {
    if (window.confirm(`Are you sure you want to terminate session for ${session.username}?`)) {
      setSessions(prev => prev.map(s => 
        s.id === session.id 
          ? { ...s, status: 'Ended', lastActivity: new Date().toISOString().replace('T', ' ').substr(0, 19) }
          : s
      ));
    }
  };

  const handleBlockIP = (session) => {
    if (window.confirm(`Are you sure you want to block IP address ${session.ipAddress}?`)) {
      alert(`IP address ${session.ipAddress} has been blocked`);
    }
  };

  // Chart colors
  const COLORS = ['#3B82F6', '#EF4444', '#F59E0B', '#10B981'];

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Access Control</h1>
          <p className="text-gray-600 mt-1">Monitor and manage user sessions and access</p>
        </div>
        <div className="flex gap-3">
          <ExportButtons
            data={filteredSessions}
            filename="access_control"
            title="Access Control Report"
          />
          <button
            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 flex items-center gap-2"
            onClick={() => alert('All suspicious sessions have been terminated')}
          >
            <FaBan /> Block Suspicious
          </button>
        </div>
      </div>

      {/* Security Alerts */}
      {securityAlerts.length > 0 && (
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Security Alerts</h3>
          <div className="space-y-2">
            {securityAlerts.map((alert, index) => (
              <div key={index} className={`p-3 rounded-lg border-l-4 ${
                alert.type === 'warning' ? 'bg-orange-50 border-orange-400 text-orange-800' :
                alert.type === 'error' ? 'bg-red-50 border-red-400 text-red-800' :
                'bg-blue-50 border-blue-400 text-blue-800'
              }`}>
                <div className="flex items-center gap-2">
                  <FaExclamationTriangle className="text-sm" />
                  <span>{alert.message}</span>
                  <span className={`px-2 py-1 rounded text-xs ${
                    alert.severity === 'High' ? 'bg-red-100 text-red-600' :
                    alert.severity === 'Medium' ? 'bg-orange-100 text-orange-600' :
                    'bg-blue-100 text-blue-600'
                  }`}>
                    {alert.severity}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <StatCard
          title="Total Sessions"
          value={accessStats.totalSessions}
          icon={FaDesktop}
          color="blue"
        />
        <StatCard
          title="Active Sessions"
          value={accessStats.activeSessions}
          icon={FaWifi}
          color="green"
        />
        <StatCard
          title="Suspicious Sessions"
          value={accessStats.suspiciousSessions}
          icon={FaExclamationTriangle}
          color="orange"
        />
        <StatCard
          title="Long Sessions"
          value={accessStats.longSessions}
          icon={FaClock}
          color="red"
        />
      </div>

      {/* Security Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Login Activity Chart */}
        <div className="bg-white rounded-lg shadow-sm border p-4">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Login Activity (Last 5 Days)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={securityMetrics.loginActivity}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Area 
                type="monotone" 
                dataKey="logins" 
                stackId="1"
                stroke="#3B82F6" 
                fill="#3B82F6" 
                name="Successful Logins"
              />
              <Area 
                type="monotone" 
                dataKey="failed" 
                stackId="2"
                stroke="#EF4444" 
                fill="#EF4444" 
                name="Failed Attempts"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Device Distribution */}
        <div className="bg-white rounded-lg shadow-sm border p-4">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Device Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={[
                  { name: 'Desktop', value: sessions.filter(s => s.device.includes('Desktop')).length },
                  { name: 'Mobile', value: sessions.filter(s => s.device.includes('Mobile')).length }
                ]}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {[0, 1].map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Access Patterns */}
        <div className="bg-white rounded-lg shadow-sm border p-4">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Access Patterns by Hour</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={securityMetrics.accessPatterns}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="hour" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#3B82F6" name="Active Users" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Password Strength */}
        <div className="bg-white rounded-lg shadow-sm border p-4">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Password Strength Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={[
                  { name: 'Strong', value: securityMetrics.passwordStrength.strong },
                  { name: 'Medium', value: securityMetrics.passwordStrength.medium },
                  { name: 'Weak', value: securityMetrics.passwordStrength.weak }
                ]}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {[0, 1, 2].map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border p-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
            <input
              type="text"
              placeholder="Search by user, IP, or location..."
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
            <select
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All Status</option>
              <option value="Active">Active</option>
              <option value="Ended">Ended</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Device</label>
            <select
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              value={deviceFilter}
              onChange={(e) => setDeviceFilter(e.target.value)}
            >
              <option value="all">All Devices</option>
              <option value="desktop">Desktop</option>
              <option value="mobile">Mobile</option>
            </select>
          </div>
          <div className="flex items-end">
            <button
              onClick={() => {
                setSearchTerm('');
                setStatusFilter('all');
                setDeviceFilter('all');
              }}
              className="px-4 py-2 text-gray-600 border rounded-lg hover:bg-gray-50"
            >
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      {/* Sessions Table */}
      <div className="bg-white rounded-lg shadow-sm border">
        <DataTable
          columns={columns}
          data={filteredSessions}
          searchable={false}
        />
      </div>

      {/* Session Details Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Session Details"
        size="lg"
      >
        {selectedSession && (
          <SessionDetailsView 
            session={selectedSession}
            onTerminate={() => {
              handleTerminateSession(selectedSession);
              setShowModal(false);
            }}
            onBlockIP={() => {
              handleBlockIP(selectedSession);
              setShowModal(false);
            }}
          />
        )}
      </Modal>
    </div>
  );
};

// Session Details View Component
const SessionDetailsView = ({ session, onTerminate, onBlockIP }) => {
  const user = userAccountsData.find(u => u.username === session.username);

  return (
    <div className="space-y-6">
      {/* Session Information */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Session Information</h3>
          <div className="space-y-3">
            <div><span className="font-medium">Session ID:</span> {session.sessionId}</div>
            <div><span className="font-medium">User:</span> {user?.fullName || session.username}</div>
            <div><span className="font-medium">Username:</span> {session.username}</div>
            <div><span className="font-medium">Status:</span> 
              <span className={`ml-2 px-2 py-1 rounded-full text-xs ${
                session.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
              }`}>
                {session.status}
              </span>
            </div>
            <div><span className="font-medium">Duration:</span> {session.sessionDuration}</div>
            <div><span className="font-medium">Login Method:</span> {session.loginMethod}</div>
          </div>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Connection Details</h3>
          <div className="space-y-3">
            <div><span className="font-medium">IP Address:</span> {session.ipAddress}</div>
            <div><span className="font-medium">Location:</span> {session.location}</div>
            <div><span className="font-medium">Device:</span> {session.device}</div>
            <div><span className="font-medium">User Agent:</span> 
              <div className="text-sm text-gray-600 mt-1 break-all">{session.userAgent}</div>
            </div>
            <div><span className="font-medium">Failed Attempts:</span> 
              <span className={`ml-2 ${
                session.failedAttempts > 0 ? 'text-red-600 font-medium' : 'text-green-600'
              }`}>
                {session.failedAttempts}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div>
        <h3 className="text-lg font-semibold text-gray-800 mb-3">Session Timeline</h3>
        <div className="space-y-2">
          <div className="flex justify-between items-center p-2 bg-green-50 rounded border-l-4 border-green-400">
            <span>Login</span>
            <span className="text-sm text-gray-600">{session.loginTime}</span>
          </div>
          <div className="flex justify-between items-center p-2 bg-blue-50 rounded border-l-4 border-blue-400">
            <span>Last Activity</span>
            <span className="text-sm text-gray-600">{session.lastActivity}</span>
          </div>
          {session.status === 'Ended' && (
            <div className="flex justify-between items-center p-2 bg-gray-50 rounded border-l-4 border-gray-400">
              <span>Session Ended</span>
              <span className="text-sm text-gray-600">{session.lastActivity}</span>
            </div>
          )}
        </div>
      </div>

      {/* User Activities */}
      <div>
        <h3 className="text-lg font-semibold text-gray-800 mb-3">Session Activities</h3>
        <div className="space-y-2">
          {session.actions?.map((action, index) => (
            <div key={index} className="flex items-center gap-3 p-2 border rounded">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span className="text-sm">{action}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Risk Assessment */}
      <div>
        <h3 className="text-lg font-semibold text-gray-800 mb-3">Risk Assessment</h3>
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span>Failed Login Attempts:</span>
            <span className={`px-2 py-1 rounded text-xs ${
              session.failedAttempts === 0 ? 'bg-green-100 text-green-800' :
              session.failedAttempts < 3 ? 'bg-orange-100 text-orange-800' :
              'bg-red-100 text-red-800'
            }`}>
              {session.failedAttempts === 0 ? 'Low Risk' :
               session.failedAttempts < 3 ? 'Medium Risk' : 'High Risk'}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span>Session Duration:</span>
            <span className={`px-2 py-1 rounded text-xs ${
              parseInt(session.sessionDuration.split('h')[0] || '0') < 4 ? 'bg-green-100 text-green-800' :
              parseInt(session.sessionDuration.split('h')[0] || '0') < 8 ? 'bg-orange-100 text-orange-800' :
              'bg-red-100 text-red-800'
            }`}>
              {parseInt(session.sessionDuration.split('h')[0] || '0') < 4 ? 'Normal' :
               parseInt(session.sessionDuration.split('h')[0] || '0') < 8 ? 'Long' : 'Very Long'}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span>Authentication Method:</span>
            <span className={`px-2 py-1 rounded text-xs ${
              session.loginMethod.includes('MFA') ? 'bg-green-100 text-green-800' : 'bg-orange-100 text-orange-800'
            }`}>
              {session.loginMethod.includes('MFA') ? 'Secure' : 'Basic'}
            </span>
          </div>
        </div>
      </div>

      {/* Actions */}
      {session.status === 'Active' && (
        <div className="flex gap-3 pt-4 border-t">
          <button
            onClick={onTerminate}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center gap-2"
          >
            <FaSignOutAlt /> Terminate Session
          </button>
          <button
            onClick={onBlockIP}
            className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 flex items-center gap-2"
          >
            <FaBan /> Block IP Address
          </button>
          <button
            onClick={() => alert('User has been notified of security review')}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
          >
            <FaShieldAlt /> Security Review
          </button>
        </div>
      )}
    </div>
  );
};

export default AccessControl;
