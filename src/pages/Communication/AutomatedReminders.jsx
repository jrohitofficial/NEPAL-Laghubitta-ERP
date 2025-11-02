import React, { useState } from 'react';
import { 
  FiBell,
  FiRefreshCw,
  FiClock,
  FiUsers,
  FiSettings,
  FiPlay,
  FiPause,
  FiEdit,
  FiTrash2,
  FiPlus,
  FiActivity,
  FiTrendingUp,
  FiTarget,
  FiCheckCircle,
  FiAlertTriangle,
  FiZap
} from 'react-icons/fi';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import DataTable from '../../components/common/DataTable';
import Modal from '../../components/common/Modal';
import ExportButtons from '../../components/common/ExportButtons';
import { automatedRemindersData } from '../../data/communicationData';

const AutomatedReminders = () => {
  const [reminders, setReminders] = useState(automatedRemindersData);
  const [selectedReminder, setSelectedReminder] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState('view');

  const handleCreateReminder = () => {
    setSelectedReminder(null);
    setModalType('create');
    setIsModalOpen(true);
  };

  const handleViewReminder = (reminder) => {
    setSelectedReminder(reminder);
    setModalType('view');
    setIsModalOpen(true);
  };

  const handleToggleReminder = (id) => {
    setReminders(prev => prev.map(reminder => 
      reminder.id === id ? { ...reminder, isActive: !reminder.isActive } : reminder
    ));
  };

  const getStatusColor = (isActive) => {
    return isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800';
  };

  const getFrequencyIcon = (frequency) => {
    const icons = {
      'One Time': FiZap,
      'Daily': FiRefreshCw,
      'Weekly': FiClock,
      'Monthly': FiTarget,
      'Annual': FiActivity
    };
    const IconComponent = icons[frequency] || FiClock;
    return <IconComponent className="w-4 h-4" />;
  };

  // Prepare chart data
  const reminderPerformanceData = reminders.map(reminder => ({
    name: reminder.reminderName.substring(0, 15) + '...',
    sent: reminder.totalSent,
    successRate: reminder.successRate
  }));

  const triggerEventData = [
    { name: 'Loan Due Date', count: 2, color: '#3B82F6' },
    { name: 'Account Inactivity', count: 1, color: '#10B981' },
    { name: 'Insurance Renewal', count: 1, color: '#F59E0B' }
  ];

  const monthlyReminderTrend = [
    { month: 'Jul', sent: 1234, success: 1215 },
    { month: 'Aug', sent: 1389, success: 1367 },
    { month: 'Sep', sent: 1456, success: 1425 },
    { month: 'Oct', sent: 1623, success: 1598 }
  ];

  const pieColors = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

  const reminderColumns = [
    {
      key: 'reminderName',
      label: 'Reminder Name',
      sortable: true,
      render: (value, row) => (
        <div>
          <div className="font-medium text-gray-900">{value}</div>
          <div className="text-sm text-gray-500">{row.triggerEvent} - {row.triggerCondition}</div>
        </div>
      )
    },
    {
      key: 'messageTemplate',
      label: 'Template',
      sortable: true,
      render: (value, row) => (
        <div className="flex items-center space-x-2">
          {row.messageType === 'SMS' && <div className="w-2 h-2 bg-green-500 rounded-full"></div>}
          {row.messageType === 'Email' && <div className="w-2 h-2 bg-blue-500 rounded-full"></div>}
          {row.messageType === 'Both' && (
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            </div>
          )}
          <span className="text-sm">{value}</span>
        </div>
      )
    },
    {
      key: 'frequency',
      label: 'Frequency',
      render: (value) => (
        <div className="flex items-center space-x-2">
          {getFrequencyIcon(value)}
          <span className="text-sm">{value}</span>
        </div>
      )
    },
    {
      key: 'targetAudience',
      label: 'Target Audience',
      sortable: true
    },
    {
      key: 'totalSent',
      label: 'Total Sent',
      sortable: true,
      render: (value) => (
        <div className="text-center font-medium">{value.toLocaleString()}</div>
      )
    },
    {
      key: 'successRate',
      label: 'Success Rate',
      sortable: true,
      render: (value) => (
        <div className="text-center">
          <div className={`font-medium ${value >= 95 ? 'text-green-600' : value >= 85 ? 'text-yellow-600' : 'text-red-600'}`}>
            {value.toFixed(1)}%
          </div>
        </div>
      )
    },
    {
      key: 'nextTrigger',
      label: 'Next Trigger',
      sortable: true,
      render: (value, row) => (
        <div>
          {row.isActive ? (
            <>
              <div className="text-sm font-medium">{new Date(value).toLocaleDateString('en-GB')}</div>
              <div className="text-xs text-gray-500">{new Date(value).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}</div>
            </>
          ) : (
            <span className="text-gray-400 text-sm">Disabled</span>
          )}
        </div>
      )
    },
    {
      key: 'isActive',
      label: 'Status',
      render: (value) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(value)}`}>
          {value ? 'Active' : 'Inactive'}
        </span>
      )
    }
  ];

  const ReminderModal = () => (
    <Modal 
      isOpen={isModalOpen} 
      onClose={() => setIsModalOpen(false)}
      title={modalType === 'create' ? 'Create Automated Reminder' : 'Reminder Details'}
      size="3xl"
    >
      {modalType === 'view' && selectedReminder && (
        <div className="space-y-6">
          {/* Reminder Header */}
          <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg p-6">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-semibold text-gray-900">{selectedReminder.reminderName}</h3>
                <div className="flex items-center space-x-4 mt-2">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedReminder.isActive)}`}>
                    {selectedReminder.isActive ? 'Active' : 'Inactive'}
                  </span>
                  <span className="flex items-center space-x-2 text-sm text-gray-600">
                    {getFrequencyIcon(selectedReminder.frequency)}
                    <span>{selectedReminder.frequency}</span>
                  </span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-purple-600">
                  {selectedReminder.successRate.toFixed(1)}%
                </div>
                <div className="text-sm text-gray-600">Success Rate</div>
              </div>
            </div>
          </div>

          {/* Trigger Configuration */}
          <div className="bg-white rounded-lg border p-6">
            <h4 className="font-medium text-gray-900 mb-4">Trigger Configuration</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <div className="text-sm text-gray-600">Trigger Event:</div>
                <div className="font-medium">{selectedReminder.triggerEvent}</div>
              </div>
              <div>
                <div className="text-sm text-gray-600">Trigger Condition:</div>
                <div className="font-medium">{selectedReminder.triggerCondition}</div>
              </div>
              <div>
                <div className="text-sm text-gray-600">Message Template:</div>
                <div className="font-medium">{selectedReminder.messageTemplate}</div>
              </div>
              <div>
                <div className="text-sm text-gray-600">Message Type:</div>
                <div className="flex items-center space-x-2">
                  {selectedReminder.messageType === 'SMS' && <div className="w-3 h-3 bg-green-500 rounded-full"></div>}
                  {selectedReminder.messageType === 'Email' && <div className="w-3 h-3 bg-blue-500 rounded-full"></div>}
                  {selectedReminder.messageType === 'Both' && (
                    <div className="flex space-x-1">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    </div>
                  )}
                  <span className="font-medium">{selectedReminder.messageType}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Performance Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg border p-6">
              <div className="flex items-center space-x-3 mb-4">
                <FiActivity className="text-blue-600 w-6 h-6" />
                <h4 className="font-medium text-gray-900">Performance</h4>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Sent:</span>
                  <span className="font-medium">{selectedReminder.totalSent.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Success Rate:</span>
                  <span className={`font-medium ${selectedReminder.successRate >= 95 ? 'text-green-600' : selectedReminder.successRate >= 85 ? 'text-yellow-600' : 'text-red-600'}`}>
                    {selectedReminder.successRate.toFixed(1)}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Target Audience:</span>
                  <span className="font-medium">{selectedReminder.targetAudience}</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg border p-6">
              <div className="flex items-center space-x-3 mb-4">
                <FiClock className="text-green-600 w-6 h-6" />
                <h4 className="font-medium text-gray-900">Schedule</h4>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Frequency:</span>
                  <span className="font-medium">{selectedReminder.frequency}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Last Triggered:</span>
                  <span className="font-medium text-sm">
                    {new Date(selectedReminder.lastTriggered).toLocaleDateString('en-GB')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Next Trigger:</span>
                  <span className="font-medium text-sm">
                    {selectedReminder.isActive ? 
                      new Date(selectedReminder.nextTrigger).toLocaleDateString('en-GB') : 
                      'Disabled'
                    }
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg border p-6">
              <div className="flex items-center space-x-3 mb-4">
                <FiUsers className="text-purple-600 w-6 h-6" />
                <h4 className="font-medium text-gray-900">Administration</h4>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Created By:</span>
                  <span className="font-medium">{selectedReminder.createdBy}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Created On:</span>
                  <span className="font-medium text-sm">
                    {new Date(selectedReminder.createdAt).toLocaleDateString('en-GB')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Status:</span>
                  <span className={`font-medium ${selectedReminder.isActive ? 'text-green-600' : 'text-gray-600'}`}>
                    {selectedReminder.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex space-x-3 pt-4 border-t">
            <button 
              onClick={() => handleToggleReminder(selectedReminder.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-white ${selectedReminder.isActive ? 'bg-red-600 hover:bg-red-700' : 'bg-green-600 hover:bg-green-700'}`}
            >
              {selectedReminder.isActive ? <FiPause className="w-4 h-4" /> : <FiPlay className="w-4 h-4" />}
              <span>{selectedReminder.isActive ? 'Deactivate' : 'Activate'}</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              <FiEdit className="w-4 h-4" />
              <span>Edit Reminder</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
              <FiZap className="w-4 h-4" />
              <span>Trigger Now</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700">
              <FiTrendingUp className="w-4 h-4" />
              <span>View Analytics</span>
            </button>
          </div>
        </div>
      )}

      {modalType === 'create' && (
        <div className="space-y-6">
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Reminder Name</label>
              <input 
                type="text" 
                className="w-full border border-gray-300 rounded-lg px-3 py-2"
                placeholder="Enter descriptive reminder name..."
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Trigger Event</label>
                <select className="w-full border border-gray-300 rounded-lg px-3 py-2">
                  <option>Loan Due Date</option>
                  <option>Account Inactivity</option>
                  <option>Insurance Renewal</option>
                  <option>Document Expiry</option>
                  <option>Account Opening Anniversary</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Trigger Condition</label>
                <select className="w-full border border-gray-300 rounded-lg px-3 py-2">
                  <option>1 day before</option>
                  <option>3 days before</option>
                  <option>7 days before</option>
                  <option>15 days before</option>
                  <option>30 days of inactivity</option>
                  <option>60 days of inactivity</option>
                  <option>90 days of inactivity</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message Template</label>
                <select className="w-full border border-gray-300 rounded-lg px-3 py-2">
                  <option>Loan Due Reminder</option>
                  <option>Account Reactivation</option>
                  <option>Insurance Renewal</option>
                  <option>Document Update Required</option>
                  <option>Account Anniversary</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message Type</label>
                <select className="w-full border border-gray-300 rounded-lg px-3 py-2">
                  <option>SMS</option>
                  <option>Email</option>
                  <option>Both</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Frequency</label>
                <select className="w-full border border-gray-300 rounded-lg px-3 py-2">
                  <option>One Time</option>
                  <option>Daily</option>
                  <option>Weekly</option>
                  <option>Monthly</option>
                  <option>Annual</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Target Audience</label>
                <select className="w-full border border-gray-300 rounded-lg px-3 py-2">
                  <option>Active Borrowers</option>
                  <option>Inactive Savers</option>
                  <option>Insurance Customers</option>
                  <option>All Customers</option>
                  <option>New Customers</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
                <input 
                  type="date" 
                  className="w-full border border-gray-300 rounded-lg px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                <select className="w-full border border-gray-300 rounded-lg px-3 py-2">
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea 
                rows="3" 
                className="w-full border border-gray-300 rounded-lg px-3 py-2"
                placeholder="Enter reminder description and purpose..."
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
                <FiPlus className="w-4 h-4" />
                <span>Create Reminder</span>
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
          <h1 className="text-2xl font-bold text-gray-900">Automated Reminders</h1>
          <p className="text-gray-600 mt-1">Set up and manage automated reminder systems</p>
        </div>
        <div className="flex space-x-3">
          <ExportButtons data={reminders} filename="automated-reminders" />
          <button 
            onClick={handleCreateReminder}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <FiPlus className="w-4 h-4" />
            <span>Create Reminder</span>
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3">
            <FiBell className="text-blue-600 w-8 h-8" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {reminders.length}
              </div>
              <div className="text-sm text-gray-600">Total Reminders</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3">
            <FiCheckCircle className="text-green-600 w-8 h-8" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {reminders.filter(r => r.isActive).length}
              </div>
              <div className="text-sm text-gray-600">Active Reminders</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3">
            <FiTrendingUp className="text-purple-600 w-8 h-8" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {(reminders.reduce((sum, r) => sum + r.successRate, 0) / reminders.length).toFixed(1)}%
              </div>
              <div className="text-sm text-gray-600">Avg Success Rate</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3">
            <FiActivity className="text-orange-600 w-8 h-8" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {reminders.reduce((sum, r) => sum + r.totalSent, 0).toLocaleString()}
              </div>
              <div className="text-sm text-gray-600">Total Sent</div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Reminder Performance */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-6">Reminder Performance</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={reminderPerformanceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Legend />
              <Bar yAxisId="left" dataKey="sent" fill="#3B82F6" name="Messages Sent" />
              <Line yAxisId="right" dataKey="successRate" stroke="#10B981" name="Success Rate %" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Trigger Events Distribution */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-6">Trigger Events Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={triggerEventData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="count"
              >
                {triggerEventData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Monthly Trend */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-6">Monthly Reminder Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={monthlyReminderTrend}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="sent" stroke="#3B82F6" name="Total Sent" strokeWidth={2} />
            <Line type="monotone" dataKey="success" stroke="#10B981" name="Successful" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Reminders Table */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">All Automated Reminders</h3>
        </div>
        <div className="p-6">
          <DataTable
            columns={reminderColumns}
            data={reminders}
            searchable={true}
            onRowClick={handleViewReminder}
            actions={(row) => [
              {
                label: row.isActive ? 'Deactivate' : 'Activate',
                icon: row.isActive ? FiPause : FiPlay,
                onClick: (e) => {
                  e.stopPropagation();
                  handleToggleReminder(row.id);
                }
              },
              {
                label: 'Edit',
                icon: FiEdit,
                onClick: (e) => {
                  e.stopPropagation();
                  console.log('Edit reminder:', row);
                }
              },
              {
                label: 'Trigger Now',
                icon: FiZap,
                onClick: (e) => {
                  e.stopPropagation();
                  console.log('Trigger reminder now:', row);
                }
              }
            ]}
          />
        </div>
      </div>

      <ReminderModal />
    </div>
  );
};

export default AutomatedReminders;
