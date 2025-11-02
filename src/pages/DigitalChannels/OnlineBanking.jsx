import React, { useState } from 'react';
import { 
  FaUser, 
  FaLock, 
  FaMobile, 
  FaDesktop, 
  FaShieldAlt, 
  FaHistory, 
  FaPlus, 
  FaEdit, 
  FaTrash, 
  FaEye,
  FaBan,
  FaCheck,
  FaCog,
  FaExclamationTriangle 
} from 'react-icons/fa';
import DataTable from "../../components/common/DataTable";
import Modal from "../../components/common/Modal";
import ExportButtons from "../../components/common/ExportButtons";
import { 
  onlineBankingData, 
  getChannelUserById,
  getSecurityAlerts
} from '../../data/digitalChannelsData';
import toast from 'react-hot-toast';

const OnlineBanking = () => {
  const [users, setUsers] = useState(onlineBankingData);
  const [selectedUser, setSelectedUser] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');

  // Filter users based on search and status
  const filteredUsers = users.filter(user => {
    const matchesSearch = user.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'All' || user.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const handleViewUser = (userId) => {
    const user = getChannelUserById(userId);
    setSelectedUser(user);
    setModalType('view');
    setIsModalOpen(true);
  };

  const handleEditUser = (userId) => {
    const user = getChannelUserById(userId);
    setSelectedUser(user);
    setModalType('edit');
    setIsModalOpen(true);
  };

  const handleSuspendUser = (userId) => {
    setUsers(users.map(user => 
      user.id === userId 
        ? { ...user, status: user.status === 'Active' ? 'Suspended' : 'Active' }
        : user
    ));
    const action = users.find(u => u.id === userId).status === 'Active' ? 'suspended' : 'activated';
    toast.success(`User ${action} successfully`);
  };

  const handleResetPassword = (userId) => {
    toast.success('Password reset link sent to user email');
  };

  const handleUpdateSecuritySettings = (userId, settings) => {
    setUsers(users.map(user => 
      user.id === userId 
        ? { ...user, securitySettings: { ...user.securitySettings, ...settings } }
        : user
    ));
    toast.success('Security settings updated successfully');
  };

  const securityAlerts = getSecurityAlerts().filter(alert => alert.channel === 'Online Banking');

  const columns = [
    {
      key: 'customerName',
      label: 'Customer Name',
      render: (value, row) => (
        <div>
          <div className="font-medium text-gray-900">{value}</div>
          <div className="text-sm text-gray-500">{row.username}</div>
        </div>
      )
    },
    {
      key: 'email',
      label: 'Email'
    },
    {
      key: 'accountNumber',
      label: 'Account Number'
    },
    {
      key: 'lastLogin',
      label: 'Last Login',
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
      key: 'transactionLimit',
      label: 'Daily Limit',
      render: (value) => (
        <div>
          <div className="text-sm font-medium">रू {value.daily.toLocaleString()}</div>
          <div className="text-xs text-gray-500">
            Used: रू {value.used.toLocaleString()}
          </div>
        </div>
      )
    },
    {
      key: 'securitySettings',
      label: 'Security',
      render: (value) => (
        <div className="flex space-x-1">
          {value.mfaEnabled && (
            <FaShieldAlt className="text-green-500" title="MFA Enabled" />
          )}
          {value.loginNotifications && (
            <FaMobile className="text-blue-500" title="Login Notifications" />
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
            onClick={() => handleSuspendUser(row.id)}
            className={`${
              row.status === 'Active' 
                ? 'text-red-600 hover:text-red-800' 
                : 'text-green-600 hover:text-green-800'
            }`}
            title={row.status === 'Active' ? 'Suspend User' : 'Activate User'}
          >
            {row.status === 'Active' ? <FaBan /> : <FaCheck />}
          </button>
          <button
            onClick={() => handleResetPassword(row.id)}
            className="text-orange-600 hover:text-orange-800"
            title="Reset Password"
          >
            <FaLock />
          </button>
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
              <p className="text-sm text-gray-500">Username: {selectedUser?.username}</p>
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
            {/* Basic Information */}
            <div className="space-y-4">
              <h4 className="font-medium text-gray-900 flex items-center">
                <FaUser className="mr-2" />
                Basic Information
              </h4>
              <div className="bg-gray-50 p-4 rounded-lg space-y-3">
                <div>
                  <label className="text-sm font-medium text-gray-500">Email</label>
                  <p className="text-sm text-gray-900">{selectedUser?.email}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Phone</label>
                  <p className="text-sm text-gray-900">{selectedUser?.phone}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Account Number</label>
                  <p className="text-sm text-gray-900">{selectedUser?.accountNumber}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Registration Date</label>
                  <p className="text-sm text-gray-900">
                    {new Date(selectedUser?.registrationDate).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>

            {/* Security Settings */}
            <div className="space-y-4">
              <h4 className="font-medium text-gray-900 flex items-center">
                <FaShieldAlt className="mr-2" />
                Security Settings
              </h4>
              <div className="bg-gray-50 p-4 rounded-lg space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-700">Multi-Factor Authentication</span>
                  <span className={`px-2 py-1 rounded text-xs ${
                    selectedUser?.securitySettings?.mfaEnabled 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {selectedUser?.securitySettings?.mfaEnabled ? 'Enabled' : 'Disabled'}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-700">Login Notifications</span>
                  <span className={`px-2 py-1 rounded text-xs ${
                    selectedUser?.securitySettings?.loginNotifications 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {selectedUser?.securitySettings?.loginNotifications ? 'Enabled' : 'Disabled'}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-700">Transaction Alerts</span>
                  <span className={`px-2 py-1 rounded text-xs ${
                    selectedUser?.securitySettings?.transactionAlerts 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {selectedUser?.securitySettings?.transactionAlerts ? 'Enabled' : 'Disabled'}
                  </span>
                </div>
                <div>
                  <span className="text-sm text-gray-700">Session Timeout</span>
                  <p className="text-sm text-gray-900">{selectedUser?.securitySettings?.sessionTimeout} minutes</p>
                </div>
              </div>
            </div>

            {/* Transaction Limits */}
            <div className="space-y-4">
              <h4 className="font-medium text-gray-900">Transaction Limits</h4>
              <div className="bg-gray-50 p-4 rounded-lg space-y-3">
                <div>
                  <label className="text-sm font-medium text-gray-500">Daily Limit</label>
                  <p className="text-sm text-gray-900">रू {selectedUser?.transactionLimit?.daily.toLocaleString()}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Monthly Limit</label>
                  <p className="text-sm text-gray-900">रू {selectedUser?.transactionLimit?.monthly.toLocaleString()}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Used Today</label>
                  <p className="text-sm text-gray-900">रू {selectedUser?.transactionLimit?.used.toLocaleString()}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Remaining</label>
                  <p className="text-sm text-green-600">
                    रू {(selectedUser?.transactionLimit?.daily - selectedUser?.transactionLimit?.used).toLocaleString()}
                  </p>
                </div>
              </div>
            </div>

            {/* Services & Devices */}
            <div className="space-y-4">
              <h4 className="font-medium text-gray-900">Services & Devices</h4>
              <div className="bg-gray-50 p-4 rounded-lg space-y-3">
                <div>
                  <label className="text-sm font-medium text-gray-500">Enabled Services</label>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {selectedUser?.services?.map((service, index) => (
                      <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
                        {service}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Registered Devices</label>
                  <div className="space-y-1 mt-1">
                    {selectedUser?.deviceRegistered?.map((device, index) => (
                      <div key={index} className="flex items-center text-sm text-gray-900">
                        {device.includes('Mobile') ? <FaMobile className="mr-2" /> : <FaDesktop className="mr-2" />}
                        {device}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Transactions */}
          <div className="mt-6">
            <h4 className="font-medium text-gray-900 flex items-center mb-4">
              <FaHistory className="mr-2" />
              Recent Transactions
            </h4>
            <div className="bg-gray-50 rounded-lg overflow-hidden">
              <table className="min-w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedUser?.lastTransactions?.map((transaction, index) => (
                    <tr key={index} className="border-t border-gray-200">
                      <td className="px-4 py-2 text-sm text-gray-900">
                        {new Date(transaction.date).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-2 text-sm text-gray-900">{transaction.type}</td>
                      <td className="px-4 py-2 text-sm text-gray-900">
                        {transaction.amount > 0 ? `रू ${transaction.amount.toLocaleString()}` : '-'}
                      </td>
                      <td className="px-4 py-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          transaction.status === 'Success' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {transaction.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Online Banking Management</h1>
        <p className="mt-2 text-gray-600">
          Manage online banking users, security settings, and access controls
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
            <FaUser className="h-8 w-8 text-blue-500" />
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
            <FaShieldAlt className="h-8 w-8 text-purple-500" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">MFA Enabled</p>
              <p className="text-2xl font-semibold text-gray-900">
                {users.filter(u => u.securitySettings?.mfaEnabled).length}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <FaBan className="h-8 w-8 text-red-500" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Suspended</p>
              <p className="text-2xl font-semibold text-gray-900">
                {users.filter(u => u.status === 'Suspended').length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="mb-6 flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <input
            type="text"
            placeholder="Search users by name, username, or email..."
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
            <option value="Suspended">Suspended</option>
          </select>
          <ExportButtons
            data={filteredUsers}
            filename="online_banking_users"
            title="Online Banking Users Report"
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
            <FaCog className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            <p className="text-gray-600">User editing form would be implemented here</p>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default OnlineBanking;
