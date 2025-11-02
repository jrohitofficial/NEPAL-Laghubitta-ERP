import React, { useState } from 'react';
import { 
  FiFileText,
  FiCheck,
  FiX,
  FiClock,
  FiEye,
  FiUpload,
  FiDownload,
  FiRefreshCw,
  FiAlertTriangle,
  FiTrendingUp,
  FiUsers,
  FiShield,
  FiZap
} from 'react-icons/fi';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import DataTable from '../../components/common/DataTable';
import Modal from '../../components/common/Modal';
import ExportButtons from '../../components/common/ExportButtons';
import { documentVerificationData, auditTrailData, getVerificationSummary } from '../../data/nrbComplianceData';

const DocumentVerification = () => {
  const [verificationData, setVerificationData] = useState(documentVerificationData);
  const [auditData, setAuditData] = useState(auditTrailData);
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState('view');
  const [activeTab, setActiveTab] = useState('overview');

  const verificationSummary = getVerificationSummary();

  const handleViewDocument = (doc) => {
    setSelectedDoc(doc);
    setModalType('view');
    setIsModalOpen(true);
  };

  const getVerificationColor = (rate) => {
    if (rate >= 95) return 'text-green-600';
    if (rate >= 85) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getStatusColor = (status) => {
    const colors = {
      'Success': 'bg-green-100 text-green-800',
      'Alert Generated': 'bg-yellow-100 text-yellow-800',
      'Failed': 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getRiskLevelColor = (level) => {
    const colors = {
      'Low': 'bg-green-100 text-green-800',
      'Medium': 'bg-yellow-100 text-yellow-800',
      'High': 'bg-red-100 text-red-800'
    };
    return colors[level] || 'bg-gray-100 text-gray-800';
  };

  // Prepare chart data
  const verificationTrendData = [
    { month: 'Jul', verified: 185, pending: 25, rejected: 8 },
    { month: 'Aug', verified: 220, pending: 35, rejected: 12 },
    { month: 'Sep', verified: 268, pending: 28, rejected: 15 },
    { month: 'Oct', verified: 295, pending: 42, rejected: 18 }
  ];

  const automationLevelData = verificationData.map(doc => ({
    name: doc.documentType,
    automation: doc.automationLevel,
    manual: 100 - doc.automationLevel
  }));

  const pieColors = ['#10B981', '#F59E0B', '#EF4444'];

  const verificationColumns = [
    {
      key: 'documentType',
      label: 'Document Type',
      sortable: true
    },
    {
      key: 'totalDocuments',
      label: 'Total',
      sortable: true,
      render: (value) => value.toLocaleString()
    },
    {
      key: 'verified',
      label: 'Verified',
      sortable: true,
      render: (value) => (
        <div className="flex items-center space-x-2">
          <FiCheck className="w-4 h-4 text-green-600" />
          <span>{value.toLocaleString()}</span>
        </div>
      )
    },
    {
      key: 'pending',
      label: 'Pending',
      sortable: true,
      render: (value) => (
        <div className="flex items-center space-x-2">
          <FiClock className="w-4 h-4 text-yellow-600" />
          <span>{value.toLocaleString()}</span>
        </div>
      )
    },
    {
      key: 'rejected',
      label: 'Rejected',
      sortable: true,
      render: (value) => (
        <div className="flex items-center space-x-2">
          <FiX className="w-4 h-4 text-red-600" />
          <span>{value.toLocaleString()}</span>
        </div>
      )
    },
    {
      key: 'verificationRate',
      label: 'Success Rate',
      sortable: true,
      render: (value) => (
        <div className={`font-medium ${getVerificationColor(value)}`}>
          {value.toFixed(1)}%
        </div>
      )
    },
    {
      key: 'avgProcessingTime',
      label: 'Avg Time (days)',
      sortable: true,
      render: (value) => value.toFixed(1)
    },
    {
      key: 'automationLevel',
      label: 'Automation',
      render: (value) => (
        <div className="flex items-center space-x-2">
          <div className="flex-1 bg-gray-200 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${value}%` }}
            ></div>
          </div>
          <span className="text-sm font-medium text-gray-600">{value}%</span>
        </div>
      )
    }
  ];

  const auditColumns = [
    {
      key: 'timestamp',
      label: 'Timestamp',
      sortable: true,
      render: (value) => (
        <div>
          <div className="font-medium">{new Date(value).toLocaleDateString('en-GB')}</div>
          <div className="text-sm text-gray-500">{new Date(value).toLocaleTimeString('en-GB')}</div>
        </div>
      )
    },
    {
      key: 'userName',
      label: 'User',
      sortable: true,
      render: (value, row) => (
        <div>
          <div className="font-medium text-gray-900">{value}</div>
          <div className="text-sm text-gray-500">{row.userId}</div>
        </div>
      )
    },
    {
      key: 'action',
      label: 'Action',
      sortable: true
    },
    {
      key: 'module',
      label: 'Module',
      sortable: true
    },
    {
      key: 'riskLevel',
      label: 'Risk Level',
      render: (value) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRiskLevelColor(value)}`}>
          {value}
        </span>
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
    }
  ];

  const DocumentModal = () => (
    <Modal 
      isOpen={isModalOpen} 
      onClose={() => setIsModalOpen(false)}
      title="Document Verification Details"
      size="3xl"
    >
      {selectedDoc && (
        <div className="space-y-6">
          {/* Document Header */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-semibold text-gray-900">{selectedDoc.documentType}</h3>
                <p className="text-gray-600 mt-1">Document verification analytics and metrics</p>
                <div className="flex items-center space-x-4 mt-3">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    selectedDoc.verificationRate >= 95 ? 'bg-green-100 text-green-800' :
                    selectedDoc.verificationRate >= 85 ? 'bg-yellow-100 text-yellow-800' : 
                    'bg-red-100 text-red-800'
                  }`}>
                    {selectedDoc.verificationRate.toFixed(1)}% Success Rate
                  </span>
                  <span className="text-sm text-gray-600">
                    Updated: {new Date(selectedDoc.lastUpdate).toLocaleDateString('en-GB')}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-blue-600">
                  {selectedDoc.totalDocuments.toLocaleString()}
                </div>
                <div className="text-sm text-gray-600">Total Documents</div>
              </div>
            </div>
          </div>

          {/* Verification Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-white rounded-lg border p-4">
              <div className="flex items-center space-x-3">
                <FiCheck className="text-green-600 w-6 h-6" />
                <div>
                  <div className="text-lg font-semibold">{selectedDoc.verified.toLocaleString()}</div>
                  <div className="text-sm text-gray-600">Verified</div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg border p-4">
              <div className="flex items-center space-x-3">
                <FiClock className="text-yellow-600 w-6 h-6" />
                <div>
                  <div className="text-lg font-semibold">{selectedDoc.pending.toLocaleString()}</div>
                  <div className="text-sm text-gray-600">Pending</div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg border p-4">
              <div className="flex items-center space-x-3">
                <FiX className="text-red-600 w-6 h-6" />
                <div>
                  <div className="text-lg font-semibold">{selectedDoc.rejected.toLocaleString()}</div>
                  <div className="text-sm text-gray-600">Rejected</div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg border p-4">
              <div className="flex items-center space-x-3">
                <FiAlertTriangle className="text-orange-600 w-6 h-6" />
                <div>
                  <div className="text-lg font-semibold">{selectedDoc.riskFlags}</div>
                  <div className="text-sm text-gray-600">Risk Flags</div>
                </div>
              </div>
            </div>
          </div>

          {/* Processing Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg border p-6">
              <h4 className="font-medium text-gray-900 mb-4">Processing Metrics</h4>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Avg Processing Time:</span>
                  <span className="font-medium">{selectedDoc.avgProcessingTime} days</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Automation Level:</span>
                  <span className="font-medium">{selectedDoc.automationLevel}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Risk Flags Rate:</span>
                  <span className="font-medium">
                    {((selectedDoc.riskFlags / selectedDoc.totalDocuments) * 100).toFixed(2)}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Success Rate:</span>
                  <span className={`font-medium ${getVerificationColor(selectedDoc.verificationRate)}`}>
                    {selectedDoc.verificationRate.toFixed(1)}%
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg border p-6">
              <h4 className="font-medium text-gray-900 mb-4">Document Status Distribution</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-sm">Verified</span>
                  </div>
                  <span className="text-sm font-medium">
                    {((selectedDoc.verified / selectedDoc.totalDocuments) * 100).toFixed(1)}%
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <span className="text-sm">Pending</span>
                  </div>
                  <span className="text-sm font-medium">
                    {((selectedDoc.pending / selectedDoc.totalDocuments) * 100).toFixed(1)}%
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <span className="text-sm">Rejected</span>
                  </div>
                  <span className="text-sm font-medium">
                    {((selectedDoc.rejected / selectedDoc.totalDocuments) * 100).toFixed(1)}%
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="bg-gray-50 rounded-lg p-6">
            <h4 className="font-medium text-gray-900 mb-4">Available Actions</h4>
            <div className="flex flex-wrap gap-3">
              <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                <FiEye className="w-4 h-4" />
                <span>View Pending</span>
              </button>
              <button className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">
                <FiUpload className="w-4 h-4" />
                <span>Bulk Upload</span>
              </button>
              <button className="flex items-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700">
                <FiDownload className="w-4 h-4" />
                <span>Export Report</span>
              </button>
              <button className="flex items-center space-x-2 px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700">
                <FiRefreshCw className="w-4 h-4" />
                <span>Refresh Status</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Document Verification</h1>
          <p className="text-gray-600 mt-1">Monitor and track document verification processes</p>
        </div>
        <div className="flex space-x-3">
          <ExportButtons data={activeTab === 'overview' ? verificationData : auditData} filename={`verification-${activeTab}`} />
          <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <FiRefreshCw className="w-4 h-4" />
            <span>Sync Verification Status</span>
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3">
            <FiFileText className="text-blue-600 w-8 h-8" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {verificationSummary.total.toLocaleString()}
              </div>
              <div className="text-sm text-gray-600">Total Documents</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3">
            <FiCheck className="text-green-600 w-8 h-8" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {verificationSummary.verified.toLocaleString()}
              </div>
              <div className="text-sm text-gray-600">Verified</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3">
            <FiClock className="text-yellow-600 w-8 h-8" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {verificationSummary.pending.toLocaleString()}
              </div>
              <div className="text-sm text-gray-600">Pending</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3">
            <FiTrendingUp className="text-purple-600 w-8 h-8" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {verificationSummary.verificationRate}%
              </div>
              <div className="text-sm text-gray-600">Success Rate</div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Verification Trend */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-medium text-gray-900">Verification Trend</h3>
            <FiTrendingUp className="text-gray-400 w-5 h-5" />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={verificationTrendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="verified" stroke="#10B981" name="Verified" strokeWidth={2} />
              <Line type="monotone" dataKey="pending" stroke="#F59E0B" name="Pending" strokeWidth={2} />
              <Line type="monotone" dataKey="rejected" stroke="#EF4444" name="Rejected" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Automation Levels */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-medium text-gray-900">Automation Levels</h3>
            <FiZap className="text-gray-400 w-5 h-5" />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={automationLevelData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="automation" stackId="a" fill="#3B82F6" name="Automated" />
              <Bar dataKey="manual" stackId="a" fill="#94A3B8" name="Manual" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8 px-6">
            {[
              { id: 'overview', name: 'Verification Overview', icon: FiFileText },
              { id: 'audit', name: 'Audit Trail', icon: FiShield }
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
          {activeTab === 'overview' && (
            <DataTable
              columns={verificationColumns}
              data={verificationData}
              searchable={true}
              onRowClick={handleViewDocument}
              actions={(row) => [
                {
                  label: 'View Details',
                  icon: FiEye,
                  onClick: (e) => {
                    e.stopPropagation();
                    handleViewDocument(row);
                  }
                }
              ]}
            />
          )}

          {activeTab === 'audit' && (
            <DataTable
              columns={auditColumns}
              data={auditData}
              searchable={true}
              actions={(row) => [
                {
                  label: 'View Details',
                  icon: FiEye,
                  onClick: () => console.log('View audit details:', row)
                }
              ]}
            />
          )}
        </div>
      </div>

      <DocumentModal />
    </div>
  );
};

export default DocumentVerification;
