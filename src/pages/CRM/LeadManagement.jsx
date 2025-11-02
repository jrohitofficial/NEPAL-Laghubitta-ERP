import React, { useState } from 'react';
import { FiUsers, FiPhone, FiMail, FiCalendar, FiEye, FiEdit, FiPlus, FiFilter, FiTrendingUp, FiTarget } from 'react-icons/fi';
import { FaHandshake, FaChartLine, FaFire, FaSnowflake } from 'react-icons/fa';
import DataTable from "../../components/common/DataTable";
import ExportButtons from "../../components/common/ExportButtons";
import Modal from "../../components/common/Modal";
import StatCard from "../../components/common/StatCard";
import { leadManagementData, crmStats, getLeadById } from '../../data/crmData';

const LeadManagement = () => {
  const [selectedLead, setSelectedLead] = useState(null);
  const [showLeadModal, setShowLeadModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [filters, setFilters] = useState({
    status: 'All',
    leadType: 'All',
    priority: 'All',
    assignedTo: 'All'
  });

  const handleViewLead = (leadId) => {
    const lead = getLeadById(leadId);
    setSelectedLead(lead);
    setShowLeadModal(true);
  };

  const handleEditLead = (leadId) => {
    const lead = getLeadById(leadId);
    setSelectedLead(lead);
    setShowAddModal(true);
  };

  const filteredData = leadManagementData.filter(lead => {
    return (filters.status === 'All' || lead.status === filters.status) &&
           (filters.leadType === 'All' || lead.leadType === filters.leadType) &&
           (filters.priority === 'All' || lead.priority === filters.priority) &&
           (filters.assignedTo === 'All' || lead.assignedTo === filters.assignedTo);
  });

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Hot Lead': return <FaFire className="text-red-500" />;
      case 'Warm Lead': return <FiTrendingUp className="text-yellow-500" />;
      case 'Cold Lead': return <FaSnowflake className="text-blue-500" />;
      default: return <FiTarget className="text-gray-500" />;
    }
  };

  const columns = [
    {
      key: 'leadId',
      label: 'Lead ID',
      render: (value, row) => (
        <div className="font-medium text-blue-600">
          {value}
        </div>
      )
    },
    {
      key: 'fullName',
      label: 'Lead Name',
      render: (value, row) => (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
            <FiUsers className="text-green-600" />
          </div>
          <div>
            <div className="font-medium">{value}</div>
            <div className="text-sm text-gray-500">{row.email}</div>
          </div>
        </div>
      )
    },
    {
      key: 'leadType',
      label: 'Lead Type',
      render: (value) => (
        <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
          {value}
        </span>
      )
    },
    {
      key: 'status',
      label: 'Status',
      render: (value, row) => (
        <div className="flex items-center gap-2">
          {getStatusIcon(value)}
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
            value === 'Hot Lead' ? 'bg-red-100 text-red-800' :
            value === 'Warm Lead' ? 'bg-yellow-100 text-yellow-800' :
            'bg-blue-100 text-blue-800'
          }`}>
            {value}
          </span>
        </div>
      )
    },
    {
      key: 'priority',
      label: 'Priority',
      render: (value) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          value === 'High' ? 'bg-red-100 text-red-800' :
          value === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
          'bg-green-100 text-green-800'
        }`}>
          {value}
        </span>
      )
    },
    {
      key: 'score',
      label: 'Score',
      render: (value) => (
        <div className="text-center">
          <div className="font-medium">{value}</div>
          <div className={`text-xs ${
            value >= 80 ? 'text-green-600' :
            value >= 60 ? 'text-yellow-600' :
            'text-red-600'
          }`}>
            {value >= 80 ? 'Hot' : value >= 60 ? 'Warm' : 'Cold'}
          </div>
        </div>
      )
    },
    {
      key: 'estimatedValue',
      label: 'Est. Value',
      render: (value) => (
        <div className="font-medium">रू {value.toLocaleString()}</div>
      )
    },
    {
      key: 'probability',
      label: 'Probability',
      render: (value) => (
        <div className="flex items-center">
          <div className="w-full bg-gray-200 rounded-full h-2 mr-2">
            <div 
              className={`h-2 rounded-full ${
                value >= 70 ? 'bg-green-500' :
                value >= 50 ? 'bg-yellow-500' :
                'bg-red-500'
              }`}
              style={{width: `${value}%`}}
            ></div>
          </div>
          <span className="text-sm font-medium">{value}%</span>
        </div>
      )
    },
    {
      key: 'assignedTo',
      label: 'Assigned To',
      render: (value) => (
        <div className="flex items-center gap-1">
          <FaHandshake className="text-gray-400" size={12} />
          <span className="text-sm">{value}</span>
        </div>
      )
    },
    {
      key: 'nextFollowUp',
      label: 'Next Follow-up',
      render: (value) => (
        <div className="flex items-center gap-1">
          <FiCalendar className="text-gray-400" size={12} />
          <span className="text-sm">{new Date(value).toLocaleDateString()}</span>
        </div>
      )
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (_, row) => (
        <div className="flex gap-2">
          <button
            onClick={() => handleViewLead(row.id)}
            className="text-blue-600 hover:text-blue-800 p-1"
            title="View Details"
          >
            <FiEye size={16} />
          </button>
          <button
            onClick={() => handleEditLead(row.id)}
            className="text-green-600 hover:text-green-800 p-1"
            title="Edit Lead"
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
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Lead Management</h1>
          <p className="text-gray-600">Track and manage potential customers and sales opportunities</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-green-700 transition-colors mt-4 md:mt-0"
        >
          <FiPlus size={20} />
          Add Lead
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <StatCard
          title="Total Leads"
          value={crmStats.leads.total}
          icon={FiUsers}
          color="blue"
          trend={{ value: 15.2, isPositive: true }}
        />
        <StatCard
          title="Hot Leads"
          value={crmStats.leads.hot}
          icon={FaFire}
          color="red"
          trend={{ value: 8.5, isPositive: true }}
        />
        <StatCard
          title="Warm Leads"
          value={crmStats.leads.warm}
          icon={FiTrendingUp}
          color="yellow"
          trend={{ value: 12.1, isPositive: true }}
        />
        <StatCard
          title="Conversion Rate"
          value={`${crmStats.leads.conversionRate}%`}
          icon={FaChartLine}
          color="green"
          trend={{ value: 3.2, isPositive: true }}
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
                <option value="Hot Lead">Hot Lead</option>
                <option value="Warm Lead">Warm Lead</option>
                <option value="Cold Lead">Cold Lead</option>
              </select>

              <select
                value={filters.leadType}
                onChange={(e) => setFilters({...filters, leadType: e.target.value})}
                className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="All">All Types</option>
                <option value="Home Loan">Home Loan</option>
                <option value="Business Loan">Business Loan</option>
                <option value="Personal Loan">Personal Loan</option>
                <option value="Education Loan">Education Loan</option>
              </select>

              <select
                value={filters.priority}
                onChange={(e) => setFilters({...filters, priority: e.target.value})}
                className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="All">All Priorities</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>

              <select
                value={filters.assignedTo}
                onChange={(e) => setFilters({...filters, assignedTo: e.target.value})}
                className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="All">All Officers</option>
                <option value="Sita Sharma">Sita Sharma</option>
                <option value="Hari Poudel">Hari Poudel</option>
                <option value="Maya Gurung">Maya Gurung</option>
                <option value="Binod Chaudhary">Binod Chaudhary</option>
              </select>
            </div>

            <ExportButtons
              data={filteredData}
              filename="lead_management"
              title="Lead Management Report"
            />
          </div>
        </div>

        {/* Data Table */}
        <DataTable
          columns={columns}
          data={filteredData}
          searchable={true}
          searchPlaceholder="Search leads..."
        />
      </div>

      {/* Lead Details Modal */}
      {showLeadModal && selectedLead && (
        <Modal
          isOpen={showLeadModal}
          onClose={() => setShowLeadModal(false)}
          title="Lead Details"
          size="max-w-4xl"
        >
          <div className="space-y-6">
            {/* Lead Header */}
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                  <FiUsers className="text-green-600" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">{selectedLead.fullName}</h3>
                  <p className="text-gray-500">Lead ID: {selectedLead.leadId}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      selectedLead.status === 'Hot Lead' ? 'bg-red-100 text-red-800' :
                      selectedLead.status === 'Warm Lead' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {selectedLead.status}
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      selectedLead.priority === 'High' ? 'bg-red-100 text-red-800' :
                      selectedLead.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {selectedLead.priority} Priority
                    </span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-500">Lead Score</div>
                <div className="text-2xl font-bold text-gray-900">{selectedLead.score}</div>
                <div className="text-sm text-gray-500">Probability: {selectedLead.probability}%</div>
              </div>
            </div>

            {/* Lead Information Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Contact Information */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-3">Contact Information</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <FiPhone className="text-gray-400" size={14} />
                    <span>{selectedLead.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FiMail className="text-gray-400" size={14} />
                    <span>{selectedLead.email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Location:</span>
                    <span>{selectedLead.address.district}, {selectedLead.address.municipality}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Occupation:</span>
                    <span>{selectedLead.occupation}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Monthly Income:</span>
                    <span>रू {selectedLead.monthlyIncome.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Lead Details */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-3">Lead Details</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Source:</span>
                    <span>{selectedLead.source}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Lead Type:</span>
                    <span>{selectedLead.leadType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Estimated Value:</span>
                    <span>रू {selectedLead.estimatedValue.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Stage:</span>
                    <span>{selectedLead.stage}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Assigned To:</span>
                    <span>{selectedLead.assignedTo}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Requirements */}
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-3">Requirements</h4>
              <p className="text-sm text-gray-600">{selectedLead.requirements}</p>
            </div>

            {/* Follow-up Schedule */}
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-3">Follow-up Schedule</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Last Follow-up:</span>
                  <span>{new Date(selectedLead.lastFollowUp).toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Next Follow-up:</span>
                  <span className="font-medium text-blue-600">
                    {new Date(selectedLead.nextFollowUp).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Activities */}
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-3">Recent Activities</h4>
              <div className="space-y-3">
                {selectedLead.activities.map((activity, index) => (
                  <div key={index} className="bg-white rounded-lg p-3 border">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="font-medium">{activity.activity}</div>
                        <div className="text-sm text-gray-500">{activity.notes}</div>
                        <div className="text-xs text-gray-400 mt-1">
                          {activity.date} • {activity.officer}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Documents and Tags */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-2">Documents Submitted</h4>
                <div className="space-y-1">
                  {selectedLead.documents.map((doc, index) => (
                    <div key={index} className="flex items-center gap-2 text-sm">
                      <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                      <span>{doc}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-2">Tags</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedLead.tags.map((tag, index) => (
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

      {/* Add/Edit Lead Modal */}
      {showAddModal && (
        <Modal
          isOpen={showAddModal}
          onClose={() => {
            setShowAddModal(false);
            setSelectedLead(null);
          }}
          title={selectedLead ? "Edit Lead" : "Add New Lead"}
          size="max-w-2xl"
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  defaultValue={selectedLead?.firstName || ''}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  defaultValue={selectedLead?.lastName || ''}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  defaultValue={selectedLead?.email || ''}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                <input
                  type="tel"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  defaultValue={selectedLead?.phone || ''}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Lead Type</label>
                <select
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  defaultValue={selectedLead?.leadType || ''}
                >
                  <option value="">Select Type</option>
                  <option value="Home Loan">Home Loan</option>
                  <option value="Business Loan">Business Loan</option>
                  <option value="Personal Loan">Personal Loan</option>
                  <option value="Education Loan">Education Loan</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
                <select
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  defaultValue={selectedLead?.priority || ''}
                >
                  <option value="">Select Priority</option>
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Requirements</label>
              <textarea
                rows={3}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                defaultValue={selectedLead?.requirements || ''}
              ></textarea>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t">
              <button
                onClick={() => {
                  setShowAddModal(false);
                  setSelectedLead(null);
                }}
                className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowAddModal(false);
                  setSelectedLead(null);
                }}
                className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
              >
                {selectedLead ? 'Update' : 'Add'} Lead
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default LeadManagement;
