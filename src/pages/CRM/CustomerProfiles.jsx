import React, { useState } from 'react';
import { FiUser, FiPhone, FiMail, FiMapPin, FiEye, FiEdit, FiPlus, FiFilter, FiDownload } from 'react-icons/fi';
import { FaUserTie, FaChartLine, FaIdCard } from 'react-icons/fa';
import DataTable from "../../components/common/DataTable";
import ExportButtons from "../../components/common/ExportButtons";
import Modal from "../../components/common/Modal";
import StatCard from "../../components/common/StatCard";
import { customerProfilesData, crmStats, getCustomerById } from '../../data/crmData';

const CustomerProfiles = () => {
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [showCustomerModal, setShowCustomerModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [filters, setFilters] = useState({
    status: 'All',
    customerType: 'All',
    branch: 'All'
  });

  const handleViewCustomer = (customerId) => {
    const customer = getCustomerById(customerId);
    setSelectedCustomer(customer);
    setShowCustomerModal(true);
  };

  const handleEditCustomer = (customerId) => {
    const customer = getCustomerById(customerId);
    setSelectedCustomer(customer);
    setShowAddModal(true);
  };

  const filteredData = customerProfilesData.filter(customer => {
    return (filters.status === 'All' || customer.status === filters.status) &&
           (filters.customerType === 'All' || customer.customerType === filters.customerType) &&
           (filters.branch === 'All' || customer.branch.includes(filters.branch.split(' ')[0]));
  });

  const columns = [
    {
      key: 'customerId',
      label: 'Customer ID',
      render: (value, row) => (
        <div className="font-medium text-blue-600">
          {value}
        </div>
      )
    },
    {
      key: 'fullName',
      label: 'Full Name',
      render: (value, row) => (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
            <FiUser className="text-blue-600" />
          </div>
          <div>
            <div className="font-medium">{value}</div>
            <div className="text-sm text-gray-500">{row.email}</div>
          </div>
        </div>
      )
    },
    {
      key: 'phone',
      label: 'Contact',
      render: (value, row) => (
        <div>
          <div className="flex items-center gap-1">
            <FiPhone className="text-gray-400" size={12} />
            <span className="text-sm">{value}</span>
          </div>
          <div className="flex items-center gap-1 mt-1">
            <FiMail className="text-gray-400" size={12} />
            <span className="text-sm text-gray-500">{row.email}</span>
          </div>
        </div>
      )
    },
    {
      key: 'address',
      label: 'Location',
      render: (value, row) => (
        <div className="flex items-center gap-1">
          <FiMapPin className="text-gray-400" size={12} />
          <span className="text-sm">{value.district}, {value.province}</span>
        </div>
      )
    },
    {
      key: 'customerType',
      label: 'Type',
      render: (value) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          value === 'Premium' ? 'bg-purple-100 text-purple-800' :
          value === 'Standard' ? 'bg-blue-100 text-blue-800' :
          'bg-gray-100 text-gray-800'
        }`}>
          {value}
        </span>
      )
    },
    {
      key: 'status',
      label: 'Status',
      render: (value) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          value === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
        }`}>
          {value}
        </span>
      )
    },
    {
      key: 'creditScore',
      label: 'Credit Score',
      render: (value) => (
        <div className="text-center">
          <div className="font-medium">{value}</div>
          <div className={`text-xs ${
            value >= 750 ? 'text-green-600' :
            value >= 650 ? 'text-yellow-600' :
            'text-red-600'
          }`}>
            {value >= 750 ? 'Excellent' : value >= 650 ? 'Good' : 'Fair'}
          </div>
        </div>
      )
    },
    {
      key: 'monthlyIncome',
      label: 'Monthly Income',
      render: (value) => (
        <div className="font-medium">रू {value.toLocaleString()}</div>
      )
    },
    {
      key: 'assignedOfficer',
      label: 'Assigned Officer',
      render: (value) => (
        <div className="flex items-center gap-1">
          <FaUserTie className="text-gray-400" size={12} />
          <span className="text-sm">{value}</span>
        </div>
      )
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (_, row) => (
        <div className="flex gap-2">
          <button
            onClick={() => handleViewCustomer(row.id)}
            className="text-blue-600 hover:text-blue-800 p-1"
            title="View Details"
          >
            <FiEye size={16} />
          </button>
          <button
            onClick={() => handleEditCustomer(row.id)}
            className="text-green-600 hover:text-green-800 p-1"
            title="Edit Customer"
          >
            <FiEdit size={16} />
          </button>
        </div>
      )
    }
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Customer Profiles</h1>
          <p className="text-gray-600">Manage and view customer information and relationships</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition-colors mt-4 md:mt-0"
        >
          <FiPlus size={20} />
          Add Customer
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <StatCard
          title="Total Customers"
          value={crmStats.customers.total}
          icon={FiUser}
          color="blue"
          trend={{ value: 12.5, isPositive: true }}
        />
        <StatCard
          title="Active Customers"
          value={crmStats.customers.active}
          icon={FaChartLine}
          color="green"
          trend={{ value: 8.3, isPositive: true }}
        />
        <StatCard
          title="Premium Customers"
          value={crmStats.customers.premium}
          icon={FaUserTie}
          color="purple"
          trend={{ value: 15.2, isPositive: true }}
        />
        <StatCard
          title="KYC Pending"
          value={crmStats.customers.kycPending}
          icon={FaIdCard}
          color="orange"
          trend={{ value: -5.1, isPositive: false }}
        />
      </div>

      {/* Filters and Export */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6">
        <div className="p-4 border-b border-gray-200">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <FiFilter className="text-gray-400" />
                <span className="text-sm font-medium text-gray-700">Filters:</span>
              </div>
              
              <select
                value={filters.status}
                onChange={(e) => setFilters({...filters, status: e.target.value})}
                className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="All">All Status</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>

              <select
                value={filters.customerType}
                onChange={(e) => setFilters({...filters, customerType: e.target.value})}
                className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="All">All Types</option>
                <option value="Premium">Premium</option>
                <option value="Standard">Standard</option>
                <option value="Basic">Basic</option>
              </select>

              <select
                value={filters.branch}
                onChange={(e) => setFilters({...filters, branch: e.target.value})}
                className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="All">All Branches</option>
                <option value="New Baneshwor">New Baneshwor</option>
                <option value="Pokhara">Pokhara</option>
                <option value="Bhaktapur">Bhaktapur</option>
                <option value="Chitwan">Chitwan</option>
                <option value="Biratnagar">Biratnagar</option>
              </select>
            </div>

            <ExportButtons
              data={filteredData}
              filename="customer_profiles"
              title="Customer Profiles Report"
            />
          </div>
        </div>

        {/* Data Table */}
        <DataTable
          columns={columns}
          data={filteredData}
          searchable={true}
          searchPlaceholder="Search customers..."
        />
      </div>

      {/* Customer Details Modal */}
      {showCustomerModal && selectedCustomer && (
        <Modal
          isOpen={showCustomerModal}
          onClose={() => setShowCustomerModal(false)}
          title="Customer Details"
          size="max-w-4xl"
        >
          <div className="space-y-6">
            {/* Customer Header */}
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                  <FiUser className="text-blue-600" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">{selectedCustomer.fullName}</h3>
                  <p className="text-gray-500">Customer ID: {selectedCustomer.customerId}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      selectedCustomer.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {selectedCustomer.status}
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      selectedCustomer.customerType === 'Premium' ? 'bg-purple-100 text-purple-800' :
                      selectedCustomer.customerType === 'Standard' ? 'bg-blue-100 text-blue-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {selectedCustomer.customerType}
                    </span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-500">Credit Score</div>
                <div className="text-2xl font-bold text-gray-900">{selectedCustomer.creditScore}</div>
                <div className={`text-xs ${
                  selectedCustomer.creditScore >= 750 ? 'text-green-600' :
                  selectedCustomer.creditScore >= 650 ? 'text-yellow-600' :
                  'text-red-600'
                }`}>
                  {selectedCustomer.creditScore >= 750 ? 'Excellent' : 
                   selectedCustomer.creditScore >= 650 ? 'Good' : 'Fair'}
                </div>
              </div>
            </div>

            {/* Customer Information Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Personal Information */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-3">Personal Information</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Date of Birth:</span>
                    <span>{new Date(selectedCustomer.dateOfBirth).toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Gender:</span>
                    <span>{selectedCustomer.gender}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Marital Status:</span>
                    <span>{selectedCustomer.maritalStatus}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Occupation:</span>
                    <span>{selectedCustomer.occupation}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Monthly Income:</span>
                    <span>रू {selectedCustomer.monthlyIncome.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-3">Contact Information</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <FiPhone className="text-gray-400" size={14} />
                    <span>{selectedCustomer.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FiMail className="text-gray-400" size={14} />
                    <span>{selectedCustomer.email}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <FiMapPin className="text-gray-400 mt-0.5" size={14} />
                    <div>
                      <div>{selectedCustomer.address.street}</div>
                      <div>{selectedCustomer.address.ward}, {selectedCustomer.address.municipality}</div>
                      <div>{selectedCustomer.address.district}, {selectedCustomer.address.province}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Products and Services */}
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-3">Products & Services</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {selectedCustomer.products.map((product, index) => (
                  <div key={index} className="bg-white rounded-lg p-3 border">
                    <div className="font-medium text-gray-900">{product.type}</div>
                    <div className="text-sm text-gray-500">{product.accountNumber}</div>
                    <div className="text-lg font-semibold text-blue-600 mt-1">
                      रू {product.balance.toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Interactions */}
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-3">Recent Interactions</h4>
              <div className="space-y-3">
                {selectedCustomer.interactions.map((interaction, index) => (
                  <div key={index} className="bg-white rounded-lg p-3 border">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="font-medium">{interaction.type}</div>
                        <div className="text-sm text-gray-500">{interaction.purpose}</div>
                        <div className="text-xs text-gray-400 mt-1">
                          {interaction.date} • {interaction.duration} • {interaction.officer}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Customer Notes and Tags */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-2">Notes</h4>
                <p className="text-sm text-gray-600">{selectedCustomer.notes}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-2">Tags</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedCustomer.tags.map((tag, index) => (
                    <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Modal>
      )}

      {/* Add/Edit Customer Modal */}
      {showAddModal && (
        <Modal
          isOpen={showAddModal}
          onClose={() => {
            setShowAddModal(false);
            setSelectedCustomer(null);
          }}
          title={selectedCustomer ? "Edit Customer" : "Add New Customer"}
          size="max-w-2xl"
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  defaultValue={selectedCustomer?.firstName || ''}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  defaultValue={selectedCustomer?.lastName || ''}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  defaultValue={selectedCustomer?.email || ''}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                <input
                  type="tel"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  defaultValue={selectedCustomer?.phone || ''}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Citizenship Number</label>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  defaultValue={selectedCustomer?.citizenship || ''}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">PAN Number</label>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  defaultValue={selectedCustomer?.panNumber || ''}
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t">
              <button
                onClick={() => {
                  setShowAddModal(false);
                  setSelectedCustomer(null);
                }}
                className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowAddModal(false);
                  setSelectedCustomer(null);
                }}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                {selectedCustomer ? 'Update' : 'Add'} Customer
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default CustomerProfiles;
