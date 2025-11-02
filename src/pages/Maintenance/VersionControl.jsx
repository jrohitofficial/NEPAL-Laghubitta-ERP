import React, { useState } from 'react';
import { 
  FiGitBranch,
  FiGitCommit,
  FiGitMerge,
  FiTag,
  FiClock,
  FiUser,
  FiCalendar,
  FiCode,
  FiDownload,
  FiUpload,
  FiRefreshCw,
  FiArchive,
  FiCheckCircle,
  FiAlertTriangle,
  FiInfo,
  FiX,
  FiEdit3,
  FiEye,
  FiSettings
} from 'react-icons/fi';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import DataTable from '../../components/common/DataTable';
import Modal from '../../components/common/Modal';
import ExportButtons from '../../components/common/ExportButtons';
import { systemVersionsData, getVersionSummary } from '../../data/maintenanceData';

const VersionControl = () => {
  const [versions, setVersions] = useState(systemVersionsData);
  const [selectedVersion, setSelectedVersion] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState('view');
  const [activeTab, setActiveTab] = useState('versions');

  const versionSummary = getVersionSummary();

  const handleCreateVersion = () => {
    setSelectedVersion(null);
    setModalType('create');
    setIsModalOpen(true);
  };

  const handleViewVersion = (version) => {
    setSelectedVersion(version);
    setModalType('view');
    setIsModalOpen(true);
  };

  const getStatusColor = (status) => {
    const colors = {
      'Stable': 'bg-green-100 text-green-800',
      'Beta': 'bg-yellow-100 text-yellow-800',
      'Alpha': 'bg-red-100 text-red-800',
      'Development': 'bg-blue-100 text-blue-800',
      'Deprecated': 'bg-gray-100 text-gray-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getStatusIcon = (status) => {
    const icons = {
      'Stable': FiCheckCircle,
      'Beta': FiInfo,
      'Alpha': FiAlertTriangle,
      'Development': FiGitBranch,
      'Deprecated': FiX
    };
    const IconComponent = icons[status] || FiInfo;
    return <IconComponent className="w-4 h-4" />;
  };

  const getModuleIcon = (module) => {
    const icons = {
      'Core System': FiSettings,
      'Client Management': FiUser,
      'Loan Processing': FiGitMerge,
      'Reports Engine': FiArchive,
      'API Services': FiCode,
      'User Interface': FiEye
    };
    const IconComponent = icons[module] || FiSettings;
    return <IconComponent className="w-4 h-4" />;
  };

  // Prepare chart data
  const versionStatusData = [
    { name: 'Stable', count: versions.filter(v => v.status === 'Stable').length },
    { name: 'Beta', count: versions.filter(v => v.status === 'Beta').length },
    { name: 'Alpha', count: versions.filter(v => v.status === 'Alpha').length },
    { name: 'Development', count: versions.filter(v => v.status === 'Development').length },
    { name: 'Deprecated', count: versions.filter(v => v.status === 'Deprecated').length }
  ].filter(item => item.count > 0);

  const pieColors = ['#10B981', '#F59E0B', '#EF4444', '#3B82F6', '#6B7280'];

  // Version timeline data
  const versionTimelineData = versions.slice(0, 10).reverse().map((version, index) => ({
    version: version.version,
    date: version.releaseDate,
    changes: version.changes.length,
    bugs: version.bugsFixes.length
  }));

  const versionColumns = [
    {
      key: 'version',
      label: 'Version',
      sortable: true,
      render: (value, row) => (
        <div>
          <div className="font-medium text-gray-900 flex items-center space-x-2">
            <FiGitCommit className="w-4 h-4" />
            <span>{value}</span>
          </div>
          <div className="flex items-center space-x-2 mt-1">
            {getModuleIcon(row.module)}
            <span className="text-sm text-gray-500">{row.module}</span>
          </div>
        </div>
      )
    },
    {
      key: 'releaseDate',
      label: 'Release Date',
      sortable: true,
      render: (value) => (
        <div>
          <div className="text-sm font-medium">{new Date(value).toLocaleDateString('en-GB')}</div>
          <div className="text-xs text-gray-500">{new Date(value).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}</div>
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
      key: 'author',
      label: 'Author',
      sortable: true,
      render: (value) => (
        <div className="flex items-center space-x-2">
          <FiUser className="w-4 h-4 text-gray-400" />
          <span className="text-sm font-medium">{value}</span>
        </div>
      )
    },
    {
      key: 'changes',
      label: 'Changes',
      render: (value) => (
        <div className="text-center">
          <div className="text-lg font-bold text-blue-600">{value.length}</div>
          <div className="text-xs text-gray-500">modifications</div>
        </div>
      )
    },
    {
      key: 'bugsFixes',
      label: 'Bug Fixes',
      render: (value) => (
        <div className="text-center">
          <div className="text-lg font-bold text-green-600">{value.length}</div>
          <div className="text-xs text-gray-500">fixes</div>
        </div>
      )
    },
    {
      key: 'size',
      label: 'Size',
      sortable: true,
      render: (value) => (
        <div className="text-center">
          <div className="font-medium">{value}</div>
          <div className="text-xs text-gray-500">MB</div>
        </div>
      )
    }
  ];

  const VersionModal = () => (
    <Modal 
      isOpen={isModalOpen} 
      onClose={() => setIsModalOpen(false)}
      title={modalType === 'create' ? 'Create New Version' : 'Version Details'}
      size="4xl"
    >
      {modalType === 'view' && selectedVersion && (
        <div className="space-y-6">
          {/* Version Header */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 flex items-center space-x-2">
                  <FiGitCommit className="w-5 h-5" />
                  <span>{selectedVersion.version}</span>
                </h3>
                <div className="flex items-center space-x-4 mt-2">
                  <span className="flex items-center space-x-2">
                    {getModuleIcon(selectedVersion.module)}
                    <span className="text-sm font-medium">{selectedVersion.module}</span>
                  </span>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedVersion.status)}`}>
                    {selectedVersion.status}
                  </span>
                  <span className="text-sm text-gray-600">
                    {new Date(selectedVersion.releaseDate).toLocaleDateString('en-GB')}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-blue-600">{selectedVersion.size} MB</div>
                <div className="text-sm text-gray-600">Package Size</div>
              </div>
            </div>
          </div>

          {/* Version Information */}
          <div className="bg-white rounded-lg border p-6">
            <h4 className="font-medium text-gray-900 mb-4">Release Information</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <div className="text-sm text-gray-600">Release Date:</div>
                <div className="font-medium">{new Date(selectedVersion.releaseDate).toLocaleString('en-GB')}</div>
              </div>
              <div>
                <div className="text-sm text-gray-600">Author:</div>
                <div className="font-medium">{selectedVersion.author}</div>
              </div>
              <div>
                <div className="text-sm text-gray-600">Build Number:</div>
                <div className="font-medium">{selectedVersion.buildNumber}</div>
              </div>
              <div>
                <div className="text-sm text-gray-600">Package Size:</div>
                <div className="font-medium">{selectedVersion.size} MB</div>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="bg-white rounded-lg border p-6">
            <h4 className="font-medium text-gray-900 mb-4">Description</h4>
            <p className="text-gray-700">{selectedVersion.description}</p>
          </div>

          {/* Changes and Bug Fixes */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg border p-6">
              <h4 className="font-medium text-gray-900 mb-4 flex items-center space-x-2">
                <FiCode className="w-4 h-4" />
                <span>Changes ({selectedVersion.changes.length})</span>
              </h4>
              <div className="space-y-3 max-h-60 overflow-y-auto">
                {selectedVersion.changes.map((change, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg">
                    <FiGitCommit className="w-4 h-4 text-blue-600 mt-0.5" />
                    <span className="text-sm">{change}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-lg border p-6">
              <h4 className="font-medium text-gray-900 mb-4 flex items-center space-x-2">
                <FiCheckCircle className="w-4 h-4" />
                <span>Bug Fixes ({selectedVersion.bugsFixes.length})</span>
              </h4>
              <div className="space-y-3 max-h-60 overflow-y-auto">
                {selectedVersion.bugsFixes.map((fix, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 bg-green-50 rounded-lg">
                    <FiCheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                    <span className="text-sm">{fix}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Dependencies */}
          <div className="bg-white rounded-lg border p-6">
            <h4 className="font-medium text-gray-900 mb-4">Dependencies</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {selectedVersion.dependencies.map((dep, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="font-medium">{dep.name}</span>
                  <span className="text-sm text-gray-600">{dep.version}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex space-x-3 pt-4 border-t">
            <button className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
              <FiDownload className="w-4 h-4" />
              <span>Download Package</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              <FiGitBranch className="w-4 h-4" />
              <span>Create Branch</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
              <FiTag className="w-4 h-4" />
              <span>Create Tag</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700">
              <FiEdit3 className="w-4 h-4" />
              <span>Edit Version</span>
            </button>
          </div>
        </div>
      )}

      {modalType === 'create' && (
        <div className="space-y-6">
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Version Number</label>
              <input 
                type="text" 
                className="w-full border border-gray-300 rounded-lg px-3 py-2"
                placeholder="e.g., 2.1.0"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Module</label>
                <select className="w-full border border-gray-300 rounded-lg px-3 py-2">
                  <option>Core System</option>
                  <option>Client Management</option>
                  <option>Loan Processing</option>
                  <option>Reports Engine</option>
                  <option>API Services</option>
                  <option>User Interface</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                <select className="w-full border border-gray-300 rounded-lg px-3 py-2">
                  <option>Development</option>
                  <option>Alpha</option>
                  <option>Beta</option>
                  <option>Stable</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea 
                rows="3" 
                className="w-full border border-gray-300 rounded-lg px-3 py-2"
                placeholder="Describe the changes and improvements in this version..."
              ></textarea>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Release Notes</label>
              <textarea 
                rows="5" 
                className="w-full border border-gray-300 rounded-lg px-3 py-2"
                placeholder="Detailed release notes including changes, bug fixes, and known issues..."
              ></textarea>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Build Number</label>
                <input 
                  type="text" 
                  className="w-full border border-gray-300 rounded-lg px-3 py-2"
                  placeholder="e.g., 20241215001"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Package Size (MB)</label>
                <input 
                  type="number" 
                  className="w-full border border-gray-300 rounded-lg px-3 py-2"
                  placeholder="e.g., 125"
                />
              </div>
            </div>

            <div className="flex justify-end space-x-3 pt-4 border-t">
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
                <FiGitCommit className="w-4 h-4" />
                <span>Create Version</span>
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
          <h1 className="text-2xl font-bold text-gray-900">Version Control</h1>
          <p className="text-gray-600 mt-1">Track system versions, releases, and change history</p>
        </div>
        <div className="flex space-x-3">
          <ExportButtons data={versions} filename="version-history" />
          <button 
            onClick={handleCreateVersion}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <FiGitCommit className="w-4 h-4" />
            <span>New Version</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
            <FiGitBranch className="w-4 h-4" />
            <span>Create Branch</span>
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3">
            <FiGitCommit className="text-blue-600 w-8 h-8" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {versionSummary.totalVersions}
              </div>
              <div className="text-sm text-gray-600">Total Versions</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3">
            <FiCheckCircle className="text-green-600 w-8 h-8" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {versionSummary.stableVersions}
              </div>
              <div className="text-sm text-gray-600">Stable Releases</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3">
            <FiCode className="text-purple-600 w-8 h-8" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {versionSummary.totalChanges}
              </div>
              <div className="text-sm text-gray-600">Total Changes</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3">
            <FiArchive className="text-orange-600 w-8 h-8" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {versionSummary.totalSize} GB
              </div>
              <div className="text-sm text-gray-600">Total Package Size</div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Version Timeline */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-6">Version Timeline</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={versionTimelineData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="version" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="changes" stroke="#3B82F6" strokeWidth={2} name="Changes" />
              <Line type="monotone" dataKey="bugs" stroke="#10B981" strokeWidth={2} name="Bug Fixes" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Version Status Distribution */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-6">Version Status Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={versionStatusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="count"
              >
                {versionStatusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={pieColors[index % pieColors.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Version History Table */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Version History</h3>
        </div>
        <div className="p-6">
          <DataTable
            columns={versionColumns}
            data={versions}
            searchable={true}
            onRowClick={handleViewVersion}
            actions={(row) => [
              {
                label: 'View Details',
                icon: FiEye,
                onClick: (e) => {
                  e.stopPropagation();
                  handleViewVersion(row);
                }
              },
              {
                label: 'Download',
                icon: FiDownload,
                onClick: (e) => {
                  e.stopPropagation();
                  console.log('Download version:', row);
                }
              },
              {
                label: 'Create Branch',
                icon: FiGitBranch,
                onClick: (e) => {
                  e.stopPropagation();
                  console.log('Create branch from version:', row);
                }
              }
            ]}
          />
        </div>
      </div>

      <VersionModal />
    </div>
  );
};

export default VersionControl;
