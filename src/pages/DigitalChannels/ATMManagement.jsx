import React, { useState } from 'react';
import { 
  FaMapMarkerAlt, 
  FaMoneyBillWave, 
  FaCog, 
  FaExclamationTriangle, 
  FaCheckCircle,
  FaTimesCircle,
  FaTools,
  FaChartLine,
  FaBatteryThreeQuarters,
  FaWifi,
  FaCreditCard,
  FaEye,
  FaEdit,
  FaSync,
  FaPlus
} from 'react-icons/fa';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import DataTable from "../../components/common/DataTable";
import Modal from "../../components/common/Modal";
import ExportButtons from "../../components/common/ExportButtons";
import { 
  atmData, 
  getATMById,
  getSecurityAlerts
} from '../../data/digitalChannelsData';
import toast from 'react-hot-toast';

const ATMManagement = () => {
  const [atms, setAtms] = useState(atmData);
  const [selectedATM, setSelectedATM] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');

  // Filter ATMs based on search and status
  const filteredATMs = atms.filter(atm => {
    const matchesSearch = atm.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         atm.atmId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         atm.address.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'All' || atm.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const handleViewATM = (atmId) => {
    const atm = getATMById(atmId);
    setSelectedATM(atm);
    setModalType('view');
    setIsModalOpen(true);
  };

  const handleEditATM = (atmId) => {
    const atm = getATMById(atmId);
    setSelectedATM(atm);
    setModalType('edit');
    setIsModalOpen(true);
  };

  const handleRefillATM = (atmId) => {
    setAtms(atms.map(atm => 
      atm.id === atmId 
        ? { 
            ...atm, 
            currentCash: atm.cashCapacity,
            lastRefill: new Date().toISOString(),
            nextRefillDue: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
          }
        : atm
    ));
    toast.success('ATM cash refilled successfully');
  };

  const handleMaintenance = (atmId) => {
    toast.success('Maintenance scheduled successfully');
  };

  const handleStatusChange = (atmId, newStatus) => {
    setAtms(atms.map(atm => 
      atm.id === atmId ? { ...atm, status: newStatus } : atm
    ));
    toast.success(`ATM status changed to ${newStatus}`);
  };

  // Chart data
  const cashLevelData = atms.map(atm => ({
    name: atm.atmId,
    current: atm.currentCash,
    capacity: atm.cashCapacity,
    percentage: Math.round((atm.currentCash / atm.cashCapacity) * 100)
  }));

  const transactionVolumeData = atms.map(atm => ({
    name: atm.location.split(',')[0],
    today: atm.transactions.today,
    week: atm.transactions.week,
    month: atm.transactions.month
  }));

  const uptimeData = atms.map(atm => ({
    name: atm.atmId,
    uptime: atm.uptime
  }));

  const statusDistribution = [
    { name: 'Active', value: atms.filter(atm => atm.status === 'Active').length, color: '#10B981' },
    { name: 'Out of Service', value: atms.filter(atm => atm.status === 'Out of Service').length, color: '#EF4444' },
    { name: 'Maintenance', value: atms.filter(atm => atm.status === 'Maintenance').length, color: '#F59E0B' }
  ];

  const columns = [
    {
      key: 'location',
      label: 'Location',
      render: (value, row) => (
        <div>
          <div className="font-medium text-gray-900">{value}</div>
          <div className="text-sm text-gray-500">{row.atmId}</div>
        </div>
      )
    },
    {
      key: 'status',
      label: 'Status',
      render: (value) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          value === 'Active' 
            ? 'bg-green-100 text-green-800' 
            : value === 'Out of Service'
            ? 'bg-red-100 text-red-800'
            : 'bg-yellow-100 text-yellow-800'
        }`}>
          {value}
        </span>
      )
    },
    {
      key: 'currentCash',
      label: 'Cash Level',
      render: (value, row) => {
        const percentage = Math.round((value / row.cashCapacity) * 100);
        return (
          <div>
            <div className="text-sm font-medium">रू {value.toLocaleString()}</div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className={`h-2 rounded-full ${
                  percentage > 50 ? 'bg-green-500' : 
                  percentage > 20 ? 'bg-yellow-500' : 'bg-red-500'
                }`}
                style={{ width: `${percentage}%` }}
              ></div>
            </div>
            <div className="text-xs text-gray-500">{percentage}% full</div>
          </div>
        );
      }
    },
    {
      key: 'uptime',
      label: 'Uptime',
      render: (value) => (
        <div className="flex items-center">
          <span className={`text-sm font-medium ${
            value >= 95 ? 'text-green-600' : 
            value >= 85 ? 'text-yellow-600' : 'text-red-600'
          }`}>
            {value}%
          </span>
          <div className="ml-2 w-12 bg-gray-200 rounded-full h-2">
            <div 
              className={`h-2 rounded-full ${
                value >= 95 ? 'bg-green-500' : 
                value >= 85 ? 'bg-yellow-500' : 'bg-red-500'
              }`}
              style={{ width: `${value}%` }}
            ></div>
          </div>
        </div>
      )
    },
    {
      key: 'transactions',
      label: 'Daily Txns',
      render: (value) => (
        <span className="text-sm font-medium">{value.today}</span>
      )
    },
    {
      key: 'nextRefillDue',
      label: 'Next Refill',
      render: (value) => {
        const date = new Date(value);
        const today = new Date();
        const daysLeft = Math.ceil((date - today) / (1000 * 60 * 60 * 24));
        return (
          <div>
            <div className="text-sm">{date.toLocaleDateString()}</div>
            <div className={`text-xs ${
              daysLeft <= 1 ? 'text-red-500' : 
              daysLeft <= 3 ? 'text-yellow-500' : 'text-green-500'
            }`}>
              {daysLeft <= 0 ? 'Overdue' : `${daysLeft} days left`}
            </div>
          </div>
        );
      }
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (_, row) => (
        <div className="flex space-x-2">
          <button
            onClick={() => handleViewATM(row.id)}
            className="text-blue-600 hover:text-blue-800"
            title="View Details"
          >
            <FaEye />
          </button>
          <button
            onClick={() => handleEditATM(row.id)}
            className="text-green-600 hover:text-green-800"
            title="Edit ATM"
          >
            <FaEdit />
          </button>
          {row.status === 'Active' && (
            <button
              onClick={() => handleRefillATM(row.id)}
              className="text-purple-600 hover:text-purple-800"
              title="Refill Cash"
            >
              <FaMoneyBillWave />
            </button>
          )}
          <button
            onClick={() => handleMaintenance(row.id)}
            className="text-orange-600 hover:text-orange-800"
            title="Schedule Maintenance"
          >
            <FaTools />
          </button>
        </div>
      )
    }
  ];

  const ATMDetailsModal = () => (
    <div className="max-w-5xl mx-auto">
      <div className="bg-white rounded-lg">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-medium text-gray-900">
                {selectedATM?.location}
              </h3>
              <p className="text-sm text-gray-500">ATM ID: {selectedATM?.atmId}</p>
            </div>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
              selectedATM?.status === 'Active' 
                ? 'bg-green-100 text-green-800' 
                : selectedATM?.status === 'Out of Service'
                ? 'bg-red-100 text-red-800'
                : 'bg-yellow-100 text-yellow-800'
            }`}>
              {selectedATM?.status}
            </span>
          </div>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Basic Information */}
            <div className="space-y-4">
              <h4 className="font-medium text-gray-900 flex items-center">
                <FaMapMarkerAlt className="mr-2" />
                Basic Information
              </h4>
              <div className="bg-gray-50 p-4 rounded-lg space-y-3">
                <div>
                  <label className="text-sm font-medium text-gray-500">Address</label>
                  <p className="text-sm text-gray-900">{selectedATM?.address}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Branch Code</label>
                  <p className="text-sm text-gray-900">{selectedATM?.branchCode}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Installation Date</label>
                  <p className="text-sm text-gray-900">
                    {new Date(selectedATM?.installationDate).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Manufacturer</label>
                  <p className="text-sm text-gray-900">{selectedATM?.manufacturer}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Model</label>
                  <p className="text-sm text-gray-900">{selectedATM?.model}</p>
                </div>
              </div>
            </div>

            {/* Cash Management */}
            <div className="space-y-4">
              <h4 className="font-medium text-gray-900 flex items-center">
                <FaMoneyBillWave className="mr-2" />
                Cash Management
              </h4>
              <div className="bg-gray-50 p-4 rounded-lg space-y-3">
                <div>
                  <label className="text-sm font-medium text-gray-500">Cash Capacity</label>
                  <p className="text-sm text-gray-900">रू {selectedATM?.cashCapacity.toLocaleString()}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Current Cash</label>
                  <p className="text-sm text-gray-900">रू {selectedATM?.currentCash.toLocaleString()}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Cash Level</label>
                  <div className="w-full bg-gray-200 rounded-full h-3 mt-1">
                    <div 
                      className={`h-3 rounded-full ${
                        (selectedATM?.currentCash / selectedATM?.cashCapacity) > 0.5 ? 'bg-green-500' : 
                        (selectedATM?.currentCash / selectedATM?.cashCapacity) > 0.2 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ 
                        width: `${Math.round((selectedATM?.currentCash / selectedATM?.cashCapacity) * 100)}%` 
                      }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    {Math.round((selectedATM?.currentCash / selectedATM?.cashCapacity) * 100)}% full
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Last Refill</label>
                  <p className="text-sm text-gray-900">
                    {new Date(selectedATM?.lastRefill).toLocaleString()}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Next Refill Due</label>
                  <p className="text-sm text-gray-900">
                    {new Date(selectedATM?.nextRefillDue).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>

            {/* Performance & Maintenance */}
            <div className="space-y-4">
              <h4 className="font-medium text-gray-900 flex items-center">
                <FaChartLine className="mr-2" />
                Performance & Maintenance
              </h4>
              <div className="bg-gray-50 p-4 rounded-lg space-y-3">
                <div>
                  <label className="text-sm font-medium text-gray-500">Uptime</label>
                  <p className={`text-sm font-medium ${
                    selectedATM?.uptime >= 95 ? 'text-green-600' : 
                    selectedATM?.uptime >= 85 ? 'text-yellow-600' : 'text-red-600'
                  }`}>
                    {selectedATM?.uptime}%
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Daily Transaction Limit</label>
                  <p className="text-sm text-gray-900">रू {selectedATM?.dailyTransactionLimit.toLocaleString()}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Monthly Transactions</label>
                  <p className="text-sm text-gray-900">{selectedATM?.monthlyTransactions.toLocaleString()}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Last Maintenance</label>
                  <p className="text-sm text-gray-900">
                    {new Date(selectedATM?.lastMaintenance).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Next Maintenance</label>
                  <p className="text-sm text-gray-900">
                    {new Date(selectedATM?.nextMaintenance).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Transaction Statistics */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h5 className="font-medium text-gray-900 mb-2">Today's Transactions</h5>
              <p className="text-2xl font-bold text-blue-600">{selectedATM?.transactions?.today}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h5 className="font-medium text-gray-900 mb-2">This Week</h5>
              <p className="text-2xl font-bold text-green-600">{selectedATM?.transactions?.week}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h5 className="font-medium text-gray-900 mb-2">This Month</h5>
              <p className="text-2xl font-bold text-purple-600">{selectedATM?.transactions?.month}</p>
            </div>
          </div>

          {/* Denominations */}
          <div className="mt-6">
            <h4 className="font-medium text-gray-900 mb-4">Cash Denominations</h4>
            <div className="bg-gray-50 rounded-lg overflow-hidden">
              <table className="min-w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Denomination</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Count</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Total Value</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedATM?.denominations?.map((denom, index) => (
                    <tr key={index} className="border-t border-gray-200">
                      <td className="px-4 py-2 text-sm font-medium text-gray-900">रू {denom.value}</td>
                      <td className="px-4 py-2 text-sm text-gray-900">{denom.count}</td>
                      <td className="px-4 py-2 text-sm text-gray-900">
                        रू {(denom.value * denom.count).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Infrastructure & Security */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="font-medium text-gray-900">Infrastructure</h4>
              <div className="bg-gray-50 p-4 rounded-lg space-y-3">
                <div>
                  <label className="text-sm font-medium text-gray-500">Network Provider</label>
                  <p className="text-sm text-gray-900">{selectedATM?.networkProvider}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Power Backup</label>
                  <p className="text-sm text-gray-900">{selectedATM?.powerBackup}</p>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <h4 className="font-medium text-gray-900">Security Features</h4>
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="space-y-2">
                  {selectedATM?.securityFeatures?.map((feature, index) => (
                    <div key={index} className="flex items-center text-sm text-gray-900">
                      <FaCheckCircle className="text-green-500 mr-2" />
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

  const securityAlerts = getSecurityAlerts().filter(alert => alert.channel === 'ATM Network');

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">ATM Management</h1>
        <p className="mt-2 text-gray-600">
          Monitor ATM network status, cash levels, and maintenance schedules
        </p>
      </div>

      {/* Security Alerts */}
      {securityAlerts.length > 0 && (
        <div className="mb-6">
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center mb-3">
              <FaExclamationTriangle className="text-red-500 mr-2" />
              <h3 className="text-sm font-medium text-red-800">ATM Network Alerts</h3>
            </div>
            <div className="space-y-2">
              {securityAlerts.map((alert, index) => (
                <div key={index} className="text-sm text-red-700">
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
            <FaCreditCard className="h-8 w-8 text-blue-500" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Total ATMs</p>
              <p className="text-2xl font-semibold text-gray-900">{atms.length}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <FaCheckCircle className="h-8 w-8 text-green-500" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Active ATMs</p>
              <p className="text-2xl font-semibold text-gray-900">
                {atms.filter(atm => atm.status === 'Active').length}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <FaBatteryThreeQuarters className="h-8 w-8 text-yellow-500" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Avg Uptime</p>
              <p className="text-2xl font-semibold text-gray-900">
                {(atms.reduce((sum, atm) => sum + atm.uptime, 0) / atms.length).toFixed(1)}%
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <FaMoneyBillWave className="h-8 w-8 text-purple-500" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Total Cash</p>
              <p className="text-2xl font-semibold text-gray-900">
                रू {(atms.reduce((sum, atm) => sum + atm.currentCash, 0) / 1000000).toFixed(1)}M
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Cash Levels by ATM</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={cashLevelData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip 
                formatter={(value, name) => [
                  name === 'current' ? `रू ${value.toLocaleString()}` : `रू ${value.toLocaleString()}`,
                  name === 'current' ? 'Current Cash' : 'Capacity'
                ]}
              />
              <Bar dataKey="current" fill="#3B82F6" />
              <Bar dataKey="capacity" fill="#E5E7EB" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">ATM Status Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statusDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {statusDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Transaction Volume Chart */}
      <div className="bg-white rounded-lg shadow p-6 mb-8">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Transaction Volume by Location</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={transactionVolumeData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="today" fill="#3B82F6" name="Today" />
            <Bar dataKey="week" fill="#10B981" name="This Week" />
            <Bar dataKey="month" fill="#8B5CF6" name="This Month" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Filters and Search */}
      <div className="mb-6 flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <input
            type="text"
            placeholder="Search ATMs by location, ID, or address..."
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
            <option value="Out of Service">Out of Service</option>
            <option value="Maintenance">Maintenance</option>
          </select>
          <ExportButtons
            data={filteredATMs}
            filename="atm_management_report"
            title="ATM Management Report"
            columns={columns}
          />
        </div>
      </div>

      {/* ATM Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <DataTable
          columns={columns}
          data={filteredATMs}
          searchable={false}
          itemsPerPage={10}
        />
      </div>

      {/* ATM Details Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={modalType === 'view' ? 'ATM Details' : 'Edit ATM'}
        size="extra-large"
      >
        {modalType === 'view' && selectedATM && <ATMDetailsModal />}
        {modalType === 'edit' && selectedATM && (
          <div className="text-center py-8">
            <FaCog className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            <p className="text-gray-600">ATM configuration form would be implemented here</p>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default ATMManagement;
