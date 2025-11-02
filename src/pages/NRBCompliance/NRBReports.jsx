import React, { useState } from 'react';
import { 
  FiCalendar,
  FiFileText,
  FiAlertTriangle,
  FiCheck,
  FiClock,
  FiUpload,
  FiDownload,
  FiEdit3,
  FiEye,
  FiSend,
  FiRefreshCw
} from 'react-icons/fi';
import DataTable from '../../components/common/DataTable';
import Modal from '../../components/common/Modal';
import ExportButtons from '../../components/common/ExportButtons';
import { nrbReportsData, getOverdueReports, getUpcomingReports } from '../../data/nrbComplianceData';

const NRBReports = () => {
  const [reports, setReports] = useState(nrbReportsData);
  const [selectedReport, setSelectedReport] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState('view');
  const [filters, setFilters] = useState({
    status: '',
    priority: '',
    category: ''
  });

  const overdueReports = getOverdueReports();
  const upcomingReports = getUpcomingReports();

  const handleViewReport = (report) => {
    setSelectedReport(report);
    setModalType('view');
    setIsModalOpen(true);
  };

  const handleEditReport = (report) => {
    setSelectedReport(report);
    setModalType('edit');
    setIsModalOpen(true);
  };

  const getStatusColor = (status) => {
    const colors = {
      'Submitted': 'bg-green-100 text-green-800',
      'In Progress': 'bg-blue-100 text-blue-800',
      'Draft': 'bg-yellow-100 text-yellow-800',
      'Pending': 'bg-orange-100 text-orange-800',
      'Overdue': 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getPriorityColor = (priority) => {
    const colors = {
      'Critical': 'text-red-600',
      'High': 'text-red-500',
      'Medium': 'text-yellow-600',
      'Low': 'text-green-600'
    };
    return colors[priority] || 'text-gray-600';
  };

  const getSectionProgress = (sections) => {
    const completedSections = sections.filter(s => s.completed).length;
    return (completedSections / sections.length) * 100;
  };

  const filteredReports = reports.filter(report => {
    return (!filters.status || report.status === filters.status) &&
           (!filters.priority || report.priority === filters.priority) &&
           (!filters.category || report.category === filters.category);
  });

  const columns = [
    {
      key: 'id',
      label: 'Report ID',
      sortable: true,
      render: (value, row) => (
        <div>
          <div className="font-medium text-gray-900">{value}</div>
          <div className="text-sm text-gray-500">{row.frequency}</div>
        </div>
      )
    },
    {
      key: 'reportName',
      label: 'Report Name',
      sortable: true,
      render: (value, row) => (
        <div>
          <div className="font-medium text-gray-900">{value}</div>
          <div className="text-sm text-gray-500">{row.description}</div>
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
      key: 'priority',
      label: 'Priority',
      render: (value) => (
        <span className={`font-medium ${getPriorityColor(value)}`}>
          {value}
        </span>
      )
    },
    {
      key: 'sections',
      label: 'Progress',
      render: (value) => {
        const progress = getSectionProgress(value);
        return (
          <div className="flex items-center space-x-2">
            <div className="flex-1 bg-gray-200 rounded-full h-2">
              <div 
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <span className="text-sm font-medium text-gray-600">{progress.toFixed(0)}%</span>
          </div>
        );
      }
    },
    {
      key: 'nextDue',
      label: 'Next Due',
      sortable: true,
      render: (value, row) => {
        const isOverdue = new Date(value) < new Date() && row.status !== 'Submitted';
        return (
          <div className={isOverdue ? 'text-red-600 font-medium' : ''}>
            {new Date(value).toLocaleDateString('en-GB')}
            {isOverdue && <div className="text-xs">OVERDUE</div>}
          </div>
        );
      }
    },
    {
      key: 'responsibleOfficer',
      label: 'Responsible Officer',
      sortable: true
    }
  ];

  const ReportModal = () => (
    <Modal 
      isOpen={isModalOpen} 
      onClose={() => setIsModalOpen(false)}
      title={modalType === 'view' ? 'Report Details' : 'Edit Report'}
      size="4xl"
    >
      {selectedReport && modalType === 'view' && (
        <div className="space-y-6">
          {/* Report Header */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-semibold text-gray-900">{selectedReport.reportName}</h3>
                <p className="text-gray-600 mt-1">{selectedReport.description}</p>
                <div className="flex items-center space-x-4 mt-3">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedReport.status)}`}>
                    {selectedReport.status}
                  </span>
                  <span className={`font-medium ${getPriorityColor(selectedReport.priority)}`}>
                    {selectedReport.priority} Priority
                  </span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-blue-600">
                  {getSectionProgress(selectedReport.sections).toFixed(0)}%
                </div>
                <div className="text-sm text-gray-600">Complete</div>
              </div>
            </div>
          </div>

          {/* Report Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="bg-white rounded-lg border p-4">
                <h4 className="font-medium text-gray-900 mb-3">Report Information</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Report ID:</span>
                    <span className="font-medium">{selectedReport.id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Category:</span>
                    <span className="font-medium">{selectedReport.category}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Frequency:</span>
                    <span className="font-medium">{selectedReport.frequency}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Submission Method:</span>
                    <span className="font-medium">{selectedReport.submissionMethod}</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg border p-4">
                <h4 className="font-medium text-gray-900 mb-3">Timeline</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Last Submission:</span>
                    <span className="font-medium">{new Date(selectedReport.lastSubmission).toLocaleDateString('en-GB')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Next Due:</span>
                    <span className="font-medium">{new Date(selectedReport.nextDue).toLocaleDateString('en-GB')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Days Remaining:</span>
                    <span className={`font-medium ${
                      Math.ceil((new Date(selectedReport.nextDue) - new Date()) / (1000 * 60 * 60 * 24)) < 0 ? 'text-red-600' : 'text-green-600'
                    }`}>
                      {Math.ceil((new Date(selectedReport.nextDue) - new Date()) / (1000 * 60 * 60 * 24))} days
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-white rounded-lg border p-4">
                <h4 className="font-medium text-gray-900 mb-3">Compliance Information</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Regulatory Requirement:</span>
                    <span className="font-medium">{selectedReport.regulatoryRequirement}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Penalty for Late Submission:</span>
                    <span className="font-medium text-red-600">NPR {selectedReport.penaltyAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Responsible Officer:</span>
                    <span className="font-medium">{selectedReport.responsibleOfficer}</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg border p-4">
                <h4 className="font-medium text-gray-900 mb-3">Actions</h4>
                <div className="space-y-2">
                  <button className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                    <FiDownload className="w-4 h-4" />
                    <span>Download Template</span>
                  </button>
                  <button className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">
                    <FiUpload className="w-4 h-4" />
                    <span>Upload Report</span>
                  </button>
                  <button className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700">
                    <FiSend className="w-4 h-4" />
                    <span>Submit to NRB</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Report Sections */}
          <div className="bg-white rounded-lg border">
            <div className="px-6 py-4 border-b">
              <h4 className="text-lg font-medium">Report Sections</h4>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {selectedReport.sections.map((section, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        section.completed ? 'bg-green-100' : 'bg-gray-100'
                      }`}>
                        {section.completed ? (
                          <FiCheck className="w-4 h-4 text-green-600" />
                        ) : (
                          <FiClock className="w-4 h-4 text-gray-600" />
                        )}
                      </div>
                      <div>
                        <div className="font-medium">{section.name}</div>
                        <div className="text-sm text-gray-600">{section.items} items</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        section.completed ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {section.completed ? 'Complete' : 'Pending'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {modalType === 'edit' && (
        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Report Name
              </label>
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                defaultValue={selectedReport?.reportName || ''}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Status
              </label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                <option value="Draft">Draft</option>
                <option value="In Progress">In Progress</option>
                <option value="Pending">Pending</option>
                <option value="Submitted">Submitted</option>
                <option value="Overdue">Overdue</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Priority
              </label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Critical">Critical</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Next Due Date
              </label>
              <input
                type="date"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                defaultValue={selectedReport?.nextDue || ''}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              defaultValue={selectedReport?.description || ''}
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
              Update Report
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
          <h1 className="text-2xl font-bold text-gray-900">NRB Reports</h1>
          <p className="text-gray-600 mt-1">Manage Nepal Rastra Bank regulatory reports</p>
        </div>
        <div className="flex space-x-3">
          <ExportButtons data={filteredReports} filename="nrb-reports" />
          <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <FiRefreshCw className="w-4 h-4" />
            <span>Sync with NRB</span>
          </button>
        </div>
      </div>

      {/* Alert Cards */}
      {(overdueReports.length > 0 || upcomingReports.length > 0) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Overdue Reports Alert */}
          {overdueReports.length > 0 && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-6">
              <div className="flex items-center space-x-3 mb-4">
                <FiAlertTriangle className="text-red-600 w-6 h-6" />
                <h3 className="text-lg font-medium text-red-900">Overdue Reports</h3>
              </div>
              <div className="space-y-2">
                {overdueReports.map((report) => (
                  <div key={report.id} className="flex justify-between items-center">
                    <span className="text-red-800">{report.reportName}</span>
                    <span className="text-red-600 text-sm font-medium">
                      {Math.abs(Math.ceil((new Date(report.nextDue) - new Date()) / (1000 * 60 * 60 * 24)))} days overdue
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Upcoming Reports */}
          {upcomingReports.length > 0 && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
              <div className="flex items-center space-x-3 mb-4">
                <FiCalendar className="text-yellow-600 w-6 h-6" />
                <h3 className="text-lg font-medium text-yellow-900">Upcoming Reports</h3>
              </div>
              <div className="space-y-2">
                {upcomingReports.map((report) => (
                  <div key={report.id} className="flex justify-between items-center">
                    <span className="text-yellow-800">{report.reportName}</span>
                    <span className="text-yellow-600 text-sm font-medium">
                      Due in {Math.ceil((new Date(report.nextDue) - new Date()) / (1000 * 60 * 60 * 24))} days
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3">
            <FiFileText className="text-blue-600 w-8 h-8" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {reports.length}
              </div>
              <div className="text-sm text-gray-600">Total Reports</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3">
            <FiCheck className="text-green-600 w-8 h-8" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {reports.filter(r => r.status === 'Submitted').length}
              </div>
              <div className="text-sm text-gray-600">Submitted</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3">
            <FiClock className="text-yellow-600 w-8 h-8" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {reports.filter(r => r.status === 'In Progress' || r.status === 'Draft').length}
              </div>
              <div className="text-sm text-gray-600">In Progress</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3">
            <FiAlertTriangle className="text-red-600 w-8 h-8" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {overdueReports.length}
              </div>
              <div className="text-sm text-gray-600">Overdue</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Filters</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
            <select 
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
              value={filters.status}
              onChange={(e) => setFilters({...filters, status: e.target.value})}
            >
              <option value="">All Status</option>
              <option value="Submitted">Submitted</option>
              <option value="In Progress">In Progress</option>
              <option value="Draft">Draft</option>
              <option value="Pending">Pending</option>
              <option value="Overdue">Overdue</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
            <select 
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
              value={filters.priority}
              onChange={(e) => setFilters({...filters, priority: e.target.value})}
            >
              <option value="">All Priorities</option>
              <option value="Critical">Critical</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select 
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
              value={filters.category}
              onChange={(e) => setFilters({...filters, category: e.target.value})}
            >
              <option value="">All Categories</option>
              <option value="Financial Statement">Financial Statement</option>
              <option value="Portfolio Management">Portfolio Management</option>
              <option value="Risk Management">Risk Management</option>
              <option value="Capital Management">Capital Management</option>
            </select>
          </div>
          <div className="flex items-end">
            <button
              onClick={() => setFilters({ status: '', priority: '', category: '' })}
              className="w-full px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
            >
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      {/* Reports Table */}
      <div className="bg-white rounded-lg shadow">
        <DataTable
          columns={columns}
          data={filteredReports}
          searchable={true}
          onRowClick={handleViewReport}
          actions={(row) => [
            {
              label: 'View',
              icon: FiEye,
              onClick: (e) => {
                e.stopPropagation();
                handleViewReport(row);
              }
            },
            {
              label: 'Edit',
              icon: FiEdit3,
              onClick: (e) => {
                e.stopPropagation();
                handleEditReport(row);
              }
            }
          ]}
        />
      </div>

      <ReportModal />
    </div>
  );
};

export default NRBReports;
