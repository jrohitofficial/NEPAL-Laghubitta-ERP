import React, { useState } from 'react';
import { 
  FiDatabase,
  FiClock,
  FiHardDrive,
  FiShield,
  FiPlay,
  FiPause,
  FiDownload,
  FiUpload,
  FiSettings,
  FiRefreshCw,
  FiCalendar,
  FiAlertTriangle,
  FiCheckCircle,
  FiActivity,
  FiArchive,
  FiLock,
  FiUnlock
} from 'react-icons/fi';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import DataTable from '../../components/common/DataTable';
import Modal from '../../components/common/Modal';
import ExportButtons from '../../components/common/ExportButtons';
import { backupSchedulesData, backupHistoryData, getBackupSummary } from '../../data/maintenanceData';

const DatabaseBackup = () => {
  const [backupSchedules, setBackupSchedules] = useState(backupSchedulesData);
  const [selectedBackup, setSelectedBackup] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState('view');
  const [activeTab, setActiveTab] = useState('schedules');

  const backupSummary = getBackupSummary();

  const handleCreateBackup = () => {
    setSelectedBackup(null);
    setModalType('create');
    setIsModalOpen(true);
  };

  const handleViewBackup = (backup) => {
    setSelectedBackup(backup);
    setModalType('view');
    setIsModalOpen(true);
  };

  const handleToggleBackup = (id) => {
    setBackupSchedules(prev => prev.map(backup => 
      backup.id === id ? { ...backup, isActive: !backup.isActive } : backup
    ));
  };

  const getStatusColor = (status) => {
    const colors = {
      'Success': 'bg-green-100 text-green-800',
      'Warning': 'bg-yellow-100 text-yellow-800',
      'Failed': 'bg-red-100 text-red-800',
      'Running': 'bg-blue-100 text-blue-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getStatusIcon = (status) => {
    const icons = {
      'Success': FiCheckCircle,
      'Warning': FiAlertTriangle,
      'Failed': FiAlertTriangle,
      'Running': FiRefreshCw
    };
    const IconComponent = icons[status] || FiClock;
    return <IconComponent className="w-4 h-4" />;
  };

  const getBackupTypeIcon = (type) => {
    const icons = {
      'Full Database': FiDatabase,
      'Transaction Log': FiActivity,
      'Selective Data': FiArchive,
      'Document Storage': FiHardDrive
    };
    const IconComponent = icons[type] || FiDatabase;
    return <IconComponent className="w-4 h-4" />;
  };

  // Prepare chart data
  const backupTypesData = [
    { name: 'Full Database', count: backupSchedules.filter(b => b.backupType === 'Full Database').length },
    { name: 'Transaction Log', count: backupSchedules.filter(b => b.backupType === 'Transaction Log').length },
    { name: 'Selective Data', count: backupSchedules.filter(b => b.backupType === 'Selective Data').length },
    { name: 'Document Storage', count: backupSchedules.filter(b => b.backupType === 'Document Storage').length }
  ].filter(item => item.count > 0);

  const pieColors = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444'];

  const backupColumns = [
    {
      key: 'scheduleName',
      label: 'Backup Schedule',
      sortable: true,
      render: (value, row) => (
        <div>
          <div className="font-medium text-gray-900">{value}</div>
          <div className="flex items-center space-x-2 mt-1">
            {getBackupTypeIcon(row.backupType)}
            <span className="text-sm text-gray-500">{row.backupType}</span>
          </div>
        </div>
      )
    },
    {
      key: 'frequency',
      label: 'Frequency',
      sortable: true,
      render: (value, row) => (
        <div>
          <div className="font-medium">{value}</div>
          <div className="text-sm text-gray-500">{row.scheduleTime}</div>
        </div>
      )
    },
    {
      key: 'lastRun',
      label: 'Last Run',
      sortable: true,
      render: (value, row) => (
        <div>
          <div className="text-sm font-medium">{new Date(value).toLocaleDateString('en-GB')}</div>
          <div className="text-xs text-gray-500">{new Date(value).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}</div>
          <div className="flex items-center space-x-1 mt-1">
            {getStatusIcon(row.status)}
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(row.status)}`}>
              {row.status}
            </span>
          </div>
        </div>
      )
    },
    {
      key: 'backupSize',
      label: 'Size',
      sortable: true,
      render: (value, row) => (
        <div>
          <div className="font-medium">{value}</div>
          <div className="text-sm text-gray-500">{row.duration}</div>
        </div>
      )
    },
    {
      key: 'retention',
      label: 'Retention',
      sortable: true,
      render: (value) => (
        <div className="text-center">
          <div className="font-medium">{value}</div>
          <div className="text-sm text-gray-500">days</div>
        </div>
      )
    },
    {
      key: 'compression',
      label: 'Options',
      render: (value, row) => (
        <div className="flex space-x-2">
          {row.compression && (
            <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs font-medium">
              Compressed
            </span>
          )}
          {row.encryption && (
            <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs font-medium">
              Encrypted
            </span>
          )}
        </div>
      )
    },
    {
      key: 'isActive',
      label: 'Status',
      render: (value) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${value ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
          {value ? 'Active' : 'Inactive'}
        </span>
      )
    }
  ];

  const BackupModal = () => (
    <Modal 
      isOpen={isModalOpen} 
      onClose={() => setIsModalOpen(false)}
      title={modalType === 'create' ? 'Create Backup Schedule' : 'Backup Schedule Details'}
      size="3xl"
    >
      {modalType === 'view' && selectedBackup && (
        <div className="space-y-6">
          {/* Backup Header */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-semibold text-gray-900">{selectedBackup.scheduleName}</h3>
                <div className="flex items-center space-x-4 mt-2">
                  <span className="flex items-center space-x-2">
                    {getBackupTypeIcon(selectedBackup.backupType)}
                    <span className="text-sm font-medium">{selectedBackup.backupType}</span>
                  </span>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedBackup.status)}`}>
                    {selectedBackup.status}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${selectedBackup.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                    {selectedBackup.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-blue-600">{selectedBackup.backupSize}</div>
                <div className="text-sm text-gray-600">Last Backup Size</div>
              </div>
            </div>
          </div>

          {/* Schedule Configuration */}
          <div className="bg-white rounded-lg border p-6">
            <h4 className="font-medium text-gray-900 mb-4">Schedule Configuration</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <div className="text-sm text-gray-600">Frequency:</div>
                <div className="font-medium">{selectedBackup.frequency}</div>
              </div>
              <div>
                <div className="text-sm text-gray-600">Schedule Time:</div>
                <div className="font-medium">{selectedBackup.scheduleTime}</div>
              </div>
              <div>
                <div className="text-sm text-gray-600">Retention Period:</div>
                <div className="font-medium">{selectedBackup.retention} days</div>
              </div>
              <div>
                <div className="text-sm text-gray-600">Duration:</div>
                <div className="font-medium">{selectedBackup.duration}</div>
              </div>
            </div>
          </div>

          {/* Backup Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg border p-6">
              <h4 className="font-medium text-gray-900 mb-4">Backup Information</h4>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Last Run:</span>
                  <span className="font-medium">{new Date(selectedBackup.lastRun).toLocaleString('en-GB')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Next Run:</span>
                  <span className="font-medium">{new Date(selectedBackup.nextRun).toLocaleString('en-GB')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Location:</span>
                  <span className="font-medium text-sm break-all">{selectedBackup.location}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Created By:</span>
                  <span className="font-medium">{selectedBackup.createdBy}</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg border p-6">
              <h4 className="font-medium text-gray-900 mb-4">Security Options</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Compression:</span>
                  <div className="flex items-center space-x-2">
                    {selectedBackup.compression ? <FiLock className="w-4 h-4 text-green-600" /> : <FiUnlock className="w-4 h-4 text-gray-400" />}
                    <span className={`font-medium ${selectedBackup.compression ? 'text-green-600' : 'text-gray-400'}`}>
                      {selectedBackup.compression ? 'Enabled' : 'Disabled'}
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Encryption:</span>
                  <div className="flex items-center space-x-2">
                    {selectedBackup.encryption ? <FiShield className="w-4 h-4 text-green-600" /> : <FiUnlock className="w-4 h-4 text-gray-400" />}
                    <span className={`font-medium ${selectedBackup.encryption ? 'text-green-600' : 'text-gray-400'}`}>
                      {selectedBackup.encryption ? 'Enabled' : 'Disabled'}
                    </span>
                  </div>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Backup Size:</span>
                  <span className="font-medium">{selectedBackup.backupSize}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Status:</span>
                  <span className={`font-medium ${selectedBackup.status === 'Success' ? 'text-green-600' : selectedBackup.status === 'Warning' ? 'text-yellow-600' : 'text-red-600'}`}>
                    {selectedBackup.status}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex space-x-3 pt-4 border-t">
            <button className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
              <FiPlay className="w-4 h-4" />
              <span>Run Now</span>
            </button>
            <button 
              onClick={() => handleToggleBackup(selectedBackup.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-white ${selectedBackup.isActive ? 'bg-red-600 hover:bg-red-700' : 'bg-blue-600 hover:bg-blue-700'}`}
            >
              {selectedBackup.isActive ? <FiPause className="w-4 h-4" /> : <FiPlay className="w-4 h-4" />}
              <span>{selectedBackup.isActive ? 'Disable' : 'Enable'}</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
              <FiSettings className="w-4 h-4" />
              <span>Edit Schedule</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700">
              <FiDownload className="w-4 h-4" />
              <span>Download</span>
            </button>
          </div>
        </div>
      )}

      {modalType === 'create' && (
        <div className="space-y-6">
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Schedule Name</label>
              <input 
                type="text" 
                className="w-full border border-gray-300 rounded-lg px-3 py-2"
                placeholder="Enter descriptive backup schedule name..."
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Backup Type</label>
                <select className="w-full border border-gray-300 rounded-lg px-3 py-2">
                  <option>Full Database</option>
                  <option>Transaction Log</option>
                  <option>Selective Data</option>
                  <option>Document Storage</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Frequency</label>
                <select className="w-full border border-gray-300 rounded-lg px-3 py-2">
                  <option>Daily</option>
                  <option>Hourly</option>
                  <option>Weekly</option>
                  <option>Monthly</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Schedule Time</label>
                <input 
                  type="time" 
                  className="w-full border border-gray-300 rounded-lg px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Retention (Days)</label>
                <select className="w-full border border-gray-300 rounded-lg px-3 py-2">
                  <option>7</option>
                  <option>30</option>
                  <option>90</option>
                  <option>365</option>
                  <option>2555</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Backup Location</label>
              <input 
                type="text" 
                className="w-full border border-gray-300 rounded-lg px-3 py-2"
                placeholder="/backup/path/to/location"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center">
                <input 
                  type="checkbox" 
                  id="compression"
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="compression" className="ml-2 block text-sm text-gray-900">
                  Enable Compression
                </label>
              </div>
              <div className="flex items-center">
                <input 
                  type="checkbox" 
                  id="encryption"
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="encryption" className="ml-2 block text-sm text-gray-900">
                  Enable Encryption
                </label>
              </div>
              <div className="flex items-center">
                <input 
                  type="checkbox" 
                  id="active"
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  defaultChecked
                />
                <label htmlFor="active" className="ml-2 block text-sm text-gray-900">
                  Activate Schedule
                </label>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea 
                rows="3" 
                className="w-full border border-gray-300 rounded-lg px-3 py-2"
                placeholder="Enter backup schedule description..."
              ></textarea>
            </div>

            <div className="flex justify-end space-x-3 pt-4 border-t">
              <button 
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button 
                type="submit"
                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                <FiDatabase className="w-4 h-4" />
                <span>Create Schedule</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </Modal>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Database Backup Management</h1>
          <p className="text-gray-600 mt-1">Manage automated database backups and recovery</p>
        </div>
        <div className="flex space-x-3">
          <ExportButtons data={backupSchedules} filename="backup-schedules" />
          <button 
            onClick={handleCreateBackup}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <FiDatabase className="w-4 h-4" />
            <span>New Schedule</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
            <FiPlay className="w-4 h-4" />
            <span>Manual Backup</span>
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3">
            <FiDatabase className="text-blue-600 w-8 h-8" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {backupSummary.totalSchedules}
              </div>
              <div className="text-sm text-gray-600">Total Schedules</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3">
            <FiCheckCircle className="text-green-600 w-8 h-8" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {backupSummary.activeSchedules}
              </div>
              <div className="text-sm text-gray-600">Active Schedules</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3">
            <FiHardDrive className="text-purple-600 w-8 h-8" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {backupSummary.totalSizeGB} GB
              </div>
              <div className="text-sm text-gray-600">Total Backup Size</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3">
            <FiActivity className="text-orange-600 w-8 h-8" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {backupSummary.successRate}%
              </div>
              <div className="text-sm text-gray-600">Success Rate</div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Backup History */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-6">Backup History (Last 4 Days)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={backupHistoryData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Legend />
              <Bar yAxisId="left" dataKey="fullBackups" fill="#3B82F6" name="Full Backups" />
              <Bar yAxisId="left" dataKey="logBackups" fill="#10B981" name="Log Backups" />
              <Line yAxisId="right" dataKey="successRate" stroke="#F59E0B" name="Success Rate %" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Backup Types Distribution */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-6">Backup Types Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={backupTypesData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="count"
              >
                {backupTypesData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={pieColors[index % pieColors.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Backup Schedules Table */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Backup Schedules</h3>
        </div>
        <div className="p-6">
          <DataTable
            columns={backupColumns}
            data={backupSchedules}
            searchable={true}
            onRowClick={handleViewBackup}
            actions={(row) => [
              {
                label: 'Run Now',
                icon: FiPlay,
                onClick: (e) => {
                  e.stopPropagation();
                  console.log('Run backup now:', row);
                }
              },
              {
                label: row.isActive ? 'Disable' : 'Enable',
                icon: row.isActive ? FiPause : FiPlay,
                onClick: (e) => {
                  e.stopPropagation();
                  handleToggleBackup(row.id);
                }
              },
              {
                label: 'Download',
                icon: FiDownload,
                onClick: (e) => {
                  e.stopPropagation();
                  console.log('Download backup:', row);
                }
              }
            ]}
          />
        </div>
      </div>

      <BackupModal />
    </div>
  );
};

export default DatabaseBackup;
