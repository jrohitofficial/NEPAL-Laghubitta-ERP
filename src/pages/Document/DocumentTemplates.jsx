import React, { useState } from 'react';
import { FaFileAlt, FaDownload, FaCopy, FaEdit, FaTrash, FaEye, FaPlus, FaCode, FaLanguage, FaCalendarAlt, FaUser, FaSearch, FaFilter, FaTags } from 'react-icons/fa';
import DataTable from "../../components/common/DataTable";
import ExportButtons from "../../components/common/ExportButtons";
import Modal from "../../components/common/Modal";
import { documentTemplatesData, getTemplateById, documentStats } from '../../data/documentKycData';

const DocumentTemplates = () => {
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [showTemplateModal, setShowTemplateModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  // Filter templates based on search and filters
  const filteredTemplates = documentTemplatesData.filter(template => {
    const matchesSearch = 
      template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      template.templateId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      template.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = filterCategory === 'all' || template.category === filterCategory;
    const matchesStatus = filterStatus === 'all' || template.status === filterStatus;
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const handleViewTemplate = (templateId) => {
    const template = getTemplateById(templateId);
    setSelectedTemplate(template);
    setShowTemplateModal(true);
  };

  const handleDownloadTemplate = (templateId) => {
    // Implement template download logic
    console.log('Downloading template:', templateId);
  };

  const handleEditTemplate = (templateId) => {
    // Implement template edit logic
    console.log('Editing template:', templateId);
  };

  const handleDeleteTemplate = (templateId) => {
    // Implement template delete logic
    console.log('Deleting template:', templateId);
  };

  const handleDuplicateTemplate = (templateId) => {
    // Implement template duplication logic
    console.log('Duplicating template:', templateId);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800';
      case 'Draft': return 'bg-yellow-100 text-yellow-800';
      case 'Archived': return 'bg-gray-100 text-gray-800';
      default: return 'bg-blue-100 text-blue-800';
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'KYC Forms': return 'bg-blue-100 text-blue-800';
      case 'Loan Forms': return 'bg-green-100 text-green-800';
      case 'Verification Forms': return 'bg-purple-100 text-purple-800';
      case 'Certificates': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getFieldTypeIcon = (type) => {
    switch (type) {
      case 'Text': return <FaFileAlt className="text-blue-500" />;
      case 'Number': return <FaCode className="text-green-500" />;
      case 'Date': return <FaCalendarAlt className="text-purple-500" />;
      case 'Email': return <FaUser className="text-red-500" />;
      case 'Select': return <FaFilter className="text-yellow-500" />;
      case 'Textarea': return <FaFileAlt className="text-indigo-500" />;
      case 'File Upload': return <FaDownload className="text-orange-500" />;
      case 'Signature': return <FaEdit className="text-pink-500" />;
      default: return <FaFileAlt className="text-gray-500" />;
    }
  };

  const columns = [
    {
      key: 'templateId',
      header: 'Template ID',
      render: (value, row) => (
        <div className="flex items-center space-x-2">
          <FaFileAlt className="text-gray-400" />
          <span className="font-medium text-blue-600">{value}</span>
        </div>
      )
    },
    {
      key: 'name',
      header: 'Template Name',
      render: (value, row) => (
        <div>
          <div className="font-medium text-gray-900">{value}</div>
          <div className="text-sm text-gray-500">{row.description}</div>
        </div>
      )
    },
    {
      key: 'category',
      header: 'Category',
      render: (value) => (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getCategoryColor(value)}`}>
          {value}
        </span>
      )
    },
    {
      key: 'version',
      header: 'Version',
      render: (value) => (
        <span className="inline-flex items-center px-2 py-1 rounded text-xs bg-gray-100 text-gray-800">
          v{value}
        </span>
      )
    },
    {
      key: 'status',
      header: 'Status',
      render: (value) => (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(value)}`}>
          {value}
        </span>
      )
    },
    {
      key: 'language',
      header: 'Language',
      render: (value) => (
        <div className="flex items-center space-x-1">
          <FaLanguage className="text-gray-400 text-sm" />
          <span className="text-sm">{value}</span>
        </div>
      )
    },
    {
      key: 'downloadCount',
      header: 'Downloads',
      render: (value) => (
        <span className="text-sm font-medium text-gray-900">{value}</span>
      )
    },
    {
      key: 'lastModified',
      header: 'Last Modified',
      render: (value) => new Date(value).toLocaleDateString('en-US')
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (_, row) => (
        <div className="flex space-x-2">
          <button
            onClick={() => handleViewTemplate(row.id)}
            className="text-blue-600 hover:text-blue-800 transition-colors"
            title="View Template"
          >
            <FaEye />
          </button>
          <button
            onClick={() => handleDownloadTemplate(row.id)}
            className="text-green-600 hover:text-green-800 transition-colors"
            title="Download Template"
          >
            <FaDownload />
          </button>
          <button
            onClick={() => handleDuplicateTemplate(row.id)}
            className="text-purple-600 hover:text-purple-800 transition-colors"
            title="Duplicate Template"
          >
            <FaCopy />
          </button>
          <button
            onClick={() => handleEditTemplate(row.id)}
            className="text-yellow-600 hover:text-yellow-800 transition-colors"
            title="Edit Template"
          >
            <FaEdit />
          </button>
        </div>
      )
    }
  ];

  const stats = [
    {
      title: 'Total Templates',
      value: documentStats.templates.total,
      icon: <FaFileAlt className="text-blue-600" />,
      color: 'bg-blue-50'
    },
    {
      title: 'Active Templates',
      value: documentStats.templates.active,
      icon: <FaCode className="text-green-600" />,
      color: 'bg-green-50'
    },
    {
      title: 'Total Downloads',
      value: documentStats.templates.totalDownloads,
      icon: <FaDownload className="text-purple-600" />,
      color: 'bg-purple-50'
    },
    {
      title: 'Categories',
      value: [...new Set(documentTemplatesData.map(t => t.category))].length,
      icon: <FaTags className="text-orange-600" />,
      color: 'bg-orange-50'
    }
  ];

  const categories = [...new Set(documentTemplatesData.map(template => template.category))];

  return (
    <div className="document-templates-container">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Document Templates</h1>
          <p className="page-subtitle">
            Manage and organize document templates for efficient processing
          </p>
        </div>
        <div className="header-actions">
          <button className="btn-primary">
            <FaPlus className="mr-2" />
            Create Template
          </button>
          <ExportButtons 
            data={filteredTemplates}
            filename="document_templates"
            title="Document Templates Report"
          />
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className={`stat-card ${stat.color}`}>
            <div className="stat-icon">
              {stat.icon}
            </div>
            <div className="stat-content">
              <div className="stat-value">{stat.value}</div>
              <div className="stat-title">{stat.title}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Filters and Search */}
      <div className="filters-section">
        <div className="search-box">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search templates..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        
        <div className="filter-group">
          <div className="filter-item">
            <FaFilter className="filter-icon" />
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Categories</option>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
          
          <div className="filter-item">
            <FaTags className="filter-icon" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Status</option>
              <option value="Active">Active</option>
              <option value="Draft">Draft</option>
              <option value="Archived">Archived</option>
            </select>
          </div>
        </div>
      </div>

      {/* Templates Table */}
      <div className="table-container">
        <DataTable
          columns={columns}
          data={filteredTemplates}
          searchable={false}
          pagination={true}
        />
      </div>

      {/* Template Details Modal */}
      <Modal
        isOpen={showTemplateModal}
        onClose={() => setShowTemplateModal(false)}
        title={selectedTemplate ? `Template Details - ${selectedTemplate.name}` : 'Template Details'}
        size="extra-large"
      >
        {selectedTemplate && (
          <div className="template-details-modal">
            {/* Basic Information */}
            <div className="template-section">
              <h3 className="section-title">Template Information</h3>
              <div className="info-grid">
                <div className="info-item">
                  <label>Template ID:</label>
                  <span>{selectedTemplate.templateId}</span>
                </div>
                <div className="info-item">
                  <label>Name:</label>
                  <span>{selectedTemplate.name}</span>
                </div>
                <div className="info-item">
                  <label>Category:</label>
                  <span className={`px-2 py-1 rounded text-xs ${getCategoryColor(selectedTemplate.category)}`}>
                    {selectedTemplate.category}
                  </span>
                </div>
                <div className="info-item">
                  <label>Type:</label>
                  <span>{selectedTemplate.type}</span>
                </div>
                <div className="info-item">
                  <label>Version:</label>
                  <span>v{selectedTemplate.version}</span>
                </div>
                <div className="info-item">
                  <label>Status:</label>
                  <span className={`px-2 py-1 rounded text-xs ${getStatusColor(selectedTemplate.status)}`}>
                    {selectedTemplate.status}
                  </span>
                </div>
                <div className="info-item">
                  <label>Language:</label>
                  <span>{selectedTemplate.language}</span>
                </div>
                <div className="info-item">
                  <label>Usage:</label>
                  <span>{selectedTemplate.usage}</span>
                </div>
                <div className="info-item">
                  <label>File Size:</label>
                  <span>{selectedTemplate.fileSize}</span>
                </div>
                <div className="info-item">
                  <label>Downloads:</label>
                  <span>{selectedTemplate.downloadCount}</span>
                </div>
                <div className="info-item">
                  <label>Created By:</label>
                  <span>{selectedTemplate.createdBy}</span>
                </div>
                <div className="info-item">
                  <label>Approved By:</label>
                  <span>{selectedTemplate.approvedBy}</span>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="template-section">
              <h3 className="section-title">Description</h3>
              <div className="template-description">
                <p>{selectedTemplate.description}</p>
              </div>
            </div>

            {/* Template Fields */}
            <div className="template-section">
              <h3 className="section-title">Template Fields</h3>
              <div className="fields-list">
                {selectedTemplate.fields.map((field, index) => (
                  <div key={index} className="field-item">
                    <div className="field-header">
                      <div className="field-type">
                        {getFieldTypeIcon(field.type)}
                        <span className="field-name">{field.name}</span>
                        {field.required && (
                          <span className="required-indicator">*</span>
                        )}
                      </div>
                      <span className={`field-type-badge ${field.required ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800'}`}>
                        {field.type}
                      </span>
                    </div>
                    <div className="field-validation">
                      <span className="validation-label">Validation:</span>
                      <span className="validation-rule">{field.validation}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Template Tags */}
            <div className="template-section">
              <h3 className="section-title">Tags</h3>
              <div className="tags-list">
                {selectedTemplate.tags.map((tag, index) => (
                  <span key={index} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Template Actions */}
            <div className="template-section">
              <h3 className="section-title">Actions</h3>
              <div className="template-actions">
                <button 
                  className="action-btn primary"
                  onClick={() => handleDownloadTemplate(selectedTemplate.id)}
                >
                  <FaDownload className="mr-2" />
                  Download Template
                </button>
                <button 
                  className="action-btn secondary"
                  onClick={() => handleDuplicateTemplate(selectedTemplate.id)}
                >
                  <FaCopy className="mr-2" />
                  Duplicate Template
                </button>
                <button 
                  className="action-btn warning"
                  onClick={() => handleEditTemplate(selectedTemplate.id)}
                >
                  <FaEdit className="mr-2" />
                  Edit Template
                </button>
                <button 
                  className="action-btn danger"
                  onClick={() => handleDeleteTemplate(selectedTemplate.id)}
                >
                  <FaTrash className="mr-2" />
                  Delete Template
                </button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default DocumentTemplates;
