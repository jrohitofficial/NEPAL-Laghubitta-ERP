import React, { useState } from 'react';
import { 
  FiPlus, 
  FiEdit3, 
  FiCalendar, 
  FiUsers, 
  FiTarget, 
  FiTrendingUp,
  FiDollarSign,
  FiClock,
  FiMapPin
} from 'react-icons/fi';
import DataTable from '../../components/common/DataTable';
import Modal from '../../components/common/Modal';
import ExportButtons from '../../components/common/ExportButtons';
import { projectsData } from '../../data/projectBudgetData';

const ProjectPlanning = () => {
  const [projects, setProjects] = useState(projectsData);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState('view');
  const [filters, setFilters] = useState({
    status: '',
    priority: '',
    type: ''
  });

  const handleAddProject = () => {
    setSelectedProject(null);
    setModalType('add');
    setIsModalOpen(true);
  };

  const handleEditProject = (project) => {
    setSelectedProject(project);
    setModalType('edit');
    setIsModalOpen(true);
  };

  const handleViewProject = (project) => {
    setSelectedProject(project);
    setModalType('view');
    setIsModalOpen(true);
  };

  const getStatusColor = (status) => {
    const colors = {
      'Active': 'bg-green-100 text-green-800',
      'Planning': 'bg-blue-100 text-blue-800',
      'Completed': 'bg-gray-100 text-gray-800',
      'On Hold': 'bg-yellow-100 text-yellow-800',
      'Cancelled': 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getPriorityColor = (priority) => {
    const colors = {
      'High': 'text-red-600',
      'Medium': 'text-yellow-600',
      'Low': 'text-green-600'
    };
    return colors[priority] || 'text-gray-600';
  };

  const filteredProjects = projects.filter(project => {
    return (!filters.status || project.status === filters.status) &&
           (!filters.priority || project.priority === filters.priority) &&
           (!filters.type || project.type === filters.type);
  });

  const columns = [
    {
      key: 'id',
      label: 'Project ID',
      sortable: true
    },
    {
      key: 'name',
      label: 'Project Name',
      sortable: true,
      render: (value, row) => (
        <div>
          <div className="font-medium text-gray-900">{value}</div>
          <div className="text-sm text-gray-500">{row.type}</div>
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
      key: 'progress',
      label: 'Progress',
      render: (value) => (
        <div className="flex items-center space-x-2">
          <div className="flex-1 bg-gray-200 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${value}%` }}
            ></div>
          </div>
          <span className="text-sm font-medium text-gray-600">{value}%</span>
        </div>
      )
    },
    {
      key: 'budget',
      label: 'Budget Status',
      render: (value) => (
        <div>
          <div className="text-sm font-medium">
            NPR {(value.spent / 1000000).toFixed(1)}M / {(value.allocated / 1000000).toFixed(1)}M
          </div>
          <div className="text-xs text-gray-500">
            {value.utilizationPercent}% utilized
          </div>
        </div>
      )
    },
    {
      key: 'manager',
      label: 'Manager',
      sortable: true
    },
    {
      key: 'endDate',
      label: 'End Date',
      sortable: true,
      render: (value) => new Date(value).toLocaleDateString('en-GB')
    }
  ];

  const ProjectModal = () => (
    <Modal 
      isOpen={isModalOpen} 
      onClose={() => setIsModalOpen(false)}
      title={modalType === 'add' ? 'Add New Project' : 
             modalType === 'edit' ? 'Edit Project' : 
             'Project Details'}
      size="4xl"
    >
      {selectedProject && modalType === 'view' && (
        <div className="space-y-6">
          {/* Project Header */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-semibold text-gray-900">{selectedProject.name}</h3>
                <p className="text-gray-600 mt-1">{selectedProject.description}</p>
                <div className="flex items-center space-x-4 mt-3">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedProject.status)}`}>
                    {selectedProject.status}
                  </span>
                  <span className={`font-medium ${getPriorityColor(selectedProject.priority)}`}>
                    {selectedProject.priority} Priority
                  </span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-blue-600">{selectedProject.progress}%</div>
                <div className="text-sm text-gray-600">Complete</div>
              </div>
            </div>
          </div>

          {/* Project Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-white rounded-lg border p-4">
              <div className="flex items-center space-x-3">
                <FiDollarSign className="text-green-600 w-8 h-8" />
                <div>
                  <div className="text-sm text-gray-600">Budget</div>
                  <div className="text-lg font-semibold">NPR {(selectedProject.budget.allocated / 1000000).toFixed(1)}M</div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg border p-4">
              <div className="flex items-center space-x-3">
                <FiUsers className="text-blue-600 w-8 h-8" />
                <div>
                  <div className="text-sm text-gray-600">Beneficiaries</div>
                  <div className="text-lg font-semibold">{selectedProject.beneficiaries.toLocaleString()}</div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg border p-4">
              <div className="flex items-center space-x-3">
                <FiCalendar className="text-purple-600 w-8 h-8" />
                <div>
                  <div className="text-sm text-gray-600">Duration</div>
                  <div className="text-lg font-semibold">
                    {Math.ceil((new Date(selectedProject.endDate) - new Date(selectedProject.startDate)) / (1000 * 60 * 60 * 24 * 30))} months
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg border p-4">
              <div className="flex items-center space-x-3">
                <FiMapPin className="text-orange-600 w-8 h-8" />
                <div>
                  <div className="text-sm text-gray-600">Location</div>
                  <div className="text-lg font-semibold">{selectedProject.location}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Milestones */}
          <div className="bg-white rounded-lg border">
            <div className="px-6 py-4 border-b">
              <h4 className="text-lg font-medium">Project Milestones</h4>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {selectedProject.milestones.map((milestone, index) => (
                  <div key={index} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                    <div className={`w-3 h-3 rounded-full ${
                      milestone.status === 'Completed' ? 'bg-green-500' :
                      milestone.status === 'In Progress' ? 'bg-blue-500' : 'bg-gray-300'
                    }`}></div>
                    <div className="flex-1">
                      <div className="font-medium">{milestone.name}</div>
                      <div className="text-sm text-gray-600">
                        {milestone.status} • Due: {new Date(milestone.date).toLocaleDateString('en-GB')}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">NPR {(milestone.budget / 1000000).toFixed(2)}M</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Budget Breakdown */}
          <div className="bg-white rounded-lg border">
            <div className="px-6 py-4 border-b">
              <h4 className="text-lg font-medium">Budget Analysis</h4>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">
                    NPR {(selectedProject.budget.allocated / 1000000).toFixed(2)}M
                  </div>
                  <div className="text-sm text-gray-600">Total Allocated</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">
                    NPR {(selectedProject.budget.spent / 1000000).toFixed(2)}M
                  </div>
                  <div className="text-sm text-gray-600">Amount Spent</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600">
                    NPR {(selectedProject.budget.remaining / 1000000).toFixed(2)}M
                  </div>
                  <div className="text-sm text-gray-600">Remaining</div>
                </div>
              </div>
              <div className="mt-4">
                <div className="flex justify-between text-sm mb-2">
                  <span>Budget Utilization</span>
                  <span>{selectedProject.budget.utilizationPercent}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-green-500 h-3 rounded-full"
                    style={{ width: `${selectedProject.budget.utilizationPercent}%` }}
                  ></div>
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
                Project Name
              </label>
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter project name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Project Type
              </label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                <option value="">Select type</option>
                <option value="Development Project">Development Project</option>
                <option value="Technology Project">Technology Project</option>
                <option value="HR Development">HR Development</option>
                <option value="Infrastructure">Infrastructure</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Status
              </label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                <option value="Planning">Planning</option>
                <option value="Active">Active</option>
                <option value="On Hold">On Hold</option>
                <option value="Completed">Completed</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Priority
              </label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Budget (NPR)
              </label>
              <input
                type="number"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="0"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Start Date
              </label>
              <input
                type="date"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                End Date
              </label>
              <input
                type="date"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter project description"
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
              {modalType === 'add' ? 'Create Project' : 'Update Project'}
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
          <h1 className="text-2xl font-bold text-gray-900">Project Planning</h1>
          <p className="text-gray-600 mt-1">Manage and track organizational projects</p>
        </div>
        <div className="flex space-x-3">
          <ExportButtons data={filteredProjects} filename="projects" />
          <button
            onClick={handleAddProject}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <FiPlus className="w-4 h-4" />
            <span>Add Project</span>
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3">
            <FiTarget className="text-blue-600 w-8 h-8" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {projects.length}
              </div>
              <div className="text-sm text-gray-600">Total Projects</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3">
            <FiTrendingUp className="text-green-600 w-8 h-8" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {projects.filter(p => p.status === 'Active').length}
              </div>
              <div className="text-sm text-gray-600">Active Projects</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3">
            <FiDollarSign className="text-purple-600 w-8 h-8" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                NPR {(projects.reduce((sum, p) => sum + p.budget.allocated, 0) / 1000000).toFixed(1)}M
              </div>
              <div className="text-sm text-gray-600">Total Budget</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3">
            <FiUsers className="text-orange-600 w-8 h-8" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {projects.reduce((sum, p) => sum + p.beneficiaries, 0).toLocaleString()}
              </div>
              <div className="text-sm text-gray-600">Beneficiaries</div>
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
              <option value="Active">Active</option>
              <option value="Planning">Planning</option>
              <option value="Completed">Completed</option>
              <option value="On Hold">On Hold</option>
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
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
            <select 
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
              value={filters.type}
              onChange={(e) => setFilters({...filters, type: e.target.value})}
            >
              <option value="">All Types</option>
              <option value="Development Project">Development Project</option>
              <option value="Technology Project">Technology Project</option>
              <option value="HR Development">HR Development</option>
            </select>
          </div>
          <div className="flex items-end">
            <button
              onClick={() => setFilters({ status: '', priority: '', type: '' })}
              className="w-full px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
            >
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      {/* Projects Table */}
      <div className="bg-white rounded-lg shadow">
        <DataTable
          columns={columns}
          data={filteredProjects}
          searchable={true}
          onRowClick={handleViewProject}
          actions={(row) => [
            {
              label: 'Edit',
              icon: FiEdit3,
              onClick: (e) => {
                e.stopPropagation();
                handleEditProject(row);
              }
            }
          ]}
        />
      </div>

      <ProjectModal />
    </div>
  );
};

export default ProjectPlanning;
