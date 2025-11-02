import React, { useState } from 'react';
import { 
  FiMessageSquare,
  FiSend,
  FiUsers,
  FiClock,
  FiPaperclip,
  FiSearch,
  FiFilter,
  FiEdit3,
  FiTrash2,
  FiCornerUpLeft,
  FiArrowRight,
  FiStar,
  FiCheck,
  FiCheckCircle,
  FiAlertCircle,
  FiUser,
  FiCalendar
} from 'react-icons/fi';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import DataTable from '../../components/common/DataTable';
import Modal from '../../components/common/Modal';
import ExportButtons from '../../components/common/ExportButtons';
import { messagesData, getMessagesByCategory, getCommunicationSummary } from '../../data/communicationData';

const InternalMessaging = () => {
  const [messages, setMessages] = useState(messagesData);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState('view');
  const [activeTab, setActiveTab] = useState('inbox');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPriority, setFilterPriority] = useState('All');

  const communicationSummary = getCommunicationSummary();
  const messagesByCategory = getMessagesByCategory();

  const handleComposeMessage = () => {
    setSelectedMessage(null);
    setModalType('compose');
    setIsModalOpen(true);
  };

  const handleViewMessage = (message) => {
    setSelectedMessage(message);
    setModalType('view');
    setIsModalOpen(true);
    
    // Mark as read
    if (!message.isRead) {
      setMessages(prev => prev.map(msg => 
        msg.id === message.id ? { ...msg, isRead: true, status: 'Read' } : msg
      ));
    }
  };

  const handleReplyMessage = (message) => {
    setSelectedMessage(message);
    setModalType('reply');
    setIsModalOpen(true);
  };

  const getPriorityColor = (priority) => {
    const colors = {
      'High': 'text-red-600 bg-red-50',
      'Medium': 'text-yellow-600 bg-yellow-50',
      'Low': 'text-green-600 bg-green-50'
    };
    return colors[priority] || 'text-gray-600 bg-gray-50';
  };

  const getStatusIcon = (message) => {
    if (message.status === 'Read') return <FiCheckCircle className="w-4 h-4 text-blue-600" />;
    if (message.status === 'Sent') return <FiCheck className="w-4 h-4 text-gray-600" />;
    return <FiClock className="w-4 h-4 text-yellow-600" />;
  };

  // Filter and search messages
  const filteredMessages = messages.filter(message => {
    const matchesSearch = message.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         message.senderName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         message.message.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPriority = filterPriority === 'All' || message.priority === filterPriority;
    return matchesSearch && matchesPriority;
  });

  const pieColors = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

  const messageColumns = [
    {
      key: 'status',
      label: '',
      render: (value, row) => (
        <div className="flex items-center space-x-2">
          {getStatusIcon(row)}
          {!row.isRead && <div className="w-2 h-2 bg-blue-500 rounded-full"></div>}
        </div>
      )
    },
    {
      key: 'senderName',
      label: 'From',
      sortable: true,
      render: (value, row) => (
        <div>
          <div className="font-medium text-gray-900">{value}</div>
          <div className="text-sm text-gray-500">{row.senderRole}</div>
        </div>
      )
    },
    {
      key: 'subject',
      label: 'Subject',
      sortable: true,
      render: (value, row) => (
        <div className={`${!row.isRead ? 'font-semibold' : ''}`}>
          <div className="truncate max-w-xs">{value}</div>
          <div className="text-sm text-gray-500 truncate max-w-xs">{row.message.substring(0, 60)}...</div>
        </div>
      )
    },
    {
      key: 'category',
      label: 'Category',
      render: (value) => (
        <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
          {value}
        </span>
      )
    },
    {
      key: 'priority',
      label: 'Priority',
      render: (value) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(value)}`}>
          {value}
        </span>
      )
    },
    {
      key: 'timestamp',
      label: 'Time',
      sortable: true,
      render: (value) => (
        <div>
          <div className="text-sm">{new Date(value).toLocaleDateString('en-GB')}</div>
          <div className="text-xs text-gray-500">{new Date(value).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}</div>
        </div>
      )
    },
    {
      key: 'attachments',
      label: 'Attachments',
      render: (value) => (
        value.length > 0 && <FiPaperclip className="w-4 h-4 text-gray-500" />
      )
    }
  ];

  const MessageModal = () => (
    <Modal 
      isOpen={isModalOpen} 
      onClose={() => setIsModalOpen(false)}
      title={
        modalType === 'compose' ? 'Compose Message' :
        modalType === 'reply' ? 'Reply Message' : 
        'Message Details'
      }
      size="3xl"
    >
      {modalType === 'view' && selectedMessage && (
        <div className="space-y-6">
          {/* Message Header */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6">
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-gray-900">{selectedMessage.subject}</h3>
                <div className="flex items-center space-x-4 mt-2">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getPriorityColor(selectedMessage.priority)}`}>
                    {selectedMessage.priority} Priority
                  </span>
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                    {selectedMessage.category}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-600">
                  {new Date(selectedMessage.timestamp).toLocaleString('en-GB')}
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <div className="text-sm text-gray-600">From:</div>
                <div className="font-medium">{selectedMessage.senderName}</div>
                <div className="text-sm text-gray-500">{selectedMessage.senderRole}</div>
              </div>
              <div>
                <div className="text-sm text-gray-600">To:</div>
                <div className="font-medium">{selectedMessage.receiverName}</div>
                <div className="text-sm text-gray-500">{selectedMessage.receiverRole}</div>
              </div>
            </div>
          </div>

          {/* Message Content */}
          <div className="bg-white rounded-lg border p-6">
            <div className="prose max-w-none">
              <div className="whitespace-pre-wrap text-gray-700">
                {selectedMessage.message}
              </div>
            </div>
          </div>

          {/* Attachments */}
          {selectedMessage.attachments && selectedMessage.attachments.length > 0 && (
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-medium text-gray-900 mb-3">Attachments ({selectedMessage.attachments.length})</h4>
              <div className="space-y-2">
                {selectedMessage.attachments.map((attachment, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 bg-white rounded border">
                    <FiPaperclip className="w-5 h-5 text-gray-500" />
                    <div className="flex-1">
                      <div className="font-medium text-sm">{attachment}</div>
                      <div className="text-xs text-gray-500">PDF Document</div>
                    </div>
                    <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                      Download
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex space-x-3 pt-4 border-t">
            <button 
              onClick={() => handleReplyMessage(selectedMessage)}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <FiCornerUpLeft className="w-4 h-4" />
              <span>Reply</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700">
              <FiArrowRight className="w-4 h-4" />
              <span>Forward</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700">
              <FiStar className="w-4 h-4" />
              <span>Star</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700">
              <FiTrash2 className="w-4 h-4" />
              <span>Delete</span>
            </button>
          </div>
        </div>
      )}

      {(modalType === 'compose' || modalType === 'reply') && (
        <div className="space-y-6">
          <form className="space-y-4">
            {modalType === 'reply' && selectedMessage && (
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="text-sm text-gray-600">Replying to:</div>
                <div className="font-medium">{selectedMessage.subject}</div>
                <div className="text-sm text-gray-500">From: {selectedMessage.senderName}</div>
              </div>
            )}
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">To</label>
                <select className="w-full border border-gray-300 rounded-lg px-3 py-2">
                  <option>Select recipient...</option>
                  <option>All Staff</option>
                  <option>Branch Managers</option>
                  <option>Loan Officers</option>
                  <option>Tellers</option>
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

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
              <input 
                type="text" 
                className="w-full border border-gray-300 rounded-lg px-3 py-2"
                placeholder="Enter message subject..."
                defaultValue={modalType === 'reply' && selectedMessage ? `Re: ${selectedMessage.subject}` : ''}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <select className="w-full border border-gray-300 rounded-lg px-3 py-2">
                <option>Select category...</option>
                <option>Loan Processing</option>
                <option>Compliance</option>
                <option>Operations</option>
                <option>Customer Service</option>
                <option>Administration</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
              <textarea 
                rows="6" 
                className="w-full border border-gray-300 rounded-lg px-3 py-2"
                placeholder="Type your message here..."
              ></textarea>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Attachments</label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
                <div className="text-center">
                  <FiPaperclip className="mx-auto h-8 w-8 text-gray-400" />
                  <div className="mt-2">
                    <button type="button" className="text-blue-600 hover:text-blue-700">
                      Click to upload files
                    </button>
                    <p className="text-sm text-gray-500">or drag and drop</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-3">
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
                <FiSend className="w-4 h-4" />
                <span>Send Message</span>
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
          <h1 className="text-2xl font-bold text-gray-900">Internal Messaging</h1>
          <p className="text-gray-600 mt-1">Communicate with team members and manage internal messages</p>
        </div>
        <div className="flex space-x-3">
          <ExportButtons data={filteredMessages} filename="internal-messages" />
          <button 
            onClick={handleComposeMessage}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <FiEdit3 className="w-4 h-4" />
            <span>Compose Message</span>
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3">
            <FiMessageSquare className="text-blue-600 w-8 h-8" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {communicationSummary.totalMessages}
              </div>
              <div className="text-sm text-gray-600">Total Messages</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3">
            <FiAlertCircle className="text-orange-600 w-8 h-8" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {communicationSummary.unreadMessages}
              </div>
              <div className="text-sm text-gray-600">Unread Messages</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3">
            <FiUsers className="text-green-600 w-8 h-8" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {communicationSummary.highPriorityMessages}
              </div>
              <div className="text-sm text-gray-600">High Priority</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3">
            <FiClock className="text-purple-600 w-8 h-8" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {messages.filter(msg => new Date(msg.timestamp).toDateString() === new Date().toDateString()).length}
              </div>
              <div className="text-sm text-gray-600">Today's Messages</div>
            </div>
          </div>
        </div>
      </div>

      {/* Messages by Category Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-6">Messages by Category</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={messagesByCategory}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {messagesByCategory.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={pieColors[index % pieColors.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-6">Quick Actions</h3>
          <div className="space-y-4">
            <button 
              onClick={handleComposeMessage}
              className="w-full flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 text-left"
            >
              <FiEdit3 className="w-6 h-6 text-blue-600" />
              <div>
                <div className="font-medium">Compose New Message</div>
                <div className="text-sm text-gray-500">Send a message to team members</div>
              </div>
            </button>
            
            <button className="w-full flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 text-left">
              <FiUsers className="w-6 h-6 text-green-600" />
              <div>
                <div className="font-medium">Broadcast Message</div>
                <div className="text-sm text-gray-500">Send to multiple recipients</div>
              </div>
            </button>
            
            <button className="w-full flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 text-left">
              <FiCalendar className="w-6 h-6 text-purple-600" />
              <div>
                <div className="font-medium">Schedule Message</div>
                <div className="text-sm text-gray-500">Schedule for later delivery</div>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search messages..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            
            <div className="flex items-center space-x-2">
              <FiFilter className="text-gray-400" />
              <select
                value={filterPriority}
                onChange={(e) => setFilterPriority(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option>All Priorities</option>
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>
            </div>
          </div>

          <div className="text-sm text-gray-600">
            Showing {filteredMessages.length} of {messages.length} messages
          </div>
        </div>

        <DataTable
          columns={messageColumns}
          data={filteredMessages}
          searchable={false}
          onRowClick={handleViewMessage}
          actions={(row) => [
            {
              label: 'Reply',
              icon: FiCornerUpLeft,
              onClick: (e) => {
                e.stopPropagation();
                handleReplyMessage(row);
              }
            },
            {
              label: 'Forward',
              icon: FiArrowRight,
              onClick: (e) => {
                e.stopPropagation();
                console.log('Forward message:', row);
              }
            }
          ]}
        />
      </div>

      <MessageModal />
    </div>
  );
};

export default InternalMessaging;
