import React, { useState } from 'react';
import { FaFolder, FaFileAlt, FaEye, FaDownload, FaTrash, FaCheck, FaTimes, FaClock, FaExclamationTriangle, FaShieldAlt, FaUser, FaCalendarAlt, FaTag, FaSearch, FaFilter, FaUpload } from 'react-icons/fa';
import DataTable from "../../components/common/DataTable";
import ExportButtons from "../../components/common/ExportButtons";
import Modal from "../../components/common/Modal";
import { documentManagementData, getDocumentById, getDocumentsByStatus, documentStats } from '../../data/documentKycData';

const DocumentManagement = () => {
  const [selectedDocument, setSelectedDocument] = useState(null);
  const [showDocumentModal, setShowDocumentModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterType, setFilterType] = useState('all');

  // Filter documents based on search and filters
  const filteredDocuments = documentManagementData.filter(document => {
    const matchesSearch = 
      document.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      document.documentType.toLowerCase().includes(searchTerm.toLowerCase()) ||
      document.title.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = filterStatus === 'all' || document.status === filterStatus;
    const matchesType = filterType === 'all' || document.documentType === filterType;
    
    return matchesSearch && matchesStatus && matchesType;
  });

  const handleViewDocument = (documentId) => {
    const document = getDocumentById(documentId);
    setSelectedDocument(document);
    setShowDocumentModal(true);
  };

  const handleApproveDocument = (documentId) => {
    // Implement document approval logic
    console.log('Approving document:', documentId);
  };

  const handleRejectDocument = (documentId) => {
    // Implement document rejection logic
    console.log('Rejecting document:', documentId);
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Verified': return <FaCheck className="text-green-500" />;
      case 'Under Review': return <FaClock className="text-yellow-500" />;
      case 'Rejected': return <FaTimes className="text-red-500" />;
      case 'Active': return <FaShieldAlt className="text-blue-500" />;
      default: return <FaClock className="text-gray-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Verified': return 'bg-green-100 text-green-800';
      case 'Under Review': return 'bg-yellow-100 text-yellow-800';
      case 'Rejected': return 'bg-red-100 text-red-800';
      case 'Active': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High': return 'bg-red-100 text-red-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const columns = [
    {
      key: 'documentId',
      header: 'Document ID',
      render: (value, row) => (
        <div className="flex items-center space-x-2">
          <FaFileAlt className="text-gray-400" />
          <span className="font-medium text-blue-600">{value}</span>
        </div>
      )
    },
    {
      key: 'customerName',
      header: 'Customer',
      render: (value, row) => (
        <div>
          <div className="font-medium text-gray-900">{value}</div>
          <div className="text-sm text-gray-500">{row.customerId}</div>
        </div>
      )
    },
    {
      key: 'documentType',
      header: 'Document Type',
      render: (value) => (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
          {value}
        </span>
      )
    },
    {
      key: 'title',
      header: 'Title',
      render: (value) => (
        <div className="max-w-xs truncate" title={value}>
          {value}
        </div>
      )
    },
    {
      key: 'status',
      header: 'Status',
      render: (value) => (
        <div className="flex items-center space-x-2">
          {getStatusIcon(value)}
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(value)}`}>
            {value}
          </span>
        </div>
      )
    },
    {
      key: 'priority',
      header: 'Priority',
      render: (value) => (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(value)}`}>
          {value}
        </span>
      )
    },
    {
      key: 'createdDate',
      header: 'Created Date',
      render: (value) => new Date(value).toLocaleDateString('en-US')
    },
    {
      key: 'fileCount',
      header: 'Files',
      render: (value) => (
        <span className="inline-flex items-center px-2 py-1 rounded text-xs bg-gray-100 text-gray-800">
          {value} files
        </span>
      )
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (_, row) => (
        <div className="flex space-x-2">
          <button
            onClick={() => handleViewDocument(row.id)}
            className="text-blue-600 hover:text-blue-800 transition-colors"
            title="View Document"
          >
            <FaEye />
          </button>
          <button
            onClick={() => handleApproveDocument(row.id)}
            className="text-green-600 hover:text-green-800 transition-colors"
            title="Approve Document"
          >
            <FaCheck />
          </button>
          <button
            onClick={() => handleRejectDocument(row.id)}
            className="text-red-600 hover:text-red-800 transition-colors"
            title="Reject Document"
          >
            <FaTimes />
          </button>
        </div>
      )
    }
  ];

  const stats = [
    {
      title: 'Total Documents',
      value: documentStats.documents.total,
      icon: <FaFolder className="text-blue-600" />,
      color: 'bg-blue-50'
    },
    {
      title: 'Verified',
      value: documentStats.documents.verified,
      icon: <FaCheck className="text-green-600" />,
      color: 'bg-green-50'
    },
    {
      title: 'Pending Review',
      value: documentStats.documents.pending,
      icon: <FaClock className="text-yellow-600" />,
      color: 'bg-yellow-50'
    },
    {
      title: 'Rejected',
      value: documentStats.documents.rejected,
      icon: <FaTimes className="text-red-600" />,
      color: 'bg-red-50'
    }
  ];

  return (
    <div className="document-management-container">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Document Management</h1>
          <p className="page-subtitle">
            Manage customer documents and verification processes
          </p>
        </div>
        <div className="header-actions">
          <button className="btn-primary">
            <FaUpload className="mr-2" />
            Upload Document
          </button>
          <ExportButtons 
            data={filteredDocuments}
            filename="document_management"
            title="Document Management Report"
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
            placeholder="Search documents..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        
        <div className="filter-group">
          <div className="filter-item">
            <FaFilter className="filter-icon" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Status</option>
              <option value="Verified">Verified</option>
              <option value="Under Review">Under Review</option>
              <option value="Rejected">Rejected</option>
              <option value="Active">Active</option>
            </select>
          </div>
          
          <div className="filter-item">
            <FaTag className="filter-icon" />
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Types</option>
              <option value="KYC Documents">KYC Documents</option>
              <option value="Loan Documents">Loan Documents</option>
              <option value="Business Documents">Business Documents</option>
              <option value="Insurance Documents">Insurance Documents</option>
            </select>
          </div>
        </div>
      </div>

      {/* Documents Table */}
      <div className="table-container">
        <DataTable
          columns={columns}
          data={filteredDocuments}
          searchable={false}
          pagination={true}
        />
      </div>

      {/* Document Details Modal */}
      <Modal
        isOpen={showDocumentModal}
        onClose={() => setShowDocumentModal(false)}
        title={selectedDocument ? `Document Details - ${selectedDocument.documentId}` : 'Document Details'}
        size="large"
      >
        {selectedDocument && (
          <div className="document-details-modal">
            {/* Basic Information */}
            <div className="document-section">
              <h3 className="section-title">Basic Information</h3>
              <div className="info-grid">
                <div className="info-item">
                  <label>Document ID:</label>
                  <span>{selectedDocument.documentId}</span>
                </div>
                <div className="info-item">
                  <label>Customer:</label>
                  <span>{selectedDocument.customerName}</span>
                </div>
                <div className="info-item">
                  <label>Document Type:</label>
                  <span>{selectedDocument.documentType}</span>
                </div>
                <div className="info-item">
                  <label>Category:</label>
                  <span>{selectedDocument.category}</span>
                </div>
                <div className="info-item">
                  <label>Status:</label>
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(selectedDocument.status)}
                    <span className={`px-2 py-1 rounded text-xs ${getStatusColor(selectedDocument.status)}`}>
                      {selectedDocument.status}
                    </span>
                  </div>
                </div>
                <div className="info-item">
                  <label>Priority:</label>
                  <span className={`px-2 py-1 rounded text-xs ${getPriorityColor(selectedDocument.priority)}`}>
                    {selectedDocument.priority}
                  </span>
                </div>
                <div className="info-item">
                  <label>Branch:</label>
                  <span>{selectedDocument.branch}</span>
                </div>
                <div className="info-item">
                  <label>File Size:</label>
                  <span>{selectedDocument.fileSize}</span>
                </div>
              </div>
            </div>

            {/* Document Files */}
            <div className="document-section">
              <h3 className="section-title">Document Files</h3>
              <div className="files-list">
                {selectedDocument.documents.map((doc, index) => (
                  <div key={index} className="file-item">
                    <div className="file-info">
                      <FaFileAlt className="file-icon" />
                      <div>
                        <div className="file-name">{doc.name}</div>
                        <div className="file-details">
                          {doc.type} • {doc.size} • {doc.uploadDate}
                        </div>
                      </div>
                    </div>
                    <div className="file-status">
                      <span className={`status-badge ${getStatusColor(doc.status)}`}>
                        {doc.status}
                      </span>
                      <div className="file-actions">
                        <button className="action-btn" title="View">
                          <FaEye />
                        </button>
                        <button className="action-btn" title="Download">
                          <FaDownload />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Compliance Checks */}
            <div className="document-section">
              <h3 className="section-title">Compliance Checks</h3>
              <div className="compliance-grid">
                {Object.entries(selectedDocument.complianceChecks).map(([check, status]) => (
                  <div key={check} className="compliance-item">
                    <div className="compliance-check">
                      {status ? (
                        <FaCheck className="text-green-500" />
                      ) : (
                        <FaTimes className="text-red-500" />
                      )}
                      <span className="compliance-label">
                        {check.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                      </span>
                    </div>
                    <span className={`compliance-status ${status ? 'text-green-600' : 'text-red-600'}`}>
                      {status ? 'Passed' : 'Failed'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Notes and Comments */}
            <div className="document-section">
              <h3 className="section-title">Notes & Comments</h3>
              <div className="notes-content">
                <p>{selectedDocument.notes}</p>
              </div>
            </div>

            {/* Tags */}
            <div className="document-section">
              <h3 className="section-title">Tags</h3>
              <div className="tags-list">
                {selectedDocument.tags.map((tag, index) => (
                  <span key={index} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default DocumentManagement;
