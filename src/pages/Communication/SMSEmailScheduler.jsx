import React, { useState } from 'react';
import { 
  FiMail,
  FiMessageCircle,
  FiCalendar,
  FiClock,
  FiUsers,
  FiSend,
  FiEdit,
  FiTrash2,
  FiCopy,
  FiEye,
  FiPlay,
  FiPause,
  FiSettings,
  FiBarChart,
  FiTrendingUp,
  FiActivity,
  FiDollarSign
} from 'react-icons/fi';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import DataTable from '../../components/common/DataTable';
import Modal from '../../components/common/Modal';
import ExportButtons from '../../components/common/ExportButtons';
import { smsEmailTemplatesData, scheduledMessagesData, communicationAnalyticsData, getTemplateUsageStats } from '../../data/communicationData';

const SMSEmailScheduler = () => {
  const [templates, setTemplates] = useState(smsEmailTemplatesData);
  const [scheduledMessages, setScheduledMessages] = useState(scheduledMessagesData);
  const [selectedItem, setSelectedItem] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState('view');
  const [activeTab, setActiveTab] = useState('templates');

  const templateUsageStats = getTemplateUsageStats();

  const handleCreateTemplate = () => {
    setSelectedItem(null);
    setModalType('create-template');
    setIsModalOpen(true);
  };

  const handleScheduleMessage = () => {
    setSelectedItem(null);
    setModalType('schedule-message');
    setIsModalOpen(true);
  };

  const handleViewTemplate = (template) => {
    setSelectedItem(template);
    setModalType('view-template');
    setIsModalOpen(true);
  };

  const handleViewScheduled = (scheduled) => {
    setSelectedItem(scheduled);
    setModalType('view-scheduled');
    setIsModalOpen(true);
  };

  const getStatusColor = (status) => {
    const colors = {
      'Scheduled': 'bg-blue-100 text-blue-800',
      'Sent': 'bg-green-100 text-green-800',
      'Processing': 'bg-yellow-100 text-yellow-800',
      'Failed': 'bg-red-100 text-red-800',
      'Cancelled': 'bg-gray-100 text-gray-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getTypeIcon = (type) => {
    if (type === 'SMS') return <FiMessageCircle className="w-4 h-4 text-green-600" />;
    if (type === 'Email') return <FiMail className="w-4 h-4 text-blue-600" />;
    return (
      <div className="flex space-x-1">
        <FiMessageCircle className="w-4 h-4 text-green-600" />
        <FiMail className="w-4 h-4 text-blue-600" />
      </div>
    );
  };

  const templateColumns = [
    {
      key: 'templateName',
      label: 'Template Name',
      sortable: true,
      render: (value, row) => (
        <div>
          <div className="font-medium text-gray-900">{value}</div>
          <div className="text-sm text-gray-500">{row.category}</div>
        </div>
      )
    },
    {
      key: 'templateType',
      label: 'Type',
      render: (value) => (
        <div className="flex items-center space-x-2">
          {getTypeIcon(value)}
          <span className="text-sm">{value}</span>
        </div>
      )
    },
    {
      key: 'usageCount',
      label: 'Usage Count',
      sortable: true,
      render: (value) => (
        <div className="text-center">
          <div className="font-medium">{value}</div>
          <div className="text-xs text-gray-500">times used</div>
        </div>
      )
    },
    {
      key: 'lastUsed',
      label: 'Last Used',
      sortable: true,
      render: (value) => (
        <div>
          <div className="text-sm">{new Date(value).toLocaleDateString('en-GB')}</div>
          <div className="text-xs text-gray-500">{new Date(value).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}</div>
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

  const scheduledColumns = [
    {
      key: 'templateName',
      label: 'Template',
      sortable: true,
      render: (value, row) => (
        <div>
          <div className="font-medium text-gray-900">{value}</div>
          <div className="text-sm text-gray-500">{row.category}</div>
        </div>
      )
    },
    {
      key: 'messageType',
      label: 'Type',
      render: (value) => (
        <div className="flex items-center space-x-2">
          {getTypeIcon(value)}
          <span className="text-sm">{value}</span>
        </div>
      )
    },
    {
      key: 'recipientCount',
      label: 'Recipients',
      sortable: true,
      render: (value, row) => (
        <div className="text-center">
          <div className="font-medium">{value.toLocaleString()}</div>
          <div className="text-xs text-gray-500">{row.recipientType}</div>
        </div>
      )
    },
    {
      key: 'scheduledDate',
      label: 'Scheduled Time',
      sortable: true,
      render: (value) => (
        <div>
          <div className="text-sm font-medium">{new Date(value).toLocaleDateString('en-GB')}</div>
          <div className="text-xs text-gray-500">{new Date(value).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}</div>
        </div>
      )
    },
    {
      key: 'status',
      label: 'Status',
      render: (value) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(value)}`}>
          {value}
        </span>
      )
    },
    {
      key: 'estimatedCost',
      label: 'Cost (NPR)',
      sortable: true,
      render: (value) => (
        <div className="text-right font-medium">
          {value > 0 ? `₹${value.toFixed(2)}` : 'Free'}
        </div>
      )
    }
  ];

  const pieColors = ['#3B82F6', '#10B981', '#F59E0B'];

  const ItemModal = () => (
    <Modal 
      isOpen={isModalOpen} 
      onClose={() => setIsModalOpen(false)}
      title={
        modalType === 'create-template' ? 'Create New Template' :
        modalType === 'schedule-message' ? 'Schedule Message' :
        modalType === 'view-template' ? 'Template Details' :
        'Scheduled Message Details'
      }
      size="3xl"
    >
      {modalType === 'view-template' && selectedItem && (
        <div className="space-y-6">
          {/* Template Header */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-semibold text-gray-900">{selectedItem.templateName}</h3>
                <div className="flex items-center space-x-4 mt-2">
                  <span className="flex items-center space-x-2">
                    {getTypeIcon(selectedItem.templateType)}
                    <span className="text-sm font-medium">{selectedItem.templateType}</span>
                  </span>
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                    {selectedItem.category}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${selectedItem.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                    {selectedItem.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-blue-600">{selectedItem.usageCount}</div>
                <div className="text-sm text-gray-600">Times Used</div>
              </div>
            </div>
          </div>

          {/* Template Content */}
          <div className="bg-white rounded-lg border p-6">
            <h4 className="font-medium text-gray-900 mb-3">Subject</h4>
            <div className="bg-gray-50 rounded-lg p-3 mb-4">
              <div className="font-medium">{selectedItem.subject}</div>
            </div>
            
            <h4 className="font-medium text-gray-900 mb-3">Message Content</h4>
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="whitespace-pre-wrap text-gray-700">
                {selectedItem.content}
              </div>
            </div>
          </div>

          {/* Variables */}
          <div className="bg-white rounded-lg border p-6">
            <h4 className="font-medium text-gray-900 mb-3">Template Variables</h4>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {selectedItem.variables.map((variable, index) => (
                <span key={index} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                  {`{${variable}}`}
                </span>
              ))}
            </div>
          </div>

          {/* Template Meta */}
          <div className="bg-gray-50 rounded-lg p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <div className="text-sm text-gray-600">Created By:</div>
                <div className="font-medium">{selectedItem.createdBy}</div>
              </div>
              <div>
                <div className="text-sm text-gray-600">Created On:</div>
                <div className="font-medium">{new Date(selectedItem.createdAt).toLocaleDateString('en-GB')}</div>
              </div>
              <div>
                <div className="text-sm text-gray-600">Last Used:</div>
                <div className="font-medium">{new Date(selectedItem.lastUsed).toLocaleDateString('en-GB')}</div>
              </div>
              <div>
                <div className="text-sm text-gray-600">Usage Count:</div>
                <div className="font-medium">{selectedItem.usageCount} times</div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex space-x-3 pt-4 border-t">
            <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              <FiSend className="w-4 h-4" />
              <span>Use Template</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
              <FiEdit className="w-4 h-4" />
              <span>Edit</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700">
              <FiCopy className="w-4 h-4" />
              <span>Duplicate</span>
            </button>
          </div>
        </div>
      )}

      {modalType === 'view-scheduled' && selectedItem && (
        <div className="space-y-6">
          {/* Scheduled Message Header */}
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-6">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-semibold text-gray-900">{selectedItem.templateName}</h3>
                <div className="flex items-center space-x-4 mt-2">
                  <span className="flex items-center space-x-2">
                    {getTypeIcon(selectedItem.messageType)}
                    <span className="text-sm font-medium">{selectedItem.messageType}</span>
                  </span>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedItem.status)}`}>
                    {selectedItem.status}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-green-600">{selectedItem.recipientCount}</div>
                <div className="text-sm text-gray-600">Recipients</div>
              </div>
            </div>
          </div>

          {/* Schedule Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg border p-6">
              <h4 className="font-medium text-gray-900 mb-4">Schedule Information</h4>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Scheduled Date:</span>
                  <span className="font-medium">{new Date(selectedItem.scheduledDate).toLocaleDateString('en-GB')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Scheduled Time:</span>
                  <span className="font-medium">{new Date(selectedItem.scheduledDate).toLocaleTimeString('en-GB')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Created By:</span>
                  <span className="font-medium">{selectedItem.createdBy}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Priority:</span>
                  <span className={`font-medium ${selectedItem.priority === 'High' ? 'text-red-600' : selectedItem.priority === 'Medium' ? 'text-yellow-600' : 'text-green-600'}`}>
                    {selectedItem.priority}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg border p-6">
              <h4 className="font-medium text-gray-900 mb-4">Delivery Information</h4>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Recipient Type:</span>
                  <span className="font-medium">{selectedItem.recipientType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Recipients:</span>
                  <span className="font-medium">{selectedItem.recipientCount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Estimated Cost:</span>
                  <span className="font-medium">
                    {selectedItem.estimatedCost > 0 ? `NPR ${selectedItem.estimatedCost.toFixed(2)}` : 'Free'}
                  </span>
                </div>
                {selectedItem.deliveryStatus && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Delivery Status:</span>
                    <span className="font-medium text-green-600">{selectedItem.deliveryStatus}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex space-x-3 pt-4 border-t">
            {selectedItem.status === 'Scheduled' && (
              <>
                <button className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                  <FiPlay className="w-4 h-4" />
                  <span>Send Now</span>
                </button>
                <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                  <FiEdit className="w-4 h-4" />
                  <span>Edit Schedule</span>
                </button>
                <button className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700">
                  <FiPause className="w-4 h-4" />
                  <span>Cancel</span>
                </button>
              </>
            )}
            {selectedItem.status === 'Sent' && (
              <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                <FiBarChart className="w-4 h-4" />
                <span>View Analytics</span>
              </button>
            )}
          </div>
        </div>
      )}

      {(modalType === 'create-template' || modalType === 'schedule-message') && (
        <div className="space-y-6">
          <form className="space-y-4">
            {modalType === 'create-template' ? (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Template Name</label>
                    <input 
                      type="text" 
                      className="w-full border border-gray-300 rounded-lg px-3 py-2"
                      placeholder="Enter template name..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                    <select className="w-full border border-gray-300 rounded-lg px-3 py-2">
                      <option>Payment Reminders</option>
                      <option>Account Services</option>
                      <option>Loan Services</option>
                      <option>Marketing</option>
                      <option>Compliance</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Message Type</label>
                    <select className="w-full border border-gray-300 rounded-lg px-3 py-2">
                      <option>SMS</option>
                      <option>Email</option>
                      <option>Both</option>
                    </select>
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
                  <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                  <input 
                    type="text" 
                    className="w-full border border-gray-300 rounded-lg px-3 py-2"
                    placeholder="Enter message subject..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Message Content</label>
                  <textarea 
                    rows="6" 
                    className="w-full border border-gray-300 rounded-lg px-3 py-2"
                    placeholder="Enter message content... Use {variableName} for dynamic content"
                  ></textarea>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Variables</label>
                  <input 
                    type="text" 
                    className="w-full border border-gray-300 rounded-lg px-3 py-2"
                    placeholder="Enter comma-separated variable names (e.g., customerName, amount, dueDate)"
                  />
                </div>
              </>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Select Template</label>
                    <select className="w-full border border-gray-300 rounded-lg px-3 py-2">
                      <option>Select template...</option>
                      {templates.map(template => (
                        <option key={template.id} value={template.id}>
                          {template.templateName} ({template.templateType})
                        </option>
                      ))}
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
                    <label className="block text-sm font-medium text-gray-700 mb-2">Recipient Type</label>
                    <select className="w-full border border-gray-300 rounded-lg px-3 py-2">
                      <option>Customer Group</option>
                      <option>Individual</option>
                      <option>All Customers</option>
                      <option>Loan Borrowers</option>
                      <option>Savings Account Holders</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
                    <select className="w-full border border-gray-300 rounded-lg px-3 py-2">
                      <option>Medium</option>
                      <option>High</option>
                      <option>Low</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Schedule Date</label>
                    <input 
                      type="date" 
                      className="w-full border border-gray-300 rounded-lg px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Schedule Time</label>
                    <input 
                      type="time" 
                      className="w-full border border-gray-300 rounded-lg px-3 py-2"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Recipients</label>
                  <textarea 
                    rows="4" 
                    className="w-full border border-gray-300 rounded-lg px-3 py-2"
                    placeholder="Enter recipient details or select from customer groups..."
                  ></textarea>
                </div>
              </>
            )}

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
                {modalType === 'create-template' ? <FiSettings className="w-4 h-4" /> : <FiCalendar className="w-4 h-4" />}
                <span>{modalType === 'create-template' ? 'Create Template' : 'Schedule Message'}</span>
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
          <h1 className="text-2xl font-bold text-gray-900">SMS/Email Scheduler</h1>
          <p className="text-gray-600 mt-1">Manage message templates and schedule automated communications</p>
        </div>
        <div className="flex space-x-3">
          <ExportButtons data={activeTab === 'templates' ? templates : scheduledMessages} filename={`${activeTab}-data`} />
          <button 
            onClick={handleCreateTemplate}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <FiSettings className="w-4 h-4" />
            <span>New Template</span>
          </button>
          <button 
            onClick={handleScheduleMessage}
            className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <FiCalendar className="w-4 h-4" />
            <span>Schedule Message</span>
          </button>
        </div>
      </div>

      {/* Analytics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3">
            <FiSettings className="text-blue-600 w-8 h-8" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {templates.filter(t => t.isActive).length}
              </div>
              <div className="text-sm text-gray-600">Active Templates</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3">
            <FiCalendar className="text-green-600 w-8 h-8" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {scheduledMessages.filter(s => s.status === 'Scheduled').length}
              </div>
              <div className="text-sm text-gray-600">Scheduled Messages</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3">
            <FiTrendingUp className="text-purple-600 w-8 h-8" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {communicationAnalyticsData[communicationAnalyticsData.length - 1].deliveryRate.toFixed(1)}%
              </div>
              <div className="text-sm text-gray-600">Delivery Rate</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3">
            <FiDollarSign className="text-orange-600 w-8 h-8" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                ₹{scheduledMessages.reduce((sum, msg) => sum + msg.estimatedCost, 0).toFixed(2)}
              </div>
              <div className="text-sm text-gray-600">Monthly Cost</div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Communication Analytics */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-6">Communication Analytics</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={communicationAnalyticsData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="smssSent" stroke="#10B981" name="SMS Sent" strokeWidth={2} />
              <Line type="monotone" dataKey="emailsSent" stroke="#3B82F6" name="Emails Sent" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Template Usage */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-6">Template Usage Stats</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={templateUsageStats}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="sms" stackId="a" fill="#10B981" name="SMS Usage" />
              <Bar dataKey="email" stackId="a" fill="#3B82F6" name="Email Usage" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8 px-6">
            {[
              { id: 'templates', name: 'Message Templates', icon: FiSettings },
              { id: 'scheduled', name: 'Scheduled Messages', icon: FiCalendar }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2`}
              >
                <tab.icon className="w-4 h-4" />
                <span>{tab.name}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'templates' && (
            <DataTable
              columns={templateColumns}
              data={templates}
              searchable={true}
              onRowClick={handleViewTemplate}
              actions={(row) => [
                {
                  label: 'Use Template',
                  icon: FiSend,
                  onClick: (e) => {
                    e.stopPropagation();
                    console.log('Use template:', row);
                  }
                },
                {
                  label: 'Edit',
                  icon: FiEdit,
                  onClick: (e) => {
                    e.stopPropagation();
                    console.log('Edit template:', row);
                  }
                },
                {
                  label: 'Duplicate',
                  icon: FiCopy,
                  onClick: (e) => {
                    e.stopPropagation();
                    console.log('Duplicate template:', row);
                  }
                }
              ]}
            />
          )}

          {activeTab === 'scheduled' && (
            <DataTable
              columns={scheduledColumns}
              data={scheduledMessages}
              searchable={true}
              onRowClick={handleViewScheduled}
              actions={(row) => [
                {
                  label: 'View Details',
                  icon: FiEye,
                  onClick: (e) => {
                    e.stopPropagation();
                    handleViewScheduled(row);
                  }
                }
              ]}
            />
          )}
        </div>
      </div>

      <ItemModal />
    </div>
  );
};

export default SMSEmailScheduler;
