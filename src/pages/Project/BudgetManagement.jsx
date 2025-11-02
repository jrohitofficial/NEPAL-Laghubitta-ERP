import React, { useState } from 'react';
import { 
  FiDollarSign, 
  FiTrendingUp, 
  FiTrendingDown, 
  FiPieChart,
  FiBarChart,
  FiAlertCircle,
  FiCheck,
  FiEdit3,
  FiPlus
} from 'react-icons/fi';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar } from 'recharts';
import DataTable from '../../components/common/DataTable';
import Modal from '../../components/common/Modal';
import ExportButtons from '../../components/common/ExportButtons';
import { budgetCategoriesData, budgetVarianceData, getTotalBudgetUtilization } from '../../data/projectBudgetData';

const BudgetManagement = () => {
  const [budgetCategories, setBudgetCategories] = useState(budgetCategoriesData);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState('view');
  
  const totalBudget = getTotalBudgetUtilization();

  const handleEditBudget = (category) => {
    setSelectedCategory(category);
    setModalType('edit');
    setIsModalOpen(true);
  };

  const handleAddCategory = () => {
    setSelectedCategory(null);
    setModalType('add');
    setIsModalOpen(true);
  };

  const getVarianceColor = (variance) => {
    if (variance > 0) return 'text-green-600';
    if (variance < -100000) return 'text-red-600';
    return 'text-yellow-600';
  };

  const getUtilizationColor = (utilization) => {
    if (utilization > 80) return 'bg-red-500';
    if (utilization > 60) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const pieColors = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

  const columns = [
    {
      key: 'category',
      label: 'Budget Category',
      sortable: true,
      render: (value, row) => (
        <div>
          <div className="font-medium text-gray-900">{value}</div>
          <div className="text-sm text-gray-500">
            {row.subCategories.length} sub-categories
          </div>
        </div>
      )
    },
    {
      key: 'budgetAllocated',
      label: 'Allocated',
      sortable: true,
      render: (value) => `NPR ${(value / 1000000).toFixed(2)}M`
    },
    {
      key: 'budgetSpent',
      label: 'Spent',
      sortable: true,
      render: (value) => `NPR ${(value / 1000000).toFixed(2)}M`
    },
    {
      key: 'utilizationPercent',
      label: 'Utilization',
      render: (value) => (
        <div className="flex items-center space-x-2">
          <div className="flex-1 bg-gray-200 rounded-full h-2">
            <div 
              className={`h-2 rounded-full transition-all duration-300 ${getUtilizationColor(value)}`}
              style={{ width: `${Math.min(value, 100)}%` }}
            ></div>
          </div>
          <span className="text-sm font-medium text-gray-600">{value}%</span>
        </div>
      )
    },
    {
      key: 'variance',
      label: 'Variance',
      sortable: true,
      render: (value) => (
        <div className={`font-medium ${getVarianceColor(value)}`}>
          {value > 0 ? '+' : ''}NPR {(value / 1000).toFixed(0)}K
        </div>
      )
    },
    {
      key: 'lastUpdated',
      label: 'Last Updated',
      sortable: true,
      render: (value) => new Date(value).toLocaleDateString('en-GB')
    }
  ];

  const BudgetModal = () => (
    <Modal 
      isOpen={isModalOpen} 
      onClose={() => setIsModalOpen(false)}
      title={modalType === 'add' ? 'Add Budget Category' : 'Edit Budget Category'}
      size="2xl"
    >
      <form className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Category Name
          </label>
          <input
            type="text"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Enter category name"
            defaultValue={selectedCategory?.category || ''}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Budget Allocated (NPR)
            </label>
            <input
              type="number"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="0"
              defaultValue={selectedCategory?.budgetAllocated || ''}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Budget Spent (NPR)
            </label>
            <input
              type="number"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="0"
              defaultValue={selectedCategory?.budgetSpent || ''}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Sub-Categories (comma separated)
          </label>
          <input
            type="text"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Sub-category 1, Sub-category 2, ..."
            defaultValue={selectedCategory?.subCategories.join(', ') || ''}
          />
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
            {modalType === 'add' ? 'Add Category' : 'Update Category'}
          </button>
        </div>
      </form>
    </Modal>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Budget Management</h1>
          <p className="text-gray-600 mt-1">Track and manage organizational budgets</p>
        </div>
        <div className="flex space-x-3">
          <ExportButtons data={budgetCategories} filename="budget-categories" />
          <button
            onClick={handleAddCategory}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <FiPlus className="w-4 h-4" />
            <span>Add Category</span>
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3">
            <FiDollarSign className="text-blue-600 w-8 h-8" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                NPR {(totalBudget.allocated / 1000000).toFixed(1)}M
              </div>
              <div className="text-sm text-gray-600">Total Allocated</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3">
            <FiTrendingUp className="text-green-600 w-8 h-8" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                NPR {(totalBudget.spent / 1000000).toFixed(1)}M
              </div>
              <div className="text-sm text-gray-600">Total Spent</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3">
            <FiPieChart className="text-purple-600 w-8 h-8" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {totalBudget.utilization.toFixed(1)}%
              </div>
              <div className="text-sm text-gray-600">Utilization</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3">
            <FiTrendingDown className="text-orange-600 w-8 h-8" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                NPR {(totalBudget.remaining / 1000000).toFixed(1)}M
              </div>
              <div className="text-sm text-gray-600">Remaining</div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Budget Distribution Chart */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-medium text-gray-900">Budget Distribution</h3>
            <FiPieChart className="text-gray-400 w-5 h-5" />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={budgetCategories}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({name, percent}) => `${name} (${(percent * 100).toFixed(0)}%)`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="budgetAllocated"
              >
                {budgetCategories.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={pieColors[index % pieColors.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => [`NPR ${(value / 1000000).toFixed(2)}M`, 'Budget']} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Budget Variance Trend */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-medium text-gray-900">Budget Variance Trend</h3>
            <FiBarChart className="text-gray-400 w-5 h-5" />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={budgetVarianceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => [`NPR ${(value / 1000).toFixed(0)}K`, '']} />
              <Legend />
              <Line type="monotone" dataKey="planned" stroke="#3B82F6" name="Planned" />
              <Line type="monotone" dataKey="actual" stroke="#10B981" name="Actual" />
              <Line type="monotone" dataKey="variance" stroke="#EF4444" name="Variance" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Budget Utilization Chart */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-medium text-gray-900">Budget Utilization by Category</h3>
          <FiBarChart className="text-gray-400 w-5 h-5" />
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={budgetCategories}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="category" />
            <YAxis />
            <Tooltip formatter={(value) => [`NPR ${(value / 1000000).toFixed(2)}M`, '']} />
            <Legend />
            <Bar dataKey="budgetAllocated" fill="#3B82F6" name="Allocated" />
            <Bar dataKey="budgetSpent" fill="#10B981" name="Spent" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Budget Categories Table */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Budget Categories</h3>
        </div>
        <DataTable
          columns={columns}
          data={budgetCategories}
          searchable={true}
          actions={(row) => [
            {
              label: 'Edit',
              icon: FiEdit3,
              onClick: () => handleEditBudget(row)
            }
          ]}
        />
      </div>

      {/* Budget Alerts */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center space-x-3 mb-4">
          <FiAlertCircle className="text-orange-500 w-6 h-6" />
          <h3 className="text-lg font-medium text-gray-900">Budget Alerts</h3>
        </div>
        <div className="space-y-3">
          {budgetCategories
            .filter(cat => cat.utilizationPercent > 80)
            .map((category, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-orange-50 rounded-lg border border-orange-200">
                <div className="flex items-center space-x-3">
                  <FiAlertCircle className="text-orange-500 w-5 h-5" />
                  <div>
                    <div className="font-medium text-gray-900">{category.category}</div>
                    <div className="text-sm text-gray-600">
                      {category.utilizationPercent}% of budget utilized
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-orange-600">
                    NPR {((category.budgetAllocated - category.budgetSpent) / 1000).toFixed(0)}K remaining
                  </div>
                </div>
              </div>
            ))}
          
          {budgetCategories
            .filter(cat => cat.variance < -50000)
            .map((category, index) => (
              <div key={`variance-${index}`} className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-200">
                <div className="flex items-center space-x-3">
                  <FiTrendingDown className="text-red-500 w-5 h-5" />
                  <div>
                    <div className="font-medium text-gray-900">{category.category}</div>
                    <div className="text-sm text-gray-600">
                      Over budget by NPR {Math.abs(category.variance / 1000).toFixed(0)}K
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-red-600">
                    Immediate attention required
                  </div>
                </div>
              </div>
            ))}

          {budgetCategories.filter(cat => cat.utilizationPercent <= 80 && cat.variance >= -50000).length === budgetCategories.length && (
            <div className="flex items-center justify-center p-8 text-gray-500">
              <div className="text-center">
                <FiCheck className="w-12 h-12 mx-auto mb-3 text-green-500" />
                <div className="text-lg font-medium">All budgets are within limits</div>
                <div className="text-sm">No alerts at this time</div>
              </div>
            </div>
          )}
        </div>
      </div>

      <BudgetModal />
    </div>
  );
};

export default BudgetManagement;
