import React, { useState } from 'react';
import { FiTarget, FiTrendingUp, FiCalendar, FiDollarSign, FiEye, FiEdit, FiPlus, FiFilter, FiPlay, FiPause, FiBarChart2 } from 'react-icons/fi';
import { FaFacebookF, FaGoogle, FaInstagram, FaYoutube, FaBroadcastTower } from 'react-icons/fa';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, LineChart, Line, PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import DataTable from "../../components/common/DataTable";
import ExportButtons from "../../components/common/ExportButtons";
import Modal from "../../components/common/Modal";
import StatCard from "../../components/common/StatCard";
import { campaignManagementData, crmStats, getCampaignById, getCampaignPerformance } from '../../data/crmData';

const CampaignManagement = () => {
  const [selectedCampaign, setSelectedCampaign] = useState(null);
  const [showCampaignModal, setShowCampaignModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [filters, setFilters] = useState({
    status: 'All',
    type: 'All',
    channel: 'All'
  });

  const handleViewCampaign = (campaignId) => {
    const campaign = getCampaignById(campaignId);
    setSelectedCampaign(campaign);
    setShowCampaignModal(true);
  };

  const handleEditCampaign = (campaignId) => {
    const campaign = getCampaignById(campaignId);
    setSelectedCampaign(campaign);
    setShowAddModal(true);
  };

  const filteredData = campaignManagementData.filter(campaign => {
    return (filters.status === 'All' || campaign.status === filters.status) &&
           (filters.type === 'All' || campaign.type === filters.type) &&
           (filters.channel === 'All' || campaign.channel === filters.channel);
  });

  const performanceData = getCampaignPerformance();

  // Chart data for campaign analytics
  const campaignROIData = campaignManagementData.map(campaign => ({
    name: campaign.name.substring(0, 15) + '...',
    roi: campaign.metrics.roi,
    conversions: campaign.metrics.conversions,
    leads: campaign.metrics.leads
  }));

  const channelDistribution = [
    { name: 'Multi-channel', value: 1, color: '#10B981' },
    { name: 'Digital', value: 1, color: '#3B82F6' },
    { name: 'Community', value: 1, color: '#F59E0B' },
    { name: 'Educational', value: 1, color: '#8B5CF6' }
  ];

  const getChannelIcon = (channel) => {
    const iconClass = "text-gray-500";
    switch (channel.toLowerCase()) {
      case 'facebook': return <FaFacebookF className={iconClass} />;
      case 'google ads': return <FaGoogle className={iconClass} />;
      case 'instagram': return <FaInstagram className={iconClass} />;
      case 'youtube': return <FaYoutube className={iconClass} />;
      case 'radio': return <FaBroadcastTower className={iconClass} />;
      default: return <FiBarChart2 className={iconClass} />;
    }
  };

  const columns = [
    {
      key: 'campaignId',
      label: 'Campaign ID',
      render: (value, row) => (
        <div className="font-medium text-blue-600">
          {value}
        </div>
      )
    },
    {
      key: 'name',
      label: 'Campaign Name',
      render: (value, row) => (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
            <FiTarget className="text-purple-600" />
          </div>
          <div>
            <div className="font-medium">{value}</div>
            <div className="text-sm text-gray-500">{row.type}</div>
          </div>
        </div>
      )
    },
    {
      key: 'status',
      label: 'Status',
      render: (value) => (
        <div className="flex items-center gap-2">
          {value === 'Active' && <FiPlay className="text-green-500" />}
          {value === 'Completed' && <FiPause className="text-blue-500" />}
          {value === 'Planning' && <FiCalendar className="text-yellow-500" />}
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
            value === 'Active' ? 'bg-green-100 text-green-800' :
            value === 'Completed' ? 'bg-blue-100 text-blue-800' :
            'bg-yellow-100 text-yellow-800'
          }`}>
            {value}
          </span>
        </div>
      )
    },
    {
      key: 'channel',
      label: 'Channel',
      render: (value) => (
        <span className="px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
          {value}
        </span>
      )
    },
    {
      key: 'budget',
      label: 'Budget',
      render: (value) => (
        <div className="font-medium">रू {value.toLocaleString()}</div>
      )
    },
    {
      key: 'spent',
      label: 'Spent',
      render: (value, row) => (
        <div>
          <div className="font-medium">रू {value.toLocaleString()}</div>
          <div className="text-xs text-gray-500">
            {((value / row.budget) * 100).toFixed(1)}% of budget
          </div>
        </div>
      )
    },
    {
      key: 'metrics',
      label: 'Performance',
      render: (value, row) => (
        <div className="text-sm">
          <div className="font-medium">{value.leads} leads</div>
          <div className="text-gray-500">{value.conversions} conversions</div>
          <div className="text-green-600">{value.conversionRate.toFixed(1)}% CVR</div>
        </div>
      )
    },
    {
      key: 'metrics',
      label: 'ROI',
      render: (value) => (
        <div className="text-center">
          <div className="font-bold text-lg">{value.roi}%</div>
          <div className={`text-xs ${
            value.roi >= 300 ? 'text-green-600' :
            value.roi >= 200 ? 'text-yellow-600' :
            'text-red-600'
          }`}>
            {value.roi >= 300 ? 'Excellent' : value.roi >= 200 ? 'Good' : 'Fair'}
          </div>
        </div>
      )
    },
    {
      key: 'startDate',
      label: 'Duration',
      render: (value, row) => (
        <div className="text-sm">
          <div>{new Date(value).toLocaleDateString()}</div>
          <div className="text-gray-500">to {new Date(row.endDate).toLocaleDateString()}</div>
        </div>
      )
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (_, row) => (
        <div className="flex gap-2">
          <button
            onClick={() => handleViewCampaign(row.id)}
            className="text-blue-600 hover:text-blue-800 p-1"
            title="View Details"
          >
            <FiEye size={16} />
          </button>
          <button
            onClick={() => handleEditCampaign(row.id)}
            className="text-green-600 hover:text-green-800 p-1"
            title="Edit Campaign"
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
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Campaign Management</h1>
          <p className="text-gray-600">Create, manage and analyze marketing campaigns</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-purple-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-purple-700 transition-colors mt-4 md:mt-0"
        >
          <FiPlus size={20} />
          Create Campaign
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <StatCard
          title="Total Campaigns"
          value={crmStats.campaigns.total}
          icon={FiTarget}
          color="purple"
          trend={{ value: 25.0, isPositive: true }}
        />
        <StatCard
          title="Active Campaigns"
          value={crmStats.campaigns.active}
          icon={FiPlay}
          color="green"
          trend={{ value: 15.8, isPositive: true }}
        />
        <StatCard
          title="Total Budget"
          value={`रू ${(crmStats.campaigns.totalBudget / 1000000).toFixed(1)}M`}
          icon={FiDollarSign}
          color="blue"
          trend={{ value: 12.3, isPositive: true }}
        />
        <StatCard
          title="Avg ROI"
          value={`${Math.round(campaignROIData.reduce((sum, c) => sum + c.roi, 0) / campaignROIData.length)}%`}
          icon={FiTrendingUp}
          color="orange"
          trend={{ value: 18.7, isPositive: true }}
        />
      </div>

      {/* Campaign Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Campaign ROI Performance</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={campaignROIData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="roi" fill="#8B5CF6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Channel Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={channelDistribution}
                cx="50%"
                cy="50%"
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {channelDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Performance Overview */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Campaign Performance Overview</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">रू {(performanceData.totalBudget / 1000000).toFixed(1)}M</div>
            <div className="text-sm text-gray-500">Total Budget</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">रू {(performanceData.totalSpent / 1000000).toFixed(1)}M</div>
            <div className="text-sm text-gray-500">Total Spent</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">{performanceData.totalLeads}</div>
            <div className="text-sm text-gray-500">Total Leads</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-600">{performanceData.totalConversions}</div>
            <div className="text-sm text-gray-500">Conversions</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-red-600">{performanceData.conversionRate.toFixed(1)}%</div>
            <div className="text-sm text-gray-500">Conversion Rate</div>
          </div>
        </div>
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
                <option value="Completed">Completed</option>
                <option value="Planning">Planning</option>
              </select>

              <select
                value={filters.type}
                onChange={(e) => setFilters({...filters, type: e.target.value})}
                className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="All">All Types</option>
                <option value="Seasonal">Seasonal</option>
                <option value="Product Launch">Product Launch</option>
                <option value="Targeted">Targeted</option>
                <option value="Acquisition">Acquisition</option>
              </select>

              <select
                value={filters.channel}
                onChange={(e) => setFilters({...filters, channel: e.target.value})}
                className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="All">All Channels</option>
                <option value="Multi-channel">Multi-channel</option>
                <option value="Digital">Digital</option>
                <option value="Community">Community</option>
                <option value="Educational Institutions">Educational</option>
              </select>
            </div>

            <ExportButtons
              data={filteredData}
              filename="campaign_management"
              title="Campaign Management Report"
            />
          </div>
        </div>

        {/* Data Table */}
        <DataTable
          columns={columns}
          data={filteredData}
          searchable={true}
          searchPlaceholder="Search campaigns..."
        />
      </div>

      {/* Campaign Details Modal */}
      {showCampaignModal && selectedCampaign && (
        <Modal
          isOpen={showCampaignModal}
          onClose={() => setShowCampaignModal(false)}
          title="Campaign Details"
          size="max-w-5xl"
        >
          <div className="space-y-6">
            {/* Campaign Header */}
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center">
                  <FiTarget className="text-purple-600" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">{selectedCampaign.name}</h3>
                  <p className="text-gray-500">Campaign ID: {selectedCampaign.campaignId}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      selectedCampaign.status === 'Active' ? 'bg-green-100 text-green-800' :
                      selectedCampaign.status === 'Completed' ? 'bg-blue-100 text-blue-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {selectedCampaign.status}
                    </span>
                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                      {selectedCampaign.type}
                    </span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-500">ROI</div>
                <div className="text-2xl font-bold text-gray-900">{selectedCampaign.metrics.roi}%</div>
                <div className="text-sm text-gray-500">Conversion: {selectedCampaign.metrics.conversionRate.toFixed(1)}%</div>
              </div>
            </div>

            {/* Campaign Overview */}
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-3">Campaign Overview</h4>
              <p className="text-sm text-gray-600 mb-4">{selectedCampaign.description}</p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <div className="text-sm text-gray-500">Target Audience</div>
                  <div className="font-medium">{selectedCampaign.targetAudience}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500">Objective</div>
                  <div className="font-medium">{selectedCampaign.objective}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500">Channel</div>
                  <div className="font-medium">{selectedCampaign.channel}</div>
                </div>
              </div>
            </div>

            {/* Budget and Performance */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-3">Budget Information</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Total Budget:</span>
                    <span className="font-medium">रू {selectedCampaign.budget.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Amount Spent:</span>
                    <span className="font-medium">रू {selectedCampaign.spent.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Remaining:</span>
                    <span className="font-medium text-green-600">रू {(selectedCampaign.budget - selectedCampaign.spent).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Budget Utilization:</span>
                    <span className="font-medium">{((selectedCampaign.spent / selectedCampaign.budget) * 100).toFixed(1)}%</span>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-3">Performance Metrics</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Impressions:</span>
                    <span className="font-medium">{selectedCampaign.metrics.impressions.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Clicks:</span>
                    <span className="font-medium">{selectedCampaign.metrics.clicks.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Click Rate:</span>
                    <span className="font-medium">{selectedCampaign.metrics.ctr}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Cost per Lead:</span>
                    <span className="font-medium">रू {selectedCampaign.metrics.costPerLead.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Campaign Offers */}
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-3">Campaign Offers</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {selectedCampaign.offers.map((offer, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm">
                    <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                    <span>{offer}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Channels and Demographics */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-3">Marketing Channels</h4>
                <div className="space-y-2">
                  {selectedCampaign.channels.map((channel, index) => (
                    <div key={index} className="flex items-center gap-2 text-sm">
                      {getChannelIcon(channel)}
                      <span>{channel}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-3">Target Demographics</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Age Group:</span>
                    <span>{selectedCampaign.demographics.ageGroup}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Location:</span>
                    <span>{selectedCampaign.demographics.location.join(', ')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Income Range:</span>
                    <span>{selectedCampaign.demographics.income}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Team Information */}
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-3">Campaign Team</h4>
              <div className="flex flex-wrap gap-2">
                {selectedCampaign.assignedTeam.map((member, index) => (
                  <span key={index} className="px-3 py-1 bg-white border rounded-full text-sm">
                    {member}
                  </span>
                ))}
              </div>
              <div className="mt-2 text-sm text-gray-500">
                Created by {selectedCampaign.createdBy} on {new Date(selectedCampaign.createdDate).toLocaleDateString()}
              </div>
            </div>
          </div>
        </Modal>
      )}

      {/* Add/Edit Campaign Modal */}
      {showAddModal && (
        <Modal
          isOpen={showAddModal}
          onClose={() => {
            setShowAddModal(false);
            setSelectedCampaign(null);
          }}
          title={selectedCampaign ? "Edit Campaign" : "Create New Campaign"}
          size="max-w-3xl"
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Campaign Name</label>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  defaultValue={selectedCampaign?.name || ''}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Campaign Type</label>
                <select
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  defaultValue={selectedCampaign?.type || ''}
                >
                  <option value="">Select Type</option>
                  <option value="Seasonal">Seasonal</option>
                  <option value="Product Launch">Product Launch</option>
                  <option value="Targeted">Targeted</option>
                  <option value="Acquisition">Acquisition</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Budget (NPR)</label>
                <input
                  type="number"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  defaultValue={selectedCampaign?.budget || ''}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Channel</label>
                <select
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  defaultValue={selectedCampaign?.channel || ''}
                >
                  <option value="">Select Channel</option>
                  <option value="Multi-channel">Multi-channel</option>
                  <option value="Digital">Digital</option>
                  <option value="Community">Community</option>
                  <option value="Educational Institutions">Educational</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
                <input
                  type="date"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  defaultValue={selectedCampaign?.startDate || ''}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
                <input
                  type="date"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  defaultValue={selectedCampaign?.endDate || ''}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea
                rows={3}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                defaultValue={selectedCampaign?.description || ''}
              ></textarea>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t">
              <button
                onClick={() => {
                  setShowAddModal(false);
                  setSelectedCampaign(null);
                }}
                className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowAddModal(false);
                  setSelectedCampaign(null);
                }}
                className="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700"
              >
                {selectedCampaign ? 'Update' : 'Create'} Campaign
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default CampaignManagement;
