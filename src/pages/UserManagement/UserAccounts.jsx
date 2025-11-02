import React, { useState, useMemo } from 'react';
import { 
  FaUser, FaEdit, FaTrash, FaLock, FaUnlock, FaUserPlus, 
  FaSearch, FaFilter, FaEye, FaShieldAlt, FaUserTie,
  FaCheckCircle, FaTimesCircle, FaExclamationTriangle,
  FaMobile, FaDesktop, FaClock, FaMapMarkerAlt
} from 'react-icons/fa';
import DataTable from "../../components/common/DataTable";
import ExportButtons from "../../components/common/ExportButtons";
import Modal from "../../components/common/Modal";
import StatCard from "../../components/common/StatCard";
import { 
  userAccountsData, 
  userManagementStats, 
  roleDefinitions,
  getActiveSessionsForUser,
  getUserActivityLogs,
  getSecurityAlerts
} from '../../data/userManagementData';

const UserAccounts = () => {
  const [users, setUsers] = useState(userAccountsData);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('view'); // view, edit, create
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showPasswordReset, setShowPasswordReset] = useState(false);

  // Security alerts
  const securityAlerts = getSecurityAlerts();

  // Filter users based on search and filters
  const filteredUsers = useMemo(() => {
    return users.filter(user => {
      const matchesSearch = user.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          user.employeeId.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesRole = roleFilter === 'all' || user.role === roleFilter;
      const matchesStatus = statusFilter === 'all' || user.status === statusFilter;
      
      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [users, searchTerm, roleFilter, statusFilter]);

  // Table columns
  const columns = [
    {
      key: 'employeeId',
      header: 'Employee ID',
      render: (value) => <span className="font-mono text-blue-600">{value}</span>
    },
    {
      key: 'fullName',
      header: 'Full Name',
      render: (value, row) => (
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
            <FaUser className="text-blue-600 text-xs" />
          </div>
          <div>
            <div className="font-medium">{value}</div>
            <div className="text-sm text-gray-500">@{row.username}</div>
          </div>
        </div>
      )
    },
    {
      key: 'role',
      header: 'Role',
      render: (value) => (
        <span className="px-2 py-1 bg-purple-100 text-purple-800 rounded-full text-xs">
          {value}
        </span>
      )
    },
    {
      key: 'department',
      header: 'Department'
    },
    {
      key: 'branch',
      header: 'Branch'
    },
    {
      key: 'status',
      header: 'Status',
      render: (value) => (
        <span className={`px-2 py-1 rounded-full text-xs ${
          value === 'Active' 
            ? 'bg-green-100 text-green-800' 
            : 'bg-red-100 text-red-800'
        }`}>
          {value}
        </span>
      )
    },
    {
      key: 'lastLogin',
      header: 'Last Login',
      render: (value) => (
        <div className="text-sm">
          <div>{new Date(value).toLocaleDateString()}</div>
          <div className="text-gray-500">{new Date(value).toLocaleTimeString()}</div>
        </div>
      )
    },
    {
      key: 'mfaEnabled',
      header: 'MFA',
      render: (value) => value ? (
        <FaCheckCircle className="text-green-500" />
      ) : (
        <FaTimesCircle className="text-red-500" />
      )
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (_, row) => (
        <div className="flex gap-2">
          <button
            onClick={() => handleViewUser(row)}
            className="p-1 text-blue-600 hover:bg-blue-50 rounded"
            title="View Details"
          >
            <FaEye />
          </button>
          <button
            onClick={() => handleEditUser(row)}
            className="p-1 text-green-600 hover:bg-green-50 rounded"
            title="Edit User"
          >
            <FaEdit />
          </button>
          <button
            onClick={() => handleToggleLock(row)}
            className={`p-1 hover:bg-gray-50 rounded ${
              row.accountLocked ? 'text-orange-600' : 'text-gray-600'
            }`}
            title={row.accountLocked ? 'Unlock Account' : 'Lock Account'}
          >
            {row.accountLocked ? <FaUnlock /> : <FaLock />}
          </button>
          <button
            onClick={() => handleDeleteUser(row)}
            className="p-1 text-red-600 hover:bg-red-50 rounded"
            title="Delete User"
          >
            <FaTrash />
          </button>
        </div>
      )
    }
  ];

  // Event handlers
  const handleViewUser = (user) => {
    setSelectedUser(user);
    setModalType('view');
    setShowModal(true);
  };

  const handleEditUser = (user) => {
    setSelectedUser(user);
    setModalType('edit');
    setShowModal(true);
  };

  const handleCreateUser = () => {
    setSelectedUser(null);
    setModalType('create');
    setShowModal(true);
  };

  const handleToggleLock = (user) => {
    setUsers(prev => prev.map(u => 
      u.id === user.id 
        ? { ...u, accountLocked: !u.accountLocked }
        : u
    ));
  };

  const handleDeleteUser = (user) => {
    if (window.confirm(`Are you sure you want to delete user ${user.fullName}?`)) {
      setUsers(prev => prev.filter(u => u.id !== user.id));
    }
  };

  const handlePasswordReset = (user) => {
    setSelectedUser(user);
    setShowPasswordReset(true);
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">User Accounts</h1>
          <p className="text-gray-600 mt-1">Manage user accounts and access control</p>
        </div>
        <div className="flex gap-3">
          <ExportButtons
            data={filteredUsers}
            filename="user_accounts"
            title="User Accounts Report"
          />
          <button
            onClick={handleCreateUser}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2"
          >
            <FaUserPlus /> Add User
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
          title="Total Users"
          value={userManagementStats.totalUsers}
          icon={FaUser}
          color="blue"
        />
        <StatCard
          title="Active Users"
          value={userManagementStats.activeUsers}
          icon={FaCheckCircle}
          color="green"
        />
        <StatCard
          title="MFA Enabled"
          value={userManagementStats.mfaEnabledUsers}
          icon={FaShieldAlt}
          color="purple"
        />
        <StatCard
          title="Active Sessions"
          value={userManagementStats.activeSessions}
          icon={FaDesktop}
          color="orange"
        />
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border p-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
            <div className="relative">
              <FaSearch className="absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                placeholder="Search users..."
                className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
            <select
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
            >
              <option value="all">All Roles</option>
              {[...new Set(users.map(u => u.role))].map(role => (
                <option key={role} value={role}>{role}</option>
              ))}
            </select>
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
              <option value="Inactive">Inactive</option>
            </select>
          </div>
          <div className="flex items-end">
            <button
              onClick={() => {
                setSearchTerm('');
                setRoleFilter('all');
                setStatusFilter('all');
              }}
              className="px-4 py-2 text-gray-600 border rounded-lg hover:bg-gray-50 flex items-center gap-2"
            >
              <FaFilter /> Clear Filters
            </button>
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white rounded-lg shadow-sm border">
        <DataTable
          columns={columns}
          data={filteredUsers}
          searchable={false}
        />
      </div>

      {/* User Details Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={
          modalType === 'create' ? 'Create New User' :
          modalType === 'edit' ? 'Edit User' : 'User Details'
        }
        size="lg"
      >
        {selectedUser && modalType === 'view' && (
          <UserDetailsView 
            user={selectedUser} 
            onPasswordReset={() => handlePasswordReset(selectedUser)}
          />
        )}
        {modalType === 'edit' && (
          <UserEditForm 
            user={selectedUser}
            onSave={(updatedUser) => {
              setUsers(prev => prev.map(u => u.id === updatedUser.id ? updatedUser : u));
              setShowModal(false);
            }}
            onCancel={() => setShowModal(false)}
          />
        )}
        {modalType === 'create' && (
          <UserCreateForm
            onSave={(newUser) => {
              setUsers(prev => [...prev, { ...newUser, id: `USER${Date.now()}` }]);
              setShowModal(false);
            }}
            onCancel={() => setShowModal(false)}
          />
        )}
      </Modal>

      {/* Password Reset Modal */}
      <Modal
        isOpen={showPasswordReset}
        onClose={() => setShowPasswordReset(false)}
        title="Reset Password"
        size="sm"
      >
        <PasswordResetForm
          user={selectedUser}
          onReset={() => {
            setShowPasswordReset(false);
            alert('Password reset email sent successfully');
          }}
          onCancel={() => setShowPasswordReset(false)}
        />
      </Modal>
    </div>
  );
};

// User Details View Component
const UserDetailsView = ({ user, onPasswordReset }) => {
  const activeSessions = getActiveSessionsForUser(user.id);
  const recentActivity = getUserActivityLogs(user.id, 5);

  return (
    <div className="space-y-6">
      {/* Basic Information */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Basic Information</h3>
          <div className="space-y-3">
            <div><span className="font-medium">Full Name:</span> {user.fullName}</div>
            <div><span className="font-medium">Username:</span> {user.username}</div>
            <div><span className="font-medium">Employee ID:</span> {user.employeeId}</div>
            <div><span className="font-medium">Email:</span> {user.email}</div>
            <div><span className="font-medium">Phone:</span> {user.phone}</div>
            <div><span className="font-medium">Role:</span> {user.role}</div>
            <div><span className="font-medium">Department:</span> {user.department}</div>
            <div><span className="font-medium">Branch:</span> {user.branch}</div>
          </div>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Security Information</h3>
          <div className="space-y-3">
            <div>
              <span className="font-medium">Status:</span>
              <span className={`ml-2 px-2 py-1 rounded-full text-xs ${
                user.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
              }`}>
                {user.status}
              </span>
            </div>
            <div>
              <span className="font-medium">MFA Enabled:</span>
              {user.mfaEnabled ? (
                <FaCheckCircle className="inline ml-2 text-green-500" />
              ) : (
                <FaTimesCircle className="inline ml-2 text-red-500" />
              )}
            </div>
            <div><span className="font-medium">Login Count:</span> {user.loginCount}</div>
            <div><span className="font-medium">Last Login:</span> {user.lastLogin}</div>
            <div><span className="font-medium">Password Changed:</span> {user.passwordLastChanged}</div>
            <div>
              <span className="font-medium">Account Locked:</span>
              {user.accountLocked ? (
                <span className="ml-2 text-red-600">Yes</span>
              ) : (
                <span className="ml-2 text-green-600">No</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Active Sessions */}
      <div>
        <h3 className="text-lg font-semibold text-gray-800 mb-3">Active Sessions ({activeSessions.length})</h3>
        {activeSessions.length > 0 ? (
          <div className="space-y-2">
            {activeSessions.map(session => (
              <div key={session.id} className="p-3 border rounded-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {session.device.includes('Desktop') ? <FaDesktop /> : <FaMobile />}
                    <span>{session.device}</span>
                  </div>
                  <span className="text-sm text-gray-500">{session.sessionDuration}</span>
                </div>
                <div className="text-sm text-gray-600 mt-1">
                  <div className="flex items-center gap-1">
                    <FaMapMarkerAlt />
                    <span>{session.location}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <FaClock />
                    <span>Login: {session.loginTime}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No active sessions</p>
        )}
      </div>

      {/* Recent Activity */}
      <div>
        <h3 className="text-lg font-semibold text-gray-800 mb-3">Recent Activity</h3>
        {recentActivity.length > 0 ? (
          <div className="space-y-2">
            {recentActivity.map(activity => (
              <div key={activity.id} className="p-3 border rounded-lg">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="font-medium">{activity.action}</div>
                    <div className="text-sm text-gray-600">{activity.details}</div>
                  </div>
                  <div className="text-sm text-gray-500">{activity.timestamp}</div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No recent activity</p>
        )}
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-4 border-t">
        <button
          onClick={onPasswordReset}
          className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700"
        >
          Reset Password
        </button>
        <button
          onClick={() => alert('User profile updated successfully')}
          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
        >
          Update Profile
        </button>
      </div>
    </div>
  );
};

// User Edit Form Component
const UserEditForm = ({ user, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    fullName: user.fullName,
    email: user.email,
    phone: user.phone,
    role: user.role,
    department: user.department,
    branch: user.branch,
    status: user.status
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ ...user, ...formData });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
          <input
            type="text"
            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            value={formData.fullName}
            onChange={(e) => setFormData({...formData, fullName: e.target.value})}
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input
            type="email"
            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
          <input
            type="tel"
            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            value={formData.phone}
            onChange={(e) => setFormData({...formData, phone: e.target.value})}
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
          <select
            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            value={formData.role}
            onChange={(e) => setFormData({...formData, role: e.target.value})}
          >
            {roleDefinitions.map(role => (
              <option key={role.roleName} value={role.roleName}>{role.roleName}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
          <input
            type="text"
            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            value={formData.department}
            onChange={(e) => setFormData({...formData, department: e.target.value})}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Branch</label>
          <input
            type="text"
            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            value={formData.branch}
            onChange={(e) => setFormData({...formData, branch: e.target.value})}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
          <select
            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            value={formData.status}
            onChange={(e) => setFormData({...formData, status: e.target.value})}
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
      </div>
      <div className="flex justify-end gap-3 pt-4 border-t">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 text-gray-600 border rounded-lg hover:bg-gray-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Save Changes
        </button>
      </div>
    </form>
  );
};

// User Create Form Component
const UserCreateForm = ({ onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    username: '',
    fullName: '',
    email: '',
    phone: '',
    role: 'Field Officer',
    department: 'Operations',
    branch: 'Kathmandu Main'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const newUser = {
      ...formData,
      employeeId: `EMP${Date.now()}`,
      status: 'Active',
      createdDate: new Date().toISOString().split('T')[0],
      lastLogin: null,
      loginCount: 0,
      passwordLastChanged: new Date().toISOString().split('T')[0],
      mfaEnabled: false,
      accountLocked: false,
      permissions: [],
      supervisor: null
    };
    onSave(newUser);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
          <input
            type="text"
            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            value={formData.username}
            onChange={(e) => setFormData({...formData, username: e.target.value})}
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
          <input
            type="text"
            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            value={formData.fullName}
            onChange={(e) => setFormData({...formData, fullName: e.target.value})}
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input
            type="email"
            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
          <input
            type="tel"
            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            value={formData.phone}
            onChange={(e) => setFormData({...formData, phone: e.target.value})}
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
          <select
            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            value={formData.role}
            onChange={(e) => setFormData({...formData, role: e.target.value})}
          >
            {roleDefinitions.map(role => (
              <option key={role.roleName} value={role.roleName}>{role.roleName}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
          <input
            type="text"
            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            value={formData.department}
            onChange={(e) => setFormData({...formData, department: e.target.value})}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Branch</label>
          <input
            type="text"
            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            value={formData.branch}
            onChange={(e) => setFormData({...formData, branch: e.target.value})}
          />
        </div>
      </div>
      <div className="flex justify-end gap-3 pt-4 border-t">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 text-gray-600 border rounded-lg hover:bg-gray-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Create User
        </button>
      </div>
    </form>
  );
};

// Password Reset Form Component
const PasswordResetForm = ({ user, onReset, onCancel }) => {
  const [resetMethod, setResetMethod] = useState('email');

  const handleSubmit = (e) => {
    e.preventDefault();
    onReset();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <p className="text-gray-700 mb-4">
          Reset password for <strong>{user?.fullName}</strong> ({user?.username})
        </p>
        
        <div className="space-y-3">
          <label className="flex items-center">
            <input
              type="radio"
              name="resetMethod"
              value="email"
              checked={resetMethod === 'email'}
              onChange={(e) => setResetMethod(e.target.value)}
              className="mr-2"
            />
            Send reset link to email ({user?.email})
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              name="resetMethod"
              value="temporary"
              checked={resetMethod === 'temporary'}
              onChange={(e) => setResetMethod(e.target.value)}
              className="mr-2"
            />
            Generate temporary password
          </label>
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-4 border-t">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 text-gray-600 border rounded-lg hover:bg-gray-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700"
        >
          Reset Password
        </button>
      </div>
    </form>
  );
};

export default UserAccounts;
