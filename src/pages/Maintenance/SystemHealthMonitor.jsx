import React, { useState, useEffect } from 'react';
import { 
  FiActivity,
  FiCpu,
  FiHardDrive,
  FiDatabase,
  FiWifi,
  FiMonitor,
  FiServer,
  FiAlertTriangle,
  FiCheckCircle,
  FiX,
  FiRefreshCw,
  FiSettings,
  FiZap,
  FiThermometer,
  FiClock,
  FiShield,
  FiTrendingUp,
  FiTrendingDown,
  FiMinus
} from 'react-icons/fi';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell } from 'recharts';
import DataTable from '../../components/common/DataTable';
import Modal from '../../components/common/Modal';
import ExportButtons from '../../components/common/ExportButtons';
import { systemHealthData, performanceMetricsData, getSystemHealthSummary } from '../../data/maintenanceData';

const SystemHealthMonitor = () => {
  const [healthData, setHealthData] = useState(systemHealthData);
  const [performanceData, setPerformanceData] = useState(performanceMetricsData);
  const [selectedComponent, setSelectedComponent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [refreshInterval, setRefreshInterval] = useState(30); // seconds

  const healthSummary = getSystemHealthSummary();

  useEffect(() => {
    let interval;
    if (autoRefresh) {
      interval = setInterval(() => {
        // Simulate real-time data updates
        setHealthData(prevData => 
          prevData.map(component => ({
            ...component,
            currentValue: component.currentValue + (Math.random() - 0.5) * 10,
            lastChecked: new Date().toISOString()
          }))
        );
      }, refreshInterval * 1000);
    }
    return () => clearInterval(interval);
  }, [autoRefresh, refreshInterval]);

  const handleViewComponent = (component) => {
    setSelectedComponent(component);
    setIsModalOpen(true);
  };

  const getStatusColor = (status) => {
    const colors = {
      'Healthy': 'bg-green-100 text-green-800',
      'Warning': 'bg-yellow-100 text-yellow-800',
      'Critical': 'bg-red-100 text-red-800',
      'Offline': 'bg-gray-100 text-gray-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getStatusIcon = (status) => {
    const icons = {
      'Healthy': FiCheckCircle,
      'Warning': FiAlertTriangle,
      'Critical': FiX,
      'Offline': FiMinus
    };
    const IconComponent = icons[status] || FiCheckCircle;
    return <IconComponent className="w-4 h-4" />;
  };

  const getComponentIcon = (component) => {
    const icons = {
      'CPU Usage': FiCpu,
      'Memory Usage': FiServer,
      'Disk Space': FiHardDrive,
      'Database Performance': FiDatabase,
      'Network Connectivity': FiWifi,
      'Application Server': FiMonitor
    };
    const IconComponent = icons[component] || FiActivity;
    return <IconComponent className="w-5 h-5" />;
  };

  const getTrendIcon = (trend) => {
    if (trend > 0) return <FiTrendingUp className="w-4 h-4 text-red-500" />;
    if (trend < 0) return <FiTrendingDown className="w-4 h-4 text-green-500" />;
    return <FiMinus className="w-4 h-4 text-gray-500" />;
  };

  const getHealthScore = () => {
    const healthyCount = healthData.filter(item => item.status === 'Healthy').length;
    return Math.round((healthyCount / healthData.length) * 100);
  };

  // Prepare chart data
  const statusDistribution = [
    { name: 'Healthy', count: healthData.filter(h => h.status === 'Healthy').length },
    { name: 'Warning', count: healthData.filter(h => h.status === 'Warning').length },
    { name: 'Critical', count: healthData.filter(h => h.status === 'Critical').length },
    { name: 'Offline', count: healthData.filter(h => h.status === 'Offline').length }
  ].filter(item => item.count > 0);

  const pieColors = ['#10B981', '#F59E0B', '#EF4444', '#6B7280'];

  const healthColumns = [
    {
      key: 'component',
      label: 'Component',
      sortable: true,
      render: (value, row) => (
        <div>
          <div className="flex items-center space-x-3">
            {getComponentIcon(value)}
            <div>
              <div className="font-medium text-gray-900">{value}</div>
              <div className="text-sm text-gray-500">{row.category}</div>
            </div>
          </div>
        </div>
      )
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (value) => (
        <div className="flex items-center space-x-2">
          {getStatusIcon(value)}
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(value)}`}>
            {value}
          </span>
        </div>
      )
    },
    {
      key: 'currentValue',
      label: 'Current',
      sortable: true,
      render: (value, row) => (
        <div className="text-center">
          <div className="text-lg font-bold">{Math.round(value)}{row.unit}</div>
          <div className="flex items-center justify-center space-x-1">
            {getTrendIcon(row.trend)}
            <span className="text-xs text-gray-500">{Math.abs(row.trend).toFixed(1)}%</span>
          </div>
        </div>
      )
    },
    {
      key: 'threshold',
      label: 'Threshold',
      render: (value, row) => (
        <div className="text-center">
          <div className="text-sm font-medium">{value.warning}{row.unit}</div>
          <div className="text-xs text-gray-500">Warning at {value.critical}{row.unit}</div>
        </div>
      )
    },
    {
      key: 'lastChecked',
      label: 'Last Checked',
      sortable: true,
      render: (value) => (
        <div>
          <div className="text-sm font-medium">{new Date(value).toLocaleDateString('en-GB')}</div>
          <div className="text-xs text-gray-500">{new Date(value).toLocaleTimeString('en-GB')}</div>
        </div>
      )
    },
    {
      key: 'uptime',
      label: 'Uptime',
      sortable: true,
      render: (value) => (
        <div className="text-center">
          <div className="font-medium">{value}%</div>
          <div className="text-xs text-gray-500">availability</div>
        </div>
      )
    }
  ];

  const ComponentModal = () => (
    <Modal 
      isOpen={isModalOpen} 
      onClose={() => setIsModalOpen(false)}
      title="Component Health Details"
      size="4xl"
    >
      {selectedComponent && (
        <div className="space-y-6">
          {/* Component Header */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 flex items-center space-x-3">
                  {getComponentIcon(selectedComponent.component)}
                  <span>{selectedComponent.component}</span>
                </h3>
                <div className="flex items-center space-x-4 mt-2">
                  <span className="text-sm font-medium text-gray-600">{selectedComponent.category}</span>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedComponent.status)}`}>
                    {selectedComponent.status}
                  </span>
                  <span className="text-sm text-gray-600">
                    Uptime: {selectedComponent.uptime}%
                  </span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-blue-600">
                  {Math.round(selectedComponent.currentValue)}{selectedComponent.unit}
                </div>
                <div className="text-sm text-gray-600 flex items-center justify-end space-x-1">
                  {getTrendIcon(selectedComponent.trend)}
                  <span>Trend: {selectedComponent.trend > 0 ? '+' : ''}{selectedComponent.trend.toFixed(1)}%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Real-time Chart */}
          <div className="bg-white rounded-lg border p-6">
            <h4 className="font-medium text-gray-900 mb-4">Performance History</h4>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Area 
                  type="monotone" 
                  dataKey={selectedComponent.component === 'CPU Usage' ? 'cpuUsage' : 
                          selectedComponent.component === 'Memory Usage' ? 'memoryUsage' : 
                          selectedComponent.component === 'Disk Space' ? 'diskUsage' : 'responseTime'} 
                  stroke="#3B82F6" 
                  fill="#3B82F6" 
                  fillOpacity={0.6}
                  name={selectedComponent.component}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Detailed Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg border p-6">
              <h4 className="font-medium text-gray-900 mb-4">Current Metrics</h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Current Value:</span>
                  <span className="font-bold text-lg">{Math.round(selectedComponent.currentValue)}{selectedComponent.unit}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Warning Threshold:</span>
                  <span className="font-medium text-yellow-600">{selectedComponent.threshold.warning}{selectedComponent.unit}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Critical Threshold:</span>
                  <span className="font-medium text-red-600">{selectedComponent.threshold.critical}{selectedComponent.unit}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Uptime:</span>
                  <span className="font-medium">{selectedComponent.uptime}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Last Checked:</span>
                  <span className="font-medium">{new Date(selectedComponent.lastChecked).toLocaleString('en-GB')}</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg border p-6">
              <h4 className="font-medium text-gray-900 mb-4">Health Status</h4>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  {getStatusIcon(selectedComponent.status)}
                  <div>
                    <div className="font-medium">Status: {selectedComponent.status}</div>
                    <div className="text-sm text-gray-600">Component is operating within normal parameters</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <FiClock className="w-4 h-4 text-blue-600" />
                  <div>
                    <div className="font-medium">Response Time</div>
                    <div className="text-sm text-gray-600">Average: 250ms</div>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <FiZap className="w-4 h-4 text-green-600" />
                  <div>
                    <div className="font-medium">Performance</div>
                    <div className="text-sm text-gray-600">Excellent</div>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <FiShield className="w-4 h-4 text-purple-600" />
                  <div>
                    <div className="font-medium">Security</div>
                    <div className="text-sm text-gray-600">No threats detected</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex space-x-3 pt-4 border-t">
            <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              <FiRefreshCw className="w-4 h-4" />
              <span>Refresh Data</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
              <FiSettings className="w-4 h-4" />
              <span>Configure Alerts</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
              <FiActivity className="w-4 h-4" />
              <span>View Logs</span>
            </button>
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
          <h1 className="text-2xl font-bold text-gray-900">System Health Monitor</h1>
          <p className="text-gray-600 mt-1">Real-time system performance and health monitoring</p>
        </div>
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="autoRefresh"
              checked={autoRefresh}
              onChange={(e) => setAutoRefresh(e.target.checked)}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <label htmlFor="autoRefresh" className="text-sm text-gray-700">Auto Refresh</label>
          </div>
          <select
            value={refreshInterval}
            onChange={(e) => setRefreshInterval(Number(e.target.value))}
            className="text-sm border border-gray-300 rounded px-2 py-1"
          >
            <option value={10}>10s</option>
            <option value={30}>30s</option>
            <option value={60}>1m</option>
            <option value={300}>5m</option>
          </select>
          <ExportButtons data={healthData} filename="system-health" />
          <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <FiRefreshCw className="w-4 h-4" />
            <span>Refresh All</span>
          </button>
        </div>
      </div>

      {/* System Health Score */}
      <div className="bg-gradient-to-r from-green-500 to-blue-600 rounded-lg shadow p-6 text-white">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-bold">{getHealthScore()}%</h2>
            <p className="text-green-100">Overall System Health Score</p>
            <div className="flex items-center space-x-4 mt-2">
              <span className="text-sm">Last Updated: {new Date().toLocaleTimeString('en-GB')}</span>
              <span className="text-sm">{autoRefresh ? '● Live' : '○ Manual'}</span>
            </div>
          </div>
          <div className="text-right">
            <FiActivity className="w-16 h-16 text-white opacity-80" />
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3">
            <FiCheckCircle className="text-green-600 w-8 h-8" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {healthSummary.healthyComponents}
              </div>
              <div className="text-sm text-gray-600">Healthy Components</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3">
            <FiAlertTriangle className="text-yellow-600 w-8 h-8" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {healthSummary.warningComponents}
              </div>
              <div className="text-sm text-gray-600">Warning Components</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3">
            <FiX className="text-red-600 w-8 h-8" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {healthSummary.criticalComponents}
              </div>
              <div className="text-sm text-gray-600">Critical Components</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3">
            <FiClock className="text-blue-600 w-8 h-8" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {healthSummary.averageUptime}%
              </div>
              <div className="text-sm text-gray-600">Average Uptime</div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Real-time Performance */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-6">Real-time Performance</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="cpuUsage" stroke="#3B82F6" strokeWidth={2} name="CPU %" />
              <Line type="monotone" dataKey="memoryUsage" stroke="#10B981" strokeWidth={2} name="Memory %" />
              <Line type="monotone" dataKey="diskUsage" stroke="#F59E0B" strokeWidth={2} name="Disk %" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Status Distribution */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-6">Component Status Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statusDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="count"
              >
                {statusDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={pieColors[index % pieColors.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Health Components Table */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">System Components</h3>
        </div>
        <div className="p-6">
          <DataTable
            columns={healthColumns}
            data={healthData}
            searchable={true}
            onRowClick={handleViewComponent}
            actions={(row) => [
              {
                label: 'View Details',
                icon: FiActivity,
                onClick: (e) => {
                  e.stopPropagation();
                  handleViewComponent(row);
                }
              },
              {
                label: 'Configure',
                icon: FiSettings,
                onClick: (e) => {
                  e.stopPropagation();
                  console.log('Configure component:', row);
                }
              },
              {
                label: 'Refresh',
                icon: FiRefreshCw,
                onClick: (e) => {
                  e.stopPropagation();
                  console.log('Refresh component:', row);
                }
              }
            ]}
          />
        </div>
      </div>

      <ComponentModal />
    </div>
  );
};

export default SystemHealthMonitor;
