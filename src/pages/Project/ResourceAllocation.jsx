import React, { useState } from 'react';
import { 
  FiUsers, 
  FiCpu, 
  FiTruck,
  FiBarChart,
  FiPieChart,
  FiTrendingUp,
  FiAlertTriangle,
  FiEdit3,
  FiPlus,
  FiSettings
} from 'react-icons/fi';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, LineChart, Line } from 'recharts';
import DataTable from '../../components/common/DataTable';
import Modal from '../../components/common/Modal';
import ExportButtons from '../../components/common/ExportButtons';
import { resourceAllocationData, getResourceUtilizationSummary } from '../../data/projectBudgetData';

const ResourceAllocation = () => {
  const [resources, setResources] = useState(resourceAllocationData);
  const [selectedResource, setSelectedResource] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState('view');
  const [activeTab, setActiveTab] = useState('overview');

  const resourceSummary = getResourceUtilizationSummary();
  const totalMonthlyBudget = resources.reduce((sum, res) => sum + res.monthlyBudget, 0);
  const avgUtilization = resources.reduce((sum, res) => sum + res.utilization, 0) / resources.length;

  const handleEditResource = (resource) => {
    setSelectedResource(resource);
    setModalType('edit');
    setIsModalOpen(true);
  };

  const handleViewResource = (resource) => {
    setSelectedResource(resource);
    setModalType('view');
    setIsModalOpen(true);
  };

  const handleAddResource = () => {
    setSelectedResource(null);
    setModalType('add');
    setIsModalOpen(true);
  };

  const getUtilizationColor = (utilization) => {
    if (utilization >= 80) return 'text-red-600 bg-red-100';
    if (utilization >= 60) return 'text-yellow-600 bg-yellow-100';
    return 'text-green-600 bg-green-100';
  };

  const getEfficiencyIcon = (efficiency) => {
    switch (efficiency) {
      case 'High': return <FiTrendingUp className="w-4 h-4 text-green-600" />;
      case 'Medium': return <FiBarChart className="w-4 h-4 text-yellow-600" />;
      case 'Low': return <FiAlertTriangle className="w-4 h-4 text-red-600" />;
      default: return <FiBarChart className="w-4 h-4 text-gray-600" />;
    }
  };

  const pieColors = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

  const columns = [
    {
      key: 'resourceName',
      label: 'Resource',
      sortable: true,
      render: (value, row) => (
        <div>
          <div className="font-medium text-gray-900">{value}</div>
          <div className="text-sm text-gray-500">{row.resourceType}</div>
        </div>
      )
    },
    {
      key: 'utilization',
      label: 'Utilization',
      render: (value, row) => (
        <div className="flex items-center space-x-2">
          <div className="flex-1 bg-gray-200 rounded-full h-2">
            <div 
              className={`h-2 rounded-full transition-all duration-300 ${
                value >= 80 ? 'bg-red-500' : value >= 60 ? 'bg-yellow-500' : 'bg-green-500'
              }`}
              style={{ width: `${Math.min(value, 100)}%` }}
            ></div>
          </div>
          <span className="text-sm font-medium text-gray-600">{value}%</span>
        </div>
      )
    },
    {
      key: 'allocated',
      label: 'Allocated/Total',
      render: (value, row) => (
        <div>
          <div className="font-medium">{value} / {row.totalAvailable}</div>
          <div className="text-sm text-gray-500">
            {row.totalAvailable - value} available
          </div>
        </div>
      )
    },
    {
      key: 'monthlyBudget',
      label: 'Monthly Budget',
      sortable: true,
      render: (value) => `NPR ${(value / 1000).toFixed(0)}K`
    },
    {
      key: 'costPerUnit',
      label: 'Cost/Unit',
      sortable: true,
      render: (value) => `NPR ${(value / 1000).toFixed(0)}K`
    },
    {
      key: 'projects',
      label: 'Projects',
      render: (value) => (
        <div className="text-sm">
          {value.length} project{value.length !== 1 ? 's' : ''}
        </div>
      )
    }
  ];

  const ResourceModal = () => (
    <Modal 
      isOpen={isModalOpen} 
      onClose={() => setIsModalOpen(false)}
      title={modalType === 'add' ? 'Add Resource' : 
             modalType === 'edit' ? 'Edit Resource' : 
             'Resource Details'}
      size="4xl"
    >
      {selectedResource && modalType === 'view' && (
        <div className="space-y-6">
          {/* Resource Header */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-semibold text-gray-900">{selectedResource.resourceName}</h3>
                <p className="text-gray-600 mt-1">{selectedResource.resourceType}</p>
                <div className="flex items-center space-x-4 mt-3">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getUtilizationColor(selectedResource.utilization)}`}>
                    {selectedResource.utilization}% Utilized
                  </span>
                  <div className="flex items-center space-x-2">
                    {getEfficiencyIcon(resourceSummary.find(r => r.name === selectedResource.resourceName)?.efficiency)}
                    <span className="text-sm font-medium">
                      {resourceSummary.find(r => r.name === selectedResource.resourceName)?.efficiency} Efficiency
                    </span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-blue-600">
                  {selectedResource.allocated}/{selectedResource.totalAvailable}
                </div>
                <div className="text-sm text-gray-600">Allocation</div>
              </div>
            </div>
          </div>

          {/* Resource Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-white rounded-lg border p-4">
              <div className="flex items-center space-x-3">
                <FiUsers className="text-blue-600 w-8 h-8" />
                <div>
                  <div className="text-sm text-gray-600">Total Available</div>
                  <div className="text-lg font-semibold">{selectedResource.totalAvailable}</div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg border p-4">
              <div className="flex items-center space-x-3">
                <FiSettings className="text-green-600 w-8 h-8" />
                <div>
                  <div className="text-sm text-gray-600">Currently Allocated</div>
                  <div className="text-lg font-semibold">{selectedResource.allocated}</div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg border p-4">
              <div className="flex items-center space-x-3">
                <FiBarChart className="text-purple-600 w-8 h-8" />
                <div>
                  <div className="text-sm text-gray-600">Utilization</div>
                  <div className="text-lg font-semibold">{selectedResource.utilization}%</div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg border p-4">
              <div className="flex items-center space-x-3">
                <FiTrendingUp className="text-orange-600 w-8 h-8" />
                <div>
                  <div className="text-sm text-gray-600">Monthly Budget</div>
                  <div className="text-lg font-semibold">NPR {(selectedResource.monthlyBudget / 1000).toFixed(0)}K</div>
                </div>
              </div>
            </div>
          </div>

          {/* Project Allocation */}
          <div className="bg-white rounded-lg border">
            <div className="px-6 py-4 border-b">
              <h4 className="text-lg font-medium">Project Allocation</h4>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {selectedResource.projects.map((project, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <FiBarChart className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <div className="font-medium">{project.projectId}</div>
                        <div className="text-sm text-gray-600">
                          {project.allocated} units allocated ({project.percentage}%)
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium">
                        NPR {((selectedResource.costPerUnit * project.allocated) / 1000).toFixed(0)}K/month
                      </div>
                      <div className="w-32 bg-gray-200 rounded-full h-2 mt-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full"
                          style={{ width: `${project.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Resource Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg border p-6">
              <h4 className="text-lg font-medium mb-4">Cost Analysis</h4>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Cost per Unit:</span>
                  <span className="font-medium">NPR {(selectedResource.costPerUnit / 1000).toFixed(0)}K</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Units Allocated:</span>
                  <span className="font-medium">{selectedResource.allocated}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Monthly Cost:</span>
                  <span className="font-medium">NPR {(selectedResource.monthlyBudget / 1000).toFixed(0)}K</span>
                </div>
                <div className="border-t pt-3">
                  <div className="flex justify-between">
                    <span className="font-medium text-gray-900">Cost Efficiency:</span>
                    <span className={`font-medium ${selectedResource.utilization > 80 ? 'text-green-600' : 'text-orange-600'}`}>
                      {selectedResource.utilization > 80 ? 'High' : 'Medium'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg border p-6">
              <h4 className="text-lg font-medium mb-4">Capacity Analysis</h4>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Capacity:</span>
                  <span className="font-medium">{selectedResource.totalAvailable}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Currently Used:</span>
                  <span className="font-medium">{selectedResource.allocated}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Available:</span>
                  <span className="font-medium">{selectedResource.totalAvailable - selectedResource.allocated}</span>
                </div>
                <div className="border-t pt-3">
                  <div className="flex justify-between">
                    <span className="font-medium text-gray-900">Utilization Rate:</span>
                    <span className={`font-medium ${getUtilizationColor(selectedResource.utilization).includes('text-green') ? 'text-green-600' : 
                      getUtilizationColor(selectedResource.utilization).includes('text-yellow') ? 'text-yellow-600' : 'text-red-600'}`}>
                      {selectedResource.utilization}%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {(modalType === 'add' || modalType === 'edit') && (
        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Resource Name
              </label>
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter resource name"
                defaultValue={selectedResource?.resourceName || ''}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Resource Type
              </label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                <option value="">Select type</option>
                <option value="Human Resources">Human Resources</option>
                <option value="Technology">Technology</option>
                <option value="Equipment">Equipment</option>
                <option value="Infrastructure">Infrastructure</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Total Available
              </label>
              <input
                type="number"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="0"
                defaultValue={selectedResource?.totalAvailable || ''}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Currently Allocated
              </label>
              <input
                type="number"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="0"
                defaultValue={selectedResource?.allocated || ''}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Cost per Unit (NPR)
              </label>
              <input
                type="number"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="0"
                defaultValue={selectedResource?.costPerUnit || ''}
              />
            </div>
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
              {modalType === 'add' ? 'Add Resource' : 'Update Resource'}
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
          <h1 className="text-2xl font-bold text-gray-900">Resource Allocation</h1>
          <p className="text-gray-600 mt-1">Manage and optimize resource allocation across projects</p>
        </div>
        <div className="flex space-x-3">
          <ExportButtons data={resources} filename="resource-allocation" />
          <button
            onClick={handleAddResource}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <FiPlus className="w-4 h-4" />
            <span>Add Resource</span>
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3">
            <FiUsers className="text-blue-600 w-8 h-8" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {resources.length}
              </div>
              <div className="text-sm text-gray-600">Total Resources</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3">
            <FiTrendingUp className="text-green-600 w-8 h-8" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {avgUtilization.toFixed(1)}%
              </div>
              <div className="text-sm text-gray-600">Avg Utilization</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3">
            <FiBarChart className="text-purple-600 w-8 h-8" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                NPR {(totalMonthlyBudget / 1000000).toFixed(1)}M
              </div>
              <div className="text-sm text-gray-600">Monthly Budget</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3">
            <FiAlertTriangle className="text-orange-600 w-8 h-8" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {resources.filter(r => r.utilization > 80).length}
              </div>
              <div className="text-sm text-gray-600">Over-utilized</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8 px-6">
            {[
              { id: 'overview', name: 'Overview', icon: FiBarChart },
              { id: 'allocation', name: 'Resource Allocation', icon: FiPieChart },
              { id: 'efficiency', name: 'Efficiency Analysis', icon: FiTrendingUp }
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
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Resource Distribution */}
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Resource Distribution</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={resources}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({resourceName, utilization}) => `${resourceName} (${utilization}%)`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="allocated"
                    >
                      {resources.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={pieColors[index % pieColors.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Utilization Chart */}
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Utilization Comparison</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={resources}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="resourceName" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="utilization" fill="#3B82F6" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {activeTab === 'allocation' && (
            <DataTable
              columns={columns}
              data={resources}
              searchable={true}
              onRowClick={handleViewResource}
              actions={(row) => [
                {
                  label: 'Edit',
                  icon: FiEdit3,
                  onClick: (e) => {
                    e.stopPropagation();
                    handleEditResource(row);
                  }
                }
              ]}
            />
          )}

          {activeTab === 'efficiency' && (
            <div className="space-y-6">
              {/* Efficiency Summary */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {['High', 'Medium', 'Low'].map((efficiency) => {
                  const count = resourceSummary.filter(r => r.efficiency === efficiency).length;
                  return (
                    <div key={efficiency} className="bg-gray-50 rounded-lg p-6 text-center">
                      <div className="text-2xl font-bold text-gray-900 mb-2">{count}</div>
                      <div className="text-sm text-gray-600">{efficiency} Efficiency</div>
                    </div>
                  );
                })}
              </div>

              {/* Efficiency Details */}
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Resource Efficiency Analysis</h3>
                <div className="space-y-4">
                  {resourceSummary.map((resource, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-white rounded-lg">
                      <div className="flex items-center space-x-4">
                        {getEfficiencyIcon(resource.efficiency)}
                        <div>
                          <div className="font-medium text-gray-900">{resource.name}</div>
                          <div className="text-sm text-gray-600">
                            {resource.utilization}% utilization • NPR {(resource.monthlyBudget / 1000).toFixed(0)}K/month
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          resource.efficiency === 'High' ? 'bg-green-100 text-green-800' :
                          resource.efficiency === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {resource.efficiency} Efficiency
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <ResourceModal />
    </div>
  );
};

export default ResourceAllocation;
