import React, { useState } from 'react';
import { FiUsers, FiTrendingUp, FiTarget, FiBarChart2, FiPieChart, FiActivity, FiFilter } from 'react-icons/fi';
import { FaChartLine, FaUserCheck, FaExclamationTriangle, FaLightbulb } from 'react-icons/fa';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, LineChart, Line, PieChart, Pie, Cell, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, AreaChart, Area } from 'recharts';
import ExportButtons from "../../components/common/ExportButtons";
import StatCard from "../../components/common/StatCard";
import { customerAnalyticsData, customerProfilesData, leadManagementData, campaignManagementData, getCustomerInsights } from '../../data/crmData';

const CustomerAnalytics = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('monthly');
  const [selectedMetric, setSelectedMetric] = useState('all');

  const insights = getCustomerInsights();

  // Color palette for charts
  const COLORS = ['#10B981', '#3B82F6', '#F59E0B', '#8B5CF6', '#EF4444'];

  // Customer satisfaction radar chart data
  const satisfactionData = customerAnalyticsData.satisfaction.categories.map(cat => ({
    category: cat.category,
    score: cat.score,
    fullMark: 5
  }));

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Customer Analytics</h1>
          <p className="text-gray-600">Analyze customer behavior, trends, and business insights</p>
        </div>
        <div className="flex gap-3 mt-4 md:mt-0">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
            <option value="quarterly">Quarterly</option>
            <option value="yearly">Yearly</option>
          </select>
          <ExportButtons
            data={customerAnalyticsData}
            filename="customer_analytics"
            title="Customer Analytics Report"
          />
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
        <StatCard
          title="Total Customers"
          value={customerAnalyticsData.overview.totalCustomers}
          icon={FiUsers}
          color="blue"
          trend={{ value: customerAnalyticsData.overview.customerGrowthRate, isPositive: true }}
          subtitle={`${customerAnalyticsData.overview.activeCustomers} active`}
        />
        <StatCard
          title="Average Customer Value"
          value={`रू ${(customerAnalyticsData.overview.averageCustomerValue / 1000).toFixed(0)}K`}
          icon={FaChartLine}
          color="green"
          trend={{ value: 8.5, isPositive: true }}
          subtitle="Per customer"
        />
        <StatCard
          title="Retention Rate"
          value={`${customerAnalyticsData.overview.customerRetentionRate}%`}
          icon={FaUserCheck}
          color="purple"
          trend={{ value: 2.1, isPositive: true }}
          subtitle="Monthly retention"
        />
      </div>

      {/* Customer Insights */}
      {insights.length > 0 && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <FaLightbulb className="text-yellow-500" />
            <h3 className="text-lg font-semibold text-gray-900">Customer Insights</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {insights.map((insight, index) => (
              <div key={index} className={`p-4 rounded-lg border-l-4 ${
                insight.type === 'warning' ? 'border-yellow-400 bg-yellow-50' :
                insight.type === 'info' ? 'border-blue-400 bg-blue-50' :
                'border-green-400 bg-green-50'
              }`}>
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-medium text-gray-900">{insight.title}</h4>
                    <p className="text-sm text-gray-600 mt-1">{insight.message}</p>
                    <p className="text-xs text-gray-500 mt-2">Action: {insight.action}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    insight.priority === 'High' ? 'bg-red-100 text-red-800' :
                    insight.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {insight.priority}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Customer Segmentation and Demographics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Customer Segmentation</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={customerAnalyticsData.segmentation}
                cx="50%"
                cy="50%"
                outerRadius={100}
                fill="#8884d8"
                dataKey="count"
                label={({ segment, percentage }) => `${segment} (${percentage}%)`}
              >
                {customerAnalyticsData.segmentation.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => [value, 'Customers']} />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 grid grid-cols-1 gap-2">
            {customerAnalyticsData.segmentation.map((segment, index) => (
              <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: segment.color }}></div>
                  <span className="text-sm font-medium">{segment.segment}</span>
                </div>
                <div className="text-sm text-gray-600">
                  रू {(segment.avgValue / 1000).toFixed(0)}K avg
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Age Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={customerAnalyticsData.demographics.ageGroups}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="group" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#3B82F6" />
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-4 grid grid-cols-2 gap-4">
            <div className="text-center p-3 bg-blue-50 rounded">
              <div className="text-lg font-semibold text-blue-600">
                {customerAnalyticsData.demographics.gender.find(g => g.gender === 'Male')?.percentage}%
              </div>
              <div className="text-sm text-gray-600">Male Customers</div>
            </div>
            <div className="text-center p-3 bg-pink-50 rounded">
              <div className="text-lg font-semibold text-pink-600">
                {customerAnalyticsData.demographics.gender.find(g => g.gender === 'Female')?.percentage}%
              </div>
              <div className="text-sm text-gray-600">Female Customers</div>
            </div>
          </div>
        </div>
      </div>

      {/* Customer Trends and Product Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Customer Growth Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={customerAnalyticsData.trends}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Area type="monotone" dataKey="newCustomers" stackId="1" stroke="#10B981" fill="#10B981" />
              <Area type="monotone" dataKey="churnedCustomers" stackId="2" stroke="#EF4444" fill="#EF4444" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Product Adoption</h3>
          <div className="space-y-4">
            {customerAnalyticsData.products.map((product, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                <div>
                  <div className="font-medium">{product.product}</div>
                  <div className="text-sm text-gray-500">{product.customers} customers ({product.percentage}%)</div>
                </div>
                <div className="text-right">
                  <div className="font-semibold">रू {(product.totalBalance / 1000000).toFixed(1)}M</div>
                  <div className="w-32 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full" 
                      style={{width: `${product.percentage}%`}}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Customer Satisfaction and Geographic Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Customer Satisfaction</h3>
          <div className="text-center mb-4">
            <div className="text-3xl font-bold text-green-600">{customerAnalyticsData.satisfaction.overall}</div>
            <div className="text-sm text-gray-500">Overall Rating (out of 5)</div>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <RadarChart data={satisfactionData}>
              <PolarGrid />
              <PolarAngleAxis dataKey="category" />
              <PolarRadiusAxis angle={0} domain={[0, 5]} />
              <Radar
                name="Score"
                dataKey="score"
                stroke="#10B981"
                fill="#10B981"
                fillOpacity={0.3}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Geographic Distribution</h3>
          <div className="space-y-3">
            {customerAnalyticsData.demographics.geography.map((location, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="font-medium">{location.province}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">{location.customers} customers</span>
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                    {location.percentage}%
                  </span>
                </div>
              </div>
            ))}
          </div>
          
          {/* Churn Risk Analysis */}
          <div className="mt-6 pt-6 border-t">
            <h4 className="font-semibold text-gray-900 mb-3">Churn Risk Analysis</h4>
            <div className="space-y-2">
              {customerAnalyticsData.churnAnalysis.riskCategories.map((risk, index) => (
                <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                  <div className="flex items-center gap-2">
                    <FaExclamationTriangle className={`${
                      risk.category === 'High Risk' ? 'text-red-500' :
                      risk.category === 'Medium Risk' ? 'text-yellow-500' :
                      'text-green-500'
                    }`} />
                    <span className="text-sm font-medium">{risk.category}</span>
                  </div>
                  <span className="text-sm text-gray-600">{risk.customers} customers</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Retention Actions and Recommendations */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recommended Retention Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {customerAnalyticsData.churnAnalysis.retentionActions.map((action, index) => (
            <div key={index} className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
              <FiTarget className="text-blue-600" />
              <span className="text-sm">{action}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CustomerAnalytics;
