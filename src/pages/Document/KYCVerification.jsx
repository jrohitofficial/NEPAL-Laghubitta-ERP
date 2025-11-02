import React, { useState } from 'react';
import { FaUser, FaIdCard, FaCheck, FaTimes, FaClock, FaEye, FaFingerprint, FaShieldAlt, FaExclamationTriangle, FaCamera, FaFileAlt, FaSearch, FaFilter, FaUserCheck } from 'react-icons/fa';
import DataTable from "../../components/common/DataTable";
import ExportButtons from "../../components/common/ExportButtons";
import Modal from "../../components/common/Modal";
import { kycVerificationData, getKYCById, documentStats } from '../../data/documentKycData';

const KYCVerification = () => {
  const [selectedKyc, setSelectedKyc] = useState(null);
  const [showKycModal, setShowKycModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterRisk, setFilterRisk] = useState('all');

  // Filter KYC records based on search and filters
  const filteredKyc = kycVerificationData.filter(kyc => {
    const matchesSearch = 
      kyc.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      kyc.kycId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      kyc.customerId.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = filterStatus === 'all' || kyc.status === filterStatus;
    const matchesRisk = filterRisk === 'all' || kyc.riskScore === filterRisk;
    
    return matchesSearch && matchesStatus && matchesRisk;
  });

  const handleViewKyc = (kycId) => {
    const kyc = getKYCById(kycId);
    setSelectedKyc(kyc);
    setShowKycModal(true);
  };

  const handleApproveKyc = (kycId) => {
    // Implement KYC approval logic
    console.log('Approving KYC:', kycId);
  };

  const handleRejectKyc = (kycId) => {
    // Implement KYC rejection logic
    console.log('Rejecting KYC:', kycId);
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Verified': return <FaCheck className="text-green-500" />;
      case 'Pending': return <FaClock className="text-yellow-500" />;
      case 'Rejected': return <FaTimes className="text-red-500" />;
      default: return <FaClock className="text-gray-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Verified': return 'bg-green-100 text-green-800';
      case 'Pending': return 'bg-yellow-100 text-yellow-800';
      case 'Rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getRiskColor = (risk) => {
    switch (risk) {
      case 'Low': return 'bg-green-100 text-green-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'High': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getVerificationLevelColor = (level) => {
    switch (level) {
      case 'Full KYC': return 'bg-blue-100 text-blue-800';
      case 'Basic KYC': return 'bg-indigo-100 text-indigo-800';
      case 'Minimal KYC': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStepStatusIcon = (status) => {
    switch (status) {
      case 'Completed': return <FaCheck className="text-green-500" />;
      case 'Pending': return <FaClock className="text-yellow-500" />;
      case 'Not Started': return <FaTimes className="text-gray-400" />;
      default: return <FaClock className="text-gray-400" />;
    }
  };

  const columns = [
    {
      key: 'kycId',
      header: 'KYC ID',
      render: (value, row) => (
        <div className="flex items-center space-x-2">
          <FaIdCard className="text-gray-400" />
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
      key: 'verificationLevel',
      header: 'KYC Level',
      render: (value) => (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getVerificationLevelColor(value)}`}>
          {value}
        </span>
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
      key: 'riskScore',
      header: 'Risk Score',
      render: (value) => (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getRiskColor(value)}`}>
          {value}
        </span>
      )
    },
    {
      key: 'initiatedDate',
      header: 'Initiated Date',
      render: (value) => new Date(value).toLocaleDateString('en-US')
    },
    {
      key: 'verifierName',
      header: 'Verifier',
      render: (value) => (
        <div className="flex items-center space-x-2">
          <FaUser className="text-gray-400 text-sm" />
          <span>{value}</span>
        </div>
      )
    },
    {
      key: 'branch',
      header: 'Branch',
      render: (value) => (
        <span className="text-sm text-gray-600">{value}</span>
      )
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (_, row) => (
        <div className="flex space-x-2">
          <button
            onClick={() => handleViewKyc(row.id)}
            className="text-blue-600 hover:text-blue-800 transition-colors"
            title="View KYC Details"
          >
            <FaEye />
          </button>
          {row.status === 'Pending' && (
            <>
              <button
                onClick={() => handleApproveKyc(row.id)}
                className="text-green-600 hover:text-green-800 transition-colors"
                title="Approve KYC"
              >
                <FaCheck />
              </button>
              <button
                onClick={() => handleRejectKyc(row.id)}
                className="text-red-600 hover:text-red-800 transition-colors"
                title="Reject KYC"
              >
                <FaTimes />
              </button>
            </>
          )}
        </div>
      )
    }
  ];

  const stats = [
    {
      title: 'Total KYC',
      value: documentStats.kyc.total,
      icon: <FaIdCard className="text-blue-600" />,
      color: 'bg-blue-50'
    },
    {
      title: 'Verified',
      value: documentStats.kyc.verified,
      icon: <FaUserCheck className="text-green-600" />,
      color: 'bg-green-50'
    },
    {
      title: 'Pending',
      value: documentStats.kyc.pending,
      icon: <FaClock className="text-yellow-600" />,
      color: 'bg-yellow-50'
    },
    {
      title: 'Expired',
      value: documentStats.kyc.expired,
      icon: <FaExclamationTriangle className="text-red-600" />,
      color: 'bg-red-50'
    }
  ];

  return (
    <div className="kyc-verification-container">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">KYC Verification</h1>
          <p className="page-subtitle">
            Customer identity verification and compliance management
          </p>
        </div>
        <div className="header-actions">
          <button className="btn-primary">
            <FaUserCheck className="mr-2" />
            New KYC Verification
          </button>
          <ExportButtons 
            data={filteredKyc}
            filename="kyc_verification"
            title="KYC Verification Report"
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
            placeholder="Search KYC records..."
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
              <option value="Pending">Pending</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
          
          <div className="filter-item">
            <FaShieldAlt className="filter-icon" />
            <select
              value={filterRisk}
              onChange={(e) => setFilterRisk(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Risk Levels</option>
              <option value="Low">Low Risk</option>
              <option value="Medium">Medium Risk</option>
              <option value="High">High Risk</option>
            </select>
          </div>
        </div>
      </div>

      {/* KYC Table */}
      <div className="table-container">
        <DataTable
          columns={columns}
          data={filteredKyc}
          searchable={false}
          pagination={true}
        />
      </div>

      {/* KYC Details Modal */}
      <Modal
        isOpen={showKycModal}
        onClose={() => setShowKycModal(false)}
        title={selectedKyc ? `KYC Details - ${selectedKyc.kycId}` : 'KYC Details'}
        size="extra-large"
      >
        {selectedKyc && (
          <div className="kyc-details-modal">
            {/* Basic KYC Information */}
            <div className="kyc-section">
              <h3 className="section-title">KYC Information</h3>
              <div className="info-grid">
                <div className="info-item">
                  <label>KYC ID:</label>
                  <span>{selectedKyc.kycId}</span>
                </div>
                <div className="info-item">
                  <label>Customer:</label>
                  <span>{selectedKyc.customerName}</span>
                </div>
                <div className="info-item">
                  <label>Verification Level:</label>
                  <span className={`px-2 py-1 rounded text-xs ${getVerificationLevelColor(selectedKyc.verificationLevel)}`}>
                    {selectedKyc.verificationLevel}
                  </span>
                </div>
                <div className="info-item">
                  <label>Status:</label>
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(selectedKyc.status)}
                    <span className={`px-2 py-1 rounded text-xs ${getStatusColor(selectedKyc.status)}`}>
                      {selectedKyc.status}
                    </span>
                  </div>
                </div>
                <div className="info-item">
                  <label>Risk Score:</label>
                  <span className={`px-2 py-1 rounded text-xs ${getRiskColor(selectedKyc.riskScore)}`}>
                    {selectedKyc.riskScore}
                  </span>
                </div>
                <div className="info-item">
                  <label>Verifier:</label>
                  <span>{selectedKyc.verifierName}</span>
                </div>
                <div className="info-item">
                  <label>Branch:</label>
                  <span>{selectedKyc.branch}</span>
                </div>
                <div className="info-item">
                  <label>Expiry Date:</label>
                  <span>{new Date(selectedKyc.expiryDate).toLocaleDateString('en-US')}</span>
                </div>
              </div>
            </div>

            {/* Verification Steps */}
            <div className="kyc-section">
              <h3 className="section-title">Verification Steps</h3>
              <div className="verification-steps">
                {selectedKyc.verificationSteps.map((step, index) => (
                  <div key={index} className="verification-step">
                    <div className="step-header">
                      <div className="step-status">
                        {getStepStatusIcon(step.status)}
                        <span className="step-name">{step.step}</span>
                      </div>
                      <div className="step-info">
                        <span className="step-date">
                          {step.date ? new Date(step.date).toLocaleDateString('en-US') : 'Pending'}
                        </span>
                        <span className={`step-status-badge ${getStatusColor(step.status)}`}>
                          {step.status}
                        </span>
                      </div>
                    </div>
                    {step.notes && (
                      <div className="step-notes">
                        {step.notes}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Document Verification */}
            <div className="kyc-section">
              <h3 className="section-title">Document Verification</h3>
              <div className="document-verification-grid">
                {Object.entries(selectedKyc.documents).map(([docType, docInfo]) => (
                  <div key={docType} className="document-verification-item">
                    <div className="document-type">
                      <FaFileAlt className="document-icon" />
                      <span className="document-name">
                        {docType.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                      </span>
                    </div>
                    <div className="document-status">
                      {docInfo.verified ? (
                        <FaCheck className="text-green-500" />
                      ) : (
                        <FaTimes className="text-red-500" />
                      )}
                      <span className={docInfo.verified ? 'text-green-600' : 'text-red-600'}>
                        {docInfo.verified ? 'Verified' : 'Not Verified'}
                      </span>
                    </div>
                    {docInfo.number && (
                      <div className="document-detail">
                        Number: {docInfo.number}
                      </div>
                    )}
                    {docInfo.issueDate && (
                      <div className="document-detail">
                        Issue Date: {new Date(docInfo.issueDate).toLocaleDateString('en-US')}
                      </div>
                    )}
                    {docInfo.issueOffice && (
                      <div className="document-detail">
                        Issue Office: {docInfo.issueOffice}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Biometric Data */}
            <div className="kyc-section">
              <h3 className="section-title">Biometric Verification</h3>
              <div className="biometric-grid">
                <div className="biometric-item">
                  <div className="biometric-type">
                    <FaFingerprint className="biometric-icon" />
                    <span>Fingerprint</span>
                  </div>
                  <div className="biometric-status">
                    <span className={`biometric-badge ${selectedKyc.biometricData.fingerprint.captured ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                      {selectedKyc.biometricData.fingerprint.captured ? 'Captured' : 'Not Captured'}
                    </span>
                    {selectedKyc.biometricData.fingerprint.quality && (
                      <span className="biometric-quality">
                        Quality: {selectedKyc.biometricData.fingerprint.quality}
                      </span>
                    )}
                  </div>
                </div>
                
                <div className="biometric-item">
                  <div className="biometric-type">
                    <FaFileAlt className="biometric-icon" />
                    <span>Signature</span>
                  </div>
                  <div className="biometric-status">
                    <span className={`biometric-badge ${selectedKyc.biometricData.signature.captured ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                      {selectedKyc.biometricData.signature.captured ? 'Captured' : 'Not Captured'}
                    </span>
                    {selectedKyc.biometricData.signature.quality && (
                      <span className="biometric-quality">
                        Quality: {selectedKyc.biometricData.signature.quality}
                      </span>
                    )}
                  </div>
                </div>
                
                <div className="biometric-item">
                  <div className="biometric-type">
                    <FaCamera className="biometric-icon" />
                    <span>Face Recognition</span>
                  </div>
                  <div className="biometric-status">
                    <span className={`biometric-badge ${selectedKyc.biometricData.faceRecognition.captured ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                      {selectedKyc.biometricData.faceRecognition.captured ? 'Captured' : 'Not Captured'}
                    </span>
                    {selectedKyc.biometricData.faceRecognition.quality && (
                      <span className="biometric-quality">
                        Quality: {selectedKyc.biometricData.faceRecognition.quality}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Risk Assessment */}
            <div className="kyc-section">
              <h3 className="section-title">Risk Assessment</h3>
              <div className="risk-assessment-grid">
                {Object.entries(selectedKyc.riskAssessment).map(([category, result]) => (
                  <div key={category} className="risk-assessment-item">
                    <div className="risk-category">
                      {category.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                    </div>
                    <div className="risk-result">
                      <span className={`risk-badge ${result === 'Clear' || result === 'No' || result === 'Good' || result === 'Normal' || result === 'Low' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                        {result}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default KYCVerification;
