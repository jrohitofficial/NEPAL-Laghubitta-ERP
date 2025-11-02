import React, { useState } from 'react';
import { 
  FiShield,
  FiAlertTriangle,
  FiCheck,
  FiX,
  FiClock,
  FiEye,
  FiEdit3,
  FiRefreshCw,
  FiDownload,
  FiTrendingUp,
  FiTrendingDown,
  FiBarChart
} from 'react-icons/fi';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import DataTable from '../../components/common/DataTable';
import Modal from '../../components/common/Modal';
import ExportButtons from '../../components/common/ExportButtons';
import { complianceChecklistData, riskMatrixData, getComplianceScore, getRiskSummary } from '../../data/nrbComplianceData';

const ComplianceMonitoring = () => {
  const [checklistData, setChecklistData] = useState(complianceChecklistData);
  const [riskData, setRiskData] = useState(riskMatrixData);
  const [selectedItem, setSelectedItem] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState('view');
  const [activeTab, setActiveTab] = useState('checklist');

  const complianceScore = getComplianceScore();
  const riskSummary = getRiskSummary();

  const handleViewItem = (item) => {
    setSelectedItem(item);
    setModalType('view');
    setIsModalOpen(true);
  };

  const handleEditItem = (item) => {
    setSelectedItem(item);
    setModalType('edit');
    setIsModalOpen(true);
  };

  const getStatusColor = (status) => {
    const colors = {
      'Compliant': 'bg-green-100 text-green-800',
      'Partial': 'bg-yellow-100 text-yellow-800',
      'Non-Compliant': 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getRiskColor = (level) => {
    const colors = {
      'Low': 'bg-green-100 text-green-800',
      'Medium': 'bg-yellow-100 text-yellow-800',
      'High': 'bg-orange-100 text-orange-800',
      'Critical': 'bg-red-100 text-red-800'
    };
    return colors[level] || 'bg-gray-100 text-gray-800';
  };

  const pieColors = ['#10B981', '#F59E0B', '#EF4444'];
  const riskPieColors = ['#10B981', '#F59E0B', '#F97316', '#EF4444'];

  // Prepare compliance data for charts
  const complianceChartData = [
    { name: 'Compliant', value: complianceScore.compliant, color: '#10B981' },
    { name: 'Non-Compliant', value: complianceScore.nonCompliant, color: '#EF4444' }
  ];

  const riskChartData = [
    { name: 'Low', value: riskSummary.low, color: '#10B981' },
    { name: 'Medium', value: riskSummary.medium, color: '#F59E0B' },
    { name: 'High', value: riskSummary.high, color: '#F97316' },
    { name: 'Critical', value: riskSummary.critical, color: '#EF4444' }
  ];

  // Flatten checklist items for table
  const flattenedChecklist = checklistData.flatMap(category => 
    category.items.map(item => ({
      ...item,
      categoryName: category.category,
      categoryId: category.id
    }))
  );

  const checklistColumns = [
    {
      key: 'requirement',
      label: 'Compliance Requirement',
      sortable: true,
      render: (value, row) => (
        <div>
          <div className="font-medium text-gray-900">{value}</div>
          <div className="text-sm text-gray-500">{row.categoryName}</div>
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
      key: 'riskLevel',
      label: 'Risk Level',
      render: (value) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRiskColor(value)}`}>
          {value}
        </span>
      )
    },
    {
      key: 'responsibleDept',
      label: 'Responsible Dept',
      sortable: true
    },
    {
      key: 'lastCheck',
      label: 'Last Check',
      sortable: true,
      render: (value) => new Date(value).toLocaleDateString('en-GB')
    },
    {
      key: 'documentation',
      label: 'Documentation',
      render: (value) => (
        <div className="text-sm">
          {value.length} document{value.length !== 1 ? 's' : ''}
        </div>
      )
    }
  ];

  const riskColumns = [
    {
      key: 'category',
      label: 'Risk Category',
      sortable: true,
      render: (value, row) => (
        <div>
          <div className="font-medium text-gray-900">{value}</div>
          <div className="text-sm text-gray-500">{row.subcategory}</div>
        </div>
      )
    },
    {
      key: 'riskLevel',
      label: 'Risk Level',
      render: (value) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRiskColor(value)}`}>
          {value}
        </span>
      )
    },
    {
      key: 'likelihood',
      label: 'Likelihood',
      sortable: true
    },
    {
      key: 'impact',
      label: 'Impact',
      sortable: true
    },
    {
      key: 'riskScore',
      label: 'Score',
      sortable: true,
      render: (value) => (
        <div className="text-center">
          <span className="font-bold">{value}</span>
        </div>
      )
    },
    {
      key: 'owner',
      label: 'Owner',
      sortable: true
    },
    {
      key: 'nextReview',
      label: 'Next Review',
      sortable: true,
      render: (value) => new Date(value).toLocaleDateString('en-GB')
    }
  ];

  const ComplianceModal = () => (
    <Modal 
      isOpen={isModalOpen} 
      onClose={() => setIsModalOpen(false)}
      title={modalType === 'view' ? 'Compliance Item Details' : 'Edit Compliance Item'}
      size="3xl"
    >
      {selectedItem && modalType === 'view' && (
        <div className="space-y-6">
          {/* Item Header */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-semibold text-gray-900">{selectedItem.requirement}</h3>
                <p className="text-gray-600 mt-1">{selectedItem.categoryName}</p>
                <div className="flex items-center space-x-4 mt-3">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedItem.status)}`}>
                    {selectedItem.status}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getRiskColor(selectedItem.riskLevel)}`}>
                    {selectedItem.riskLevel} Risk
                  </span>
                </div>
              </div>
              <div className="text-right">
                <div className={`text-2xl font-bold ${
                  selectedItem.status === 'Compliant' ? 'text-green-600' : 
                  selectedItem.status === 'Partial' ? 'text-yellow-600' : 'text-red-600'
                }`}>
                  {selectedItem.status === 'Compliant' ? '✓' : 
                   selectedItem.status === 'Partial' ? '⚠' : '✗'}
                </div>
                <div className="text-sm text-gray-600">Status</div>
              </div>
            </div>
          </div>

          {/* Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg border p-6">
              <h4 className="font-medium text-gray-900 mb-4">Compliance Details</h4>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Requirement ID:</span>
                  <span className="font-medium">{selectedItem.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Responsible Department:</span>
                  <span className="font-medium">{selectedItem.responsibleDept}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Last Check Date:</span>
                  <span className="font-medium">{new Date(selectedItem.lastCheck).toLocaleDateString('en-GB')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Risk Level:</span>
                  <span className={`font-medium ${
                    selectedItem.riskLevel === 'Low' ? 'text-green-600' :
                    selectedItem.riskLevel === 'Medium' ? 'text-yellow-600' : 'text-red-600'
                  }`}>
                    {selectedItem.riskLevel}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg border p-6">
              <h4 className="font-medium text-gray-900 mb-4">Required Documentation</h4>
              <div className="space-y-2">
                {selectedItem.documentation?.map((doc, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <FiCheck className="w-4 h-4 text-green-600" />
                    <span className="text-sm">{doc}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="bg-gray-50 rounded-lg p-6">
            <h4 className="font-medium text-gray-900 mb-4">Available Actions</h4>
            <div className="flex space-x-3">
              <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                <FiRefreshCw className="w-4 h-4" />
                <span>Update Status</span>
              </button>
              <button className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">
                <FiDownload className="w-4 h-4" />
                <span>Download Report</span>
              </button>
              <button className="flex items-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700">
                <FiEdit3 className="w-4 h-4" />
                <span>Edit Details</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {modalType === 'edit' && (
        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Status
              </label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                <option value="Compliant">Compliant</option>
                <option value="Partial">Partial</option>
                <option value="Non-Compliant">Non-Compliant</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Risk Level
              </label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Critical">Critical</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Responsible Department
              </label>
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                defaultValue={selectedItem?.responsibleDept || ''}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Last Check Date
              </label>
              <input
                type="date"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                defaultValue={selectedItem?.lastCheck || ''}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Notes
            </label>
            <textarea
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter compliance notes..."
            ></textarea>
          </div>

          <div className="flex justify-end space-x-3">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700"
            >
              Update Compliance Item
            </button>
          </div>
        </form>
      )}
    </Modal>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Compliance Monitoring</h1>
          <p className="text-gray-600 mt-1">Monitor and track regulatory compliance status</p>
        </div>
        <div className="flex space-x-3">
          <ExportButtons data={activeTab === 'checklist' ? flattenedChecklist : riskData} filename={`${activeTab}-data`} />
          <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <FiRefreshCw className="w-4 h-4" />
            <span>Refresh Data</span>
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3">
            <FiShield className="text-blue-600 w-8 h-8" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {complianceScore.score}%
              </div>
              <div className="text-sm text-gray-600">Compliance Score</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3">
            <FiCheck className="text-green-600 w-8 h-8" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {complianceScore.compliant}
              </div>
              <div className="text-sm text-gray-600">Compliant Items</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3">
            <FiAlertTriangle className="text-red-600 w-8 h-8" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {riskSummary.critical + riskSummary.high}
              </div>
              <div className="text-sm text-gray-600">High Risks</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3">
            <FiBarChart className="text-purple-600 w-8 h-8" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {riskSummary.total}
              </div>
              <div className="text-sm text-gray-600">Total Risks</div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Compliance Status Chart */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-medium text-gray-900">Compliance Status</h3>
            <FiShield className="text-gray-400 w-5 h-5" />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={complianceChartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({name, value, percent}) => `${name}: ${value} (${(percent * 100).toFixed(0)}%)`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {complianceChartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Risk Distribution Chart */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-medium text-gray-900">Risk Distribution</h3>
            <FiAlertTriangle className="text-gray-400 w-5 h-5" />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={riskChartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#8884d8">
                {riskChartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8 px-6">
            {[
              { id: 'checklist', name: 'Compliance Checklist', icon: FiCheck },
              { id: 'risks', name: 'Risk Matrix', icon: FiAlertTriangle }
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
          {activeTab === 'checklist' && (
            <DataTable
              columns={checklistColumns}
              data={flattenedChecklist}
              searchable={true}
              onRowClick={handleViewItem}
              actions={(row) => [
                {
                  label: 'View',
                  icon: FiEye,
                  onClick: (e) => {
                    e.stopPropagation();
                    handleViewItem(row);
                  }
                },
                {
                  label: 'Edit',
                  icon: FiEdit3,
                  onClick: (e) => {
                    e.stopPropagation();
                    handleEditItem(row);
                  }
                }
              ]}
            />
          )}

          {activeTab === 'risks' && (
            <DataTable
              columns={riskColumns}
              data={riskData}
              searchable={true}
              onRowClick={handleViewItem}
              actions={(row) => [
                {
                  label: 'View',
                  icon: FiEye,
                  onClick: (e) => {
                    e.stopPropagation();
                    handleViewItem(row);
                  }
                },
                {
                  label: 'Edit',
                  icon: FiEdit3,
                  onClick: (e) => {
                    e.stopPropagation();
                    handleEditItem(row);
                  }
                }
              ]}
            />
          )}
        </div>
      </div>

      <ComplianceModal />
    </div>
  );
};

export default ComplianceMonitoring;
