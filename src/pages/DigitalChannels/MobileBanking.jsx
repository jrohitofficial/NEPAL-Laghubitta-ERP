import React, { useState } from 'react';
import { 
  FaMobile, 
  FaAndroid, 
  FaApple, 
  FaTabletAlt, 
  FaBell, 
  FaFingerprint, 
  FaMapMarkerAlt,
  FaShieldAlt,
  FaExclamationTriangle,
  FaSync,
  FaDownload,
  FaUsers,
  FaChartBar,
  FaEye,
  FaEdit,
  FaBan,
  FaCheck
} from 'react-icons/fa';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar } from 'recharts';
import DataTable from "../../components/common/DataTable";
import Modal from "../../components/common/Modal";
import ExportButtons from "../../components/common/ExportButtons";
import { 
  mobileBankingData, 
  channelReportsData,
  getChannelUserById,
  getSecurityAlerts
} from '../../data/digitalChannelsData';
import toast from 'react-hot-toast';

const MobileBanking = () => {
  const [users, setUsers] = useState(mobileBankingData);
  const [selectedUser, setSelectedUser] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterOS, setFilterOS] = useState('All');

  // Filter users based on search and status
  const filteredUsers = users.filter(user => {
    const matchesSearch = user.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.phoneNumber.includes(searchTerm);
    const matchesStatus = filterStatus === 'All' || user.status === filterStatus;
    const matchesOS = filterOS === 'All' || 
                     (filterOS === 'Android' && user.osVersion.includes('Android')) ||
                     (filterOS === 'iOS' && user.osVersion.includes('iOS'));
    return matchesSearch && matchesStatus && matchesOS;
  });

  const handleViewUser = (userId) => {
    const user = users.find(u => u.id === userId);
    setSelectedUser(user);
    setModalType('view');
    setIsModalOpen(true);
  };

  const handleEditUser = (userId) => {
    const user = users.find(u => u.id === userId);
    setSelectedUser(user);
    setModalType('edit');
    setIsModalOpen(true);
  };

  const handleToggleStatus = (userId) => {
    setUsers(users.map(user => 
      user.id === userId 
        ? { ...user, status: user.status === 'Active' ? 'Inactive' : 'Active' }
        : user
    ));
    const action = users.find(u => u.id === userId).status === 'Active' ? 'deactivated' : 'activated';
    toast.success(`User ${action} successfully`);
  };

  const handleForceUpdate = (userId) => {
    toast.success('App update notification sent to user');
  };

  // Chart data
  const deviceDistribution = channelReportsData.deviceAnalytics.map(device => ({
    name: device.device,
    value: device.users,
    percentage: device.percentage
  }));

  const transactionTrends = channelReportsData.transactionTrends.map(trend => ({
    month: trend.month,
    transactions: trend.mobile
  }));

  const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

  const columns = [
    {
      key: 'customerName',
      label: 'Customer Name',
      render: (value, row) => (
        <div>
          <div className="font-medium text-gray-900">{value}</div>
          <div className="text-sm text-gray-500">{row.phoneNumber}</div>
        </div>
      )
    },
    {
      key: 'deviceModel',
      label: 'Device',
      render: (value, row) => (
        <div>
          <div className="flex items-center">
            {row.osVersion.includes('Android') ? (
              <FaAndroid className="text-green-500 mr-2" />
            ) : (
              <FaApple className="text-gray-700 mr-2" />
            )}
            <div>
              <div className="text-sm font-medium">{value}</div>
              <div className="text-xs text-gray-500">{row.osVersion}</div>
            </div>
          </div>
        </div>
      )
    },
    {
      key: 'appVersion',
      label: 'App Version',
      render: (value) => (
        <span className={`px-2 py-1 rounded text-xs font-medium ${
          parseFloat(value) >= 2.1 
            ? 'bg-green-100 text-green-800' 
            : 'bg-yellow-100 text-yellow-800'
        }`}>
          v{value}
        </span>
      )
    },
    {
      key: 'lastActive',
      label: 'Last Active',
      render: (value) => (
        <span className="text-sm">
          {new Date(value).toLocaleString('en-GB')}
        </span>
      )
    },
    {
      key: 'status',
      label: 'Status',
      render: (value) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          value === 'Active' 
            ? 'bg-green-100 text-green-800' 
            : 'bg-red-100 text-red-800'
        }`}>
          {value}
        </span>
      )
    },
    {
      key: 'monthlyTransactions',
      label: 'Monthly Txns',
      render: (value, row) => (
        <div>
          <div className="text-sm font-medium">{value}</div>
          <div className="text-xs text-gray-500">
            रू {row.totalTransactionAmount.toLocaleString()}
          </div>
        </div>
      )
    },
    {
      key: 'features',
      label: 'Features',
      render: (value, row) => (
        <div className="flex space-x-1">
          {row.biometricEnabled && (
            <FaFingerprint className="text-blue-500" title="Biometric Enabled" />
          )}
          {row.pushNotifications && (
            <FaBell className="text-green-500" title="Push Notifications" />
          )}
          {row.locationServices && (
            <FaMapMarkerAlt className="text-purple-500" title="Location Services" />
          )}
        </div>
      )
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (_, row) => (
        <div className="flex space-x-2">
          <button
            onClick={() => handleViewUser(row.id)}
            className="text-blue-600 hover:text-blue-800"
            title="View Details"
          >
            <FaEye />
          </button>
          <button
            onClick={() => handleEditUser(row.id)}
            className="text-green-600 hover:text-green-800"
            title="Edit User"
          >
            <FaEdit />
          </button>
          <button
            onClick={() => handleToggleStatus(row.id)}
            className={`${
              row.status === 'Active' 
                ? 'text-red-600 hover:text-red-800' 
                : 'text-green-600 hover:text-green-800'
            }`}
            title={row.status === 'Active' ? 'Deactivate User' : 'Activate User'}
          >
            {row.status === 'Active' ? <FaBan /> : <FaCheck />}
          </button>
          {parseFloat(row.appVersion) < 2.1 && (
            <button
              onClick={() => handleForceUpdate(row.id)}
              className="text-orange-600 hover:text-orange-800"
              title="Force App Update"
            >
              <FaSync />
            </button>
          )}
        </div>
      )
    }
  ];

  const UserDetailsModal = () => (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-medium text-gray-900">
                {selectedUser?.customerName}
              </h3>
              <p className="text-sm text-gray-500">Phone: {selectedUser?.phoneNumber}</p>
            </div>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
              selectedUser?.status === 'Active' 
                ? 'bg-green-100 text-green-800' 
                : 'bg-red-100 text-red-800'
            }`}>
              {selectedUser?.status}
            </span>
          </div>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Device Information */}
            <div className="space-y-4">
              <h4 className="font-medium text-gray-900 flex items-center">
                <FaMobile className="mr-2" />
                Device Information
              </h4>
              <div className="bg-gray-50 p-4 rounded-lg space-y-3">
                <div>
                  <label className="text-sm font-medium text-gray-500">Device Model</label>
                  <p className="text-sm text-gray-900">{selectedUser?.deviceModel}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Operating System</label>
                  <p className="text-sm text-gray-900">{selectedUser?.osVersion}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">App Version</label>
                  <p className="text-sm text-gray-900">v{selectedUser?.appVersion}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Last Update</label>
                  <p className="text-sm text-gray-900">
                    {new Date(selectedUser?.lastUpdate).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>

            {/* Security & Features */}
            <div className="space-y-4">
              <h4 className="font-medium text-gray-900 flex items-center">
                <FaShieldAlt className="mr-2" />
                Security & Features
              </h4>
              <div className="bg-gray-50 p-4 rounded-lg space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-700">Push Notifications</span>
                  <span className={`px-2 py-1 rounded text-xs ${
                    selectedUser?.pushNotifications 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {selectedUser?.pushNotifications ? 'Enabled' : 'Disabled'}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-700">Biometric Authentication</span>
                  <span className={`px-2 py-1 rounded text-xs ${
                    selectedUser?.biometricEnabled 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {selectedUser?.biometricEnabled ? 'Enabled' : 'Disabled'}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-700">Location Services</span>
                  <span className={`px-2 py-1 rounded text-xs ${
                    selectedUser?.locationServices 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {selectedUser?.locationServices ? 'Enabled' : 'Disabled'}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-700">Transaction PIN</span>
                  <span className={`px-2 py-1 rounded text-xs ${
                    selectedUser?.transactionPin 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {selectedUser?.transactionPin ? 'Set' : 'Not Set'}
                  </span>
                </div>
              </div>
            </div>

            {/* Usage Statistics */}
            <div className="space-y-4">
              <h4 className="font-medium text-gray-900">Usage Statistics</h4>
              <div className="bg-gray-50 p-4 rounded-lg space-y-3">
                <div>
                  <label className="text-sm font-medium text-gray-500">Registration Date</label>
                  <p className="text-sm text-gray-900">
                    {new Date(selectedUser?.registrationDate).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Last Active</label>
                  <p className="text-sm text-gray-900">
                    {new Date(selectedUser?.lastActive).toLocaleString()}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Monthly Transactions</label>
                  <p className="text-sm text-gray-900">{selectedUser?.monthlyTransactions}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Transaction Amount</label>
                  <p className="text-sm text-gray-900">रू {selectedUser?.totalTransactionAmount.toLocaleString()}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Security Incidents</label>
                  <p className={`text-sm font-medium ${
                    selectedUser?.securityIncidents === 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {selectedUser?.securityIncidents}
                  </p>
                </div>
              </div>
            </div>

            {/* Available Features */}
            <div className="space-y-4">
              <h4 className="font-medium text-gray-900">Available Features</h4>
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="grid grid-cols-2 gap-2">
                  {selectedUser?.features?.map((feature, index) => (
                    <div key={index} className="flex items-center text-sm text-gray-700">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const securityAlerts = getSecurityAlerts().filter(alert => alert.channel === 'Mobile Banking');

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Mobile Banking Management</h1>
        <p className="mt-2 text-gray-600">
          Monitor mobile app users, device information, and app performance
        </p>
      </div>

      {/* Security Alerts */}
      {securityAlerts.length > 0 && (
        <div className="mb-6">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-center mb-3">
              <FaExclamationTriangle className="text-yellow-500 mr-2" />
              <h3 className="text-sm font-medium text-yellow-800">Security Alerts</h3>
            </div>
            <div className="space-y-2">
              {securityAlerts.map((alert, index) => (
                <div key={index} className="text-sm text-yellow-700">
                  • {alert.message}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <FaUsers className="h-8 w-8 text-blue-500" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Total Users</p>
              <p className="text-2xl font-semibold text-gray-900">{users.length}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <FaCheck className="h-8 w-8 text-green-500" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Active Users</p>
              <p className="text-2xl font-semibold text-gray-900">
                {users.filter(u => u.status === 'Active').length}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <FaDownload className="h-8 w-8 text-purple-500" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">App Downloads</p>
              <p className="text-2xl font-semibold text-gray-900">2,845</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <FaChartBar className="h-8 w-8 text-orange-500" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Avg Transactions</p>
              <p className="text-2xl font-semibold text-gray-900">27.5</p>
            </div>
          </div>
        </div>
      </div>

      {/* Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Device Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={deviceDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percentage }) => `${name}: ${percentage}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {deviceDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Mobile Transaction Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={transactionTrends}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Area 
                type="monotone" 
                dataKey="transactions" 
                stroke="#3B82F6" 
                fill="#3B82F6" 
                fillOpacity={0.3}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="mb-6 flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <input
            type="text"
            placeholder="Search users by name or phone number..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div className="flex gap-2">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
          <select
            value={filterOS}
            onChange={(e) => setFilterOS(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="All">All OS</option>
            <option value="Android">Android</option>
            <option value="iOS">iOS</option>
          </select>
          <ExportButtons
            data={filteredUsers}
            filename="mobile_banking_users"
            title="Mobile Banking Users Report"
            columns={columns}
          />
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <DataTable
          columns={columns}
          data={filteredUsers}
          searchable={false}
          itemsPerPage={10}
        />
      </div>

      {/* User Details Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={modalType === 'view' ? 'User Details' : 'Edit User'}
        size="large"
      >
        {modalType === 'view' && selectedUser && <UserDetailsModal />}
        {modalType === 'edit' && selectedUser && (
          <div className="text-center py-8">
            <FaMobile className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            <p className="text-gray-600">User editing form would be implemented here</p>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default MobileBanking;
