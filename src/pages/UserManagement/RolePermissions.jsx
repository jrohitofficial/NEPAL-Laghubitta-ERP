import React, { useState, useMemo } from 'react';
import { 
  FaUserShield, FaEdit, FaTrash, FaPlus, FaUsers, FaKey,
  FaShieldAlt, FaEye, FaCopy, FaLock, FaUnlock, FaCheck,
  FaExclamationTriangle, FaCog, FaUserCog
} from 'react-icons/fa';
import DataTable from "../../components/common/DataTable";
import ExportButtons from "../../components/common/ExportButtons";
import Modal from "../../components/common/Modal";
import StatCard from "../../components/common/StatCard";
import { 
  roleDefinitions, 
  permissions as allPermissions,
  userAccountsData,
  userManagementStats
} from '../../data/userManagementData';

const RolePermissions = () => {
  const [roles, setRoles] = useState(roleDefinitions);
  const [selectedRole, setSelectedRole] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('view'); // view, edit, create, permissions
  const [searchTerm, setSearchTerm] = useState('');

  // Filter roles based on search
  const filteredRoles = useMemo(() => {
    return roles.filter(role => 
      role.roleName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      role.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [roles, searchTerm]);

  // Calculate role statistics
  const roleStats = {
    totalRoles: roles.length,
    systemRoles: roles.filter(r => r.isSystemRole).length,
    customRoles: roles.filter(r => !r.isSystemRole).length,
    totalPermissions: allPermissions.length
  };

  // Table columns
  const columns = [
    {
      key: 'roleName',
      header: 'Role Name',
      render: (value, row) => (
        <div className="flex items-center gap-2">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
            row.isSystemRole ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'
          }`}>
            {row.isSystemRole ? <FaShieldAlt /> : <FaUserCog />}
          </div>
          <div>
            <div className="font-medium">{value}</div>
            {row.isSystemRole && (
              <span className="text-xs text-red-600">System Role</span>
            )}
          </div>
        </div>
      )
    },
    {
      key: 'description',
      header: 'Description',
      render: (value) => (
        <div className="text-sm text-gray-600 max-w-xs truncate" title={value}>
          {value}
        </div>
      )
    },
    {
      key: 'level',
      header: 'Level',
      render: (value) => (
        <span className={`px-2 py-1 rounded-full text-xs ${
          value <= 2 ? 'bg-red-100 text-red-800' :
          value <= 3 ? 'bg-orange-100 text-orange-800' :
          'bg-green-100 text-green-800'
        }`}>
          Level {value}
        </span>
      )
    },
    {
      key: 'userCount',
      header: 'Users',
      render: (value) => (
        <div className="flex items-center gap-1">
          <FaUsers className="text-gray-400 text-sm" />
          <span>{value}</span>
        </div>
      )
    },
    {
      key: 'permissions',
      header: 'Permissions',
      render: (value) => (
        <span className="px-2 py-1 bg-purple-100 text-purple-800 rounded-full text-xs">
          {Array.isArray(value) ? value.length : 0} permissions
        </span>
      )
    },
    {
      key: 'modifiedDate',
      header: 'Last Modified',
      render: (value) => new Date(value).toLocaleDateString()
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (_, row) => (
        <div className="flex gap-2">
          <button
            onClick={() => handleViewRole(row)}
            className="p-1 text-blue-600 hover:bg-blue-50 rounded"
            title="View Details"
          >
            <FaEye />
          </button>
          <button
            onClick={() => handleManagePermissions(row)}
            className="p-1 text-green-600 hover:bg-green-50 rounded"
            title="Manage Permissions"
          >
            <FaKey />
          </button>
          <button
            onClick={() => handleEditRole(row)}
            className="p-1 text-orange-600 hover:bg-orange-50 rounded"
            title="Edit Role"
            disabled={row.isSystemRole}
          >
            <FaEdit />
          </button>
          <button
            onClick={() => handleCopyRole(row)}
            className="p-1 text-purple-600 hover:bg-purple-50 rounded"
            title="Duplicate Role"
          >
            <FaCopy />
          </button>
          <button
            onClick={() => handleDeleteRole(row)}
            className={`p-1 hover:bg-red-50 rounded ${
              row.canDelete ? 'text-red-600' : 'text-gray-400 cursor-not-allowed'
            }`}
            title={row.canDelete ? 'Delete Role' : 'Cannot delete system role'}
            disabled={!row.canDelete}
          >
            <FaTrash />
          </button>
        </div>
      )
    }
  ];

  // Event handlers
  const handleViewRole = (role) => {
    setSelectedRole(role);
    setModalType('view');
    setShowModal(true);
  };

  const handleEditRole = (role) => {
    setSelectedRole(role);
    setModalType('edit');
    setShowModal(true);
  };

  const handleCreateRole = () => {
    setSelectedRole(null);
    setModalType('create');
    setShowModal(true);
  };

  const handleManagePermissions = (role) => {
    setSelectedRole(role);
    setModalType('permissions');
    setShowModal(true);
  };

  const handleCopyRole = (role) => {
    const newRole = {
      ...role,
      roleName: `${role.roleName} (Copy)`,
      isSystemRole: false,
      canDelete: true,
      userCount: 0,
      createdDate: new Date().toISOString().split('T')[0],
      modifiedDate: new Date().toISOString().split('T')[0]
    };
    setRoles(prev => [...prev, newRole]);
  };

  const handleDeleteRole = (role) => {
    if (role.canDelete && window.confirm(`Are you sure you want to delete role "${role.roleName}"?`)) {
      setRoles(prev => prev.filter(r => r.roleName !== role.roleName));
    }
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Role & Permissions</h1>
          <p className="text-gray-600 mt-1">Manage user roles and access permissions</p>
        </div>
        <div className="flex gap-3">
          <ExportButtons
            data={filteredRoles}
            filename="roles_permissions"
            title="Roles & Permissions Report"
          />
          <button
            onClick={handleCreateRole}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2"
          >
            <FaPlus /> Create Role
          </button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <StatCard
          title="Total Roles"
          value={roleStats.totalRoles}
          icon={FaUserShield}
          color="blue"
        />
        <StatCard
          title="System Roles"
          value={roleStats.systemRoles}
          icon={FaShieldAlt}
          color="red"
        />
        <StatCard
          title="Custom Roles"
          value={roleStats.customRoles}
          icon={FaUserCog}
          color="green"
        />
        <StatCard
          title="Total Permissions"
          value={roleStats.totalPermissions}
          icon={FaKey}
          color="purple"
        />
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow-sm border p-4 mb-6">
        <div className="flex gap-4 items-end">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">Search Roles</label>
            <input
              type="text"
              placeholder="Search by role name or description..."
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button
            onClick={() => setSearchTerm('')}
            className="px-4 py-2 text-gray-600 border rounded-lg hover:bg-gray-50"
          >
            Clear
          </button>
        </div>
      </div>

      {/* Permission Matrix Overview */}
      <div className="bg-white rounded-lg shadow-sm border mb-6">
        <div className="p-4 border-b">
          <h3 className="text-lg font-semibold text-gray-800">Permission Matrix Overview</h3>
        </div>
        <div className="p-4">
          <PermissionMatrix roles={filteredRoles} permissions={allPermissions} />
        </div>
      </div>

      {/* Roles Table */}
      <div className="bg-white rounded-lg shadow-sm border">
        <DataTable
          columns={columns}
          data={filteredRoles}
          searchable={false}
        />
      </div>

      {/* Role Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={
          modalType === 'create' ? 'Create New Role' :
          modalType === 'edit' ? 'Edit Role' :
          modalType === 'permissions' ? 'Manage Permissions' : 'Role Details'
        }
        size={modalType === 'permissions' ? 'xl' : 'lg'}
      >
        {selectedRole && modalType === 'view' && (
          <RoleDetailsView role={selectedRole} />
        )}
        {modalType === 'edit' && (
          <RoleEditForm 
            role={selectedRole}
            onSave={(updatedRole) => {
              setRoles(prev => prev.map(r => 
                r.roleName === selectedRole.roleName ? updatedRole : r
              ));
              setShowModal(false);
            }}
            onCancel={() => setShowModal(false)}
          />
        )}
        {modalType === 'create' && (
          <RoleCreateForm
            onSave={(newRole) => {
              setRoles(prev => [...prev, newRole]);
              setShowModal(false);
            }}
            onCancel={() => setShowModal(false)}
          />
        )}
        {modalType === 'permissions' && (
          <PermissionManager
            role={selectedRole}
            allPermissions={allPermissions}
            onSave={(updatedRole) => {
              setRoles(prev => prev.map(r => 
                r.roleName === selectedRole.roleName ? updatedRole : r
              ));
              setShowModal(false);
            }}
            onCancel={() => setShowModal(false)}
          />
        )}
      </Modal>
    </div>
  );
};

// Permission Matrix Component
const PermissionMatrix = ({ roles, permissions }) => {
  const [selectedModule, setSelectedModule] = useState('all');

  const modules = ['all', ...permissions.map(p => p.module)];

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <label className="text-sm font-medium text-gray-700">Filter by Module:</label>
        <select
          className="px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          value={selectedModule}
          onChange={(e) => setSelectedModule(e.target.value)}
        >
          {modules.map(module => (
            <option key={module} value={module}>
              {module === 'all' ? 'All Modules' : module}
            </option>
          ))}
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse border border-gray-200">
          <thead>
            <tr className="bg-gray-50">
              <th className="border border-gray-200 px-3 py-2 text-left text-sm font-medium">
                Role
              </th>
              {permissions
                .filter(p => selectedModule === 'all' || p.module === selectedModule)
                .map(permission => (
                  <th key={permission.module} className="border border-gray-200 px-2 py-2 text-center text-xs font-medium">
                    <div className="transform -rotate-45 origin-center whitespace-nowrap">
                      {permission.module}
                    </div>
                  </th>
                ))
              }
            </tr>
          </thead>
          <tbody>
            {roles.map(role => (
              <tr key={role.roleName}>
                <td className="border border-gray-200 px-3 py-2 font-medium">
                  {role.roleName}
                </td>
                {permissions
                  .filter(p => selectedModule === 'all' || p.module === selectedModule)
                  .map(permission => {
                    const hasPermission = role.permissions.some(p => 
                      p.startsWith(permission.module.toLowerCase().replace(' ', '_'))
                    );
                    return (
                      <td key={permission.module} className="border border-gray-200 px-2 py-2 text-center">
                        {hasPermission ? (
                          <FaCheck className="text-green-500 mx-auto" />
                        ) : (
                          <span className="text-gray-300">-</span>
                        )}
                      </td>
                    );
                  })
                }
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// Role Details View Component
const RoleDetailsView = ({ role }) => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Role Information</h3>
          <div className="space-y-3">
            <div><span className="font-medium">Role Name:</span> {role.roleName}</div>
            <div><span className="font-medium">Description:</span> {role.description}</div>
            <div><span className="font-medium">Level:</span> Level {role.level}</div>
            <div><span className="font-medium">Type:</span> {role.isSystemRole ? 'System Role' : 'Custom Role'}</div>
            <div><span className="font-medium">Users Assigned:</span> {role.userCount}</div>
            <div><span className="font-medium">Can Delete:</span> {role.canDelete ? 'Yes' : 'No'}</div>
          </div>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Dates</h3>
          <div className="space-y-3">
            <div><span className="font-medium">Created:</span> {new Date(role.createdDate).toLocaleDateString()}</div>
            <div><span className="font-medium">Modified:</span> {new Date(role.modifiedDate).toLocaleDateString()}</div>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-800 mb-3">Permissions ({role.permissions.length})</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {role.permissions.map((permission, index) => (
            <div key={index} className="p-2 bg-gray-50 rounded border text-sm">
              {permission}
            </div>
          ))}
        </div>
      </div>

      {role.userCount > 0 && (
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Assigned Users</h3>
          <div className="space-y-2">
            {userAccountsData
              .filter(user => user.role === role.roleName)
              .map(user => (
                <div key={user.id} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                  <div>
                    <div className="font-medium">{user.fullName}</div>
                    <div className="text-sm text-gray-600">{user.username} - {user.branch}</div>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    user.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {user.status}
                  </span>
                </div>
              ))
            }
          </div>
        </div>
      )}
    </div>
  );
};

// Role Edit Form Component
const RoleEditForm = ({ role, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    roleName: role.roleName,
    description: role.description,
    level: role.level
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...role,
      ...formData,
      modifiedDate: new Date().toISOString().split('T')[0]
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Role Name</label>
        <input
          type="text"
          className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          value={formData.roleName}
          onChange={(e) => setFormData({...formData, roleName: e.target.value})}
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
        <textarea
          className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          rows="3"
          value={formData.description}
          onChange={(e) => setFormData({...formData, description: e.target.value})}
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Access Level</label>
        <select
          className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          value={formData.level}
          onChange={(e) => setFormData({...formData, level: parseInt(e.target.value)})}
        >
          <option value={1}>Level 1 - Super Admin</option>
          <option value={2}>Level 2 - System Admin</option>
          <option value={3}>Level 3 - Manager</option>
          <option value={4}>Level 4 - Officer</option>
          <option value={5}>Level 5 - Staff</option>
        </select>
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

// Role Create Form Component
const RoleCreateForm = ({ onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    roleName: '',
    description: '',
    level: 5
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const newRole = {
      ...formData,
      permissions: [],
      userCount: 0,
      createdDate: new Date().toISOString().split('T')[0],
      modifiedDate: new Date().toISOString().split('T')[0],
      isSystemRole: false,
      canDelete: true
    };
    onSave(newRole);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Role Name</label>
        <input
          type="text"
          className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          value={formData.roleName}
          onChange={(e) => setFormData({...formData, roleName: e.target.value})}
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
        <textarea
          className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          rows="3"
          value={formData.description}
          onChange={(e) => setFormData({...formData, description: e.target.value})}
          placeholder="Describe the role and its responsibilities"
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Access Level</label>
        <select
          className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          value={formData.level}
          onChange={(e) => setFormData({...formData, level: parseInt(e.target.value)})}
        >
          <option value={1}>Level 1 - Super Admin</option>
          <option value={2}>Level 2 - System Admin</option>
          <option value={3}>Level 3 - Manager</option>
          <option value={4}>Level 4 - Officer</option>
          <option value={5}>Level 5 - Staff</option>
        </select>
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
          Create Role
        </button>
      </div>
    </form>
  );
};

// Permission Manager Component
const PermissionManager = ({ role, allPermissions, onSave, onCancel }) => {
  const [selectedPermissions, setSelectedPermissions] = useState(role.permissions || []);

  const togglePermission = (module, action) => {
    const permission = `${module.toLowerCase().replace(' ', '_')}:${action}`;
    setSelectedPermissions(prev => 
      prev.includes(permission)
        ? prev.filter(p => p !== permission)
        : [...prev, permission]
    );
  };

  const toggleAllModulePermissions = (module) => {
    const modulePermissions = allPermissions
      .find(p => p.module === module)?.actions || [];
    
    const modulePerms = modulePermissions.map(action => 
      `${module.toLowerCase().replace(' ', '_')}:${action}`
    );
    
    const allSelected = modulePerms.every(p => selectedPermissions.includes(p));
    
    if (allSelected) {
      setSelectedPermissions(prev => prev.filter(p => !modulePerms.includes(p)));
    } else {
      setSelectedPermissions(prev => [...new Set([...prev, ...modulePerms])]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...role,
      permissions: selectedPermissions,
      modifiedDate: new Date().toISOString().split('T')[0]
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="text-sm text-gray-600 mb-4">
        Managing permissions for: <strong>{role.roleName}</strong>
      </div>

      <div className="max-h-96 overflow-y-auto space-y-4">
        {allPermissions.map(permission => {
          const moduleKey = permission.module.toLowerCase().replace(' ', '_');
          const modulePermissions = permission.actions.map(action => `${moduleKey}:${action}`);
          const allSelected = modulePermissions.every(p => selectedPermissions.includes(p));
          const someSelected = modulePermissions.some(p => selectedPermissions.includes(p));

          return (
            <div key={permission.module} className="border rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-gray-800">{permission.module}</h4>
                <button
                  type="button"
                  onClick={() => toggleAllModulePermissions(permission.module)}
                  className={`text-sm px-3 py-1 rounded ${
                    allSelected ? 'bg-blue-100 text-blue-800' : 
                    someSelected ? 'bg-orange-100 text-orange-800' : 
                    'bg-gray-100 text-gray-600'
                  }`}
                >
                  {allSelected ? 'Deselect All' : 'Select All'}
                </button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
                {permission.actions.map(action => {
                  const permKey = `${moduleKey}:${action}`;
                  const isSelected = selectedPermissions.includes(permKey);
                  
                  return (
                    <label key={action} className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => togglePermission(permission.module, action)}
                        className="rounded text-blue-600 focus:ring-blue-500"
                      />
                      <span className="text-sm">{action}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex justify-between items-center pt-4 border-t">
        <div className="text-sm text-gray-600">
          {selectedPermissions.length} permissions selected
        </div>
        <div className="flex gap-3">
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
            Save Permissions
          </button>
        </div>
      </div>
    </form>
  );
};

export default RolePermissions;
