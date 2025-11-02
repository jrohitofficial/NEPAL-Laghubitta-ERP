import React, { useState, useRef, useMemo } from 'react';
import { FiFileText, FiDownload, FiPrinter, FiSearch, FiPlus, FiEdit, FiEye } from 'react-icons/fi';
import DataTable from '../../components/common/DataTable';
import ExportButtons from '../../components/common/ExportButtons';
import Modal from '../../components/common/Modal';
import { getShareCertificates, generateCertificate, updateCertificate } from '../../data/shareData';
import { formatCurrency, formatDate } from '../../utils/formatters';
import toast from 'react-hot-toast';

const ShareCertificates = () => {
  const pageRef = useRef();
  const [certificates, setCertificates] = useState(getShareCertificates());
  const [showModal, setShowModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [modalType, setModalType] = useState('generate'); // 'generate', 'edit', 'view'
  const [form, setForm] = useState({
    memberId: '',
    memberName: '',
    certificateNumber: '',
    shares: '',
    reason: '',
    issuedBy: 'System User'
  });

  const activeCertificates = certificates.filter(c => c.status === 'Active').length;
  const totalShares = certificates
    .filter(c => c.status === 'Active')
    .reduce((sum, c) => sum + c.shares, 0);
  const totalValue = certificates
    .filter(c => c.status === 'Active')
    .reduce((sum, c) => sum + c.totalValue, 0);

  const columns = useMemo(() => ([
    { key: 'certificateNumber', label: 'Certificate No.', sortable: true },
    { key: 'memberId', label: 'Member ID', sortable: true },
    { key: 'memberName', label: 'Member Name', sortable: true },
    { key: 'shares', label: 'Shares', sortable: true },
    { key: 'faceValue', label: 'Face Value', render: (value) => formatCurrency(value) },
    { key: 'totalValue', label: 'Total Value', render: (value) => formatCurrency(value) },
    { key: 'issueDate', label: 'Issue Date', render: (value) => formatDate(value) },
    { key: 'status', label: 'Status', render: (value) => (
      <span className={`badge badge-${
        value === 'Active' ? 'success' : 
        value === 'Cancelled' ? 'danger' : 
        value === 'Replaced' ? 'warning' : 'info'
      }`}>
        {value}
      </span>
    )},
    { key: 'actions', label: 'Actions', render: (_v, row) => (
      <div className="action-buttons">
        <button
          className="btn btn-sm btn-primary"
          onClick={(e) => { e.stopPropagation(); viewCertificate(row); }}
          title="View Certificate"
        >
          <FiEye />
        </button>
        <button
          className="btn btn-sm btn-secondary"
          onClick={(e) => { e.stopPropagation(); downloadCertificate(row); }}
          title="Download Certificate"
        >
          <FiDownload />
        </button>
        <button
          className="btn btn-sm btn-info"
          onClick={(e) => { e.stopPropagation(); printCertificate(row); }}
          title="Print Certificate"
        >
          <FiPrinter />
        </button>
        {row.status === 'Active' && (
          <button
            className="btn btn-sm btn-warning"
            onClick={(e) => { e.stopPropagation(); editCertificate(row); }}
            title="Edit Certificate"
          >
            <FiEdit />
          </button>
        )}
      </div>
    )}
  ]), []);

  const exportData = certificates.map(c => ({
    'Certificate Number': c.certificateNumber,
    'Member ID': c.memberId,
    'Member Name': c.memberName,
    'Number of Shares': c.shares,
    'Face Value per Share': formatCurrency(c.faceValue),
    'Total Certificate Value': formatCurrency(c.totalValue),
    'Issue Date': formatDate(c.issueDate),
    'Serial From': c.serialFrom,
    'Serial To': c.serialTo,
    'Status': c.status,
    'Issued By': c.issuedBy,
    'Last Updated': formatDate(c.lastUpdated),
    'Reason for Issue': c.reason || 'Initial Issue'
  }));

  const exportColumns = [
    { header: 'Certificate Number', dataKey: 'Certificate Number' },
    { header: 'Member ID', dataKey: 'Member ID' },
    { header: 'Member Name', dataKey: 'Member Name' },
    { header: 'Number of Shares', dataKey: 'Number of Shares' },
    { header: 'Face Value per Share', dataKey: 'Face Value per Share' },
    { header: 'Total Certificate Value', dataKey: 'Total Certificate Value' },
    { header: 'Issue Date', dataKey: 'Issue Date' },
    { header: 'Serial From', dataKey: 'Serial From' },
    { header: 'Serial To', dataKey: 'Serial To' },
    { header: 'Status', dataKey: 'Status' },
    { header: 'Issued By', dataKey: 'Issued By' },
    { header: 'Last Updated', dataKey: 'Last Updated' },
    { header: 'Reason for Issue', dataKey: 'Reason for Issue' }
  ];

  const generateNewCertificate = () => {
    setModalType('generate');
    setForm({
      memberId: '',
      memberName: '',
      certificateNumber: `CERT${String(certificates.length + 1).padStart(4, '0')}`,
      shares: '',
      reason: 'New Certificate Issue',
      issuedBy: 'System User'
    });
    setShowModal(true);
  };

  const viewCertificate = (certificate) => {
    setSelectedCertificate(certificate);
    setShowDetailsModal(true);
  };

  const editCertificate = (certificate) => {
    setModalType('edit');
    setSelectedCertificate(certificate);
    setForm({
      memberId: certificate.memberId,
      memberName: certificate.memberName,
      certificateNumber: certificate.certificateNumber,
      shares: certificate.shares.toString(),
      reason: 'Certificate Update',
      issuedBy: 'System User'
    });
    setShowModal(true);
  };

  const downloadCertificate = (certificate) => {
    // Generate PDF certificate
    const certificateData = {
      ...certificate,
      companyName: 'NMB Microfinance Bittiya Sanstha Ltd.',
      companyLogo: '/logo.png',
      authorizedSignature: 'Authorized Signatory'
    };
    
    // This would typically generate a PDF
    console.log('Downloading certificate:', certificateData);
    toast.success(`Certificate ${certificate.certificateNumber} download started`);
  };

  const printCertificate = (certificate) => {
    // Print certificate
    console.log('Printing certificate:', certificate);
    toast.success(`Certificate ${certificate.certificateNumber} sent to printer`);
  };

  const handleSubmit = () => {
    if (!form.memberId || !form.memberName || !form.shares) {
      toast.error('Please fill all required fields');
      return;
    }

    if (modalType === 'generate') {
      const certificate = generateCertificate({
        ...form,
        shares: parseInt(form.shares)
      });
      
      if (certificate) {
        setCertificates(getShareCertificates());
        toast.success(`Certificate ${certificate.certificateNumber} generated successfully`);
      }
    } else if (modalType === 'edit') {
      const updated = updateCertificate(selectedCertificate.certificateNumber, {
        shares: parseInt(form.shares),
        reason: form.reason,
        issuedBy: form.issuedBy
      });
      
      if (updated) {
        setCertificates(getShareCertificates());
        toast.success(`Certificate ${form.certificateNumber} updated successfully`);
      }
    }
    
    setShowModal(false);
    setSelectedCertificate(null);
  };

  return (
    <div className="page" ref={pageRef}>
      <div className="page-header">
        <div>
          <h1>Share Certificates</h1>
          <p>Generate, manage and track share certificates</p>
        </div>
        <ExportButtons 
          data={exportData} 
          columns={exportColumns} 
          filename="share-certificates" 
          title="Share Certificates Register"
          elementRef={pageRef} 
        />
      </div>

      {/* Analytics Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon primary">
            <FiFileText />
          </div>
          <div className="stat-content">
            <h3>{activeCertificates}</h3>
            <p>Active Certificates</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon success">
            <FiSearch />
          </div>
          <div className="stat-content">
            <h3>{totalShares.toLocaleString()}</h3>
            <p>Total Certified Shares</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon info">
            <FiDownload />
          </div>
          <div className="stat-content">
            <h3>{formatCurrency(totalValue)}</h3>
            <p>Total Certificate Value</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon warning">
            <FiPrinter />
          </div>
          <div className="stat-content">
            <h3>{certificates.filter(c => c.status === 'Cancelled').length}</h3>
            <p>Cancelled Certificates</p>
          </div>
        </div>
      </div>

      {/* Action Button */}
      <div className="page-actions">
        <button 
          className="btn btn-primary"
          onClick={generateNewCertificate}
        >
          <FiPlus /> Generate Certificate
        </button>
      </div>

      {/* Certificates Table */}
      <div className="card">
        <div className="card-header">
          <h3>Share Certificates Register</h3>
        </div>
        <DataTable data={certificates} columns={columns} itemsPerPage={15} />
      </div>

      {/* Certificate Form Modal */}
      <Modal 
        isOpen={showModal} 
        onClose={() => setShowModal(false)}
        title={
          modalType === 'generate' ? 'Generate New Certificate' :
          modalType === 'edit' ? 'Edit Certificate' : 'Certificate Details'
        }
      >
        <div className="form-grid">
          <div className="form-group">
            <label>Certificate Number</label>
            <input 
              type="text"
              value={form.certificateNumber}
              onChange={(e) => setForm(prev => ({ ...prev, certificateNumber: e.target.value }))}
              disabled={modalType === 'edit'}
              placeholder="Certificate number"
            />
          </div>
          
          <div className="form-group">
            <label>Member ID <span className="required">*</span></label>
            <input 
              type="text"
              value={form.memberId}
              onChange={(e) => setForm(prev => ({ ...prev, memberId: e.target.value }))}
              disabled={modalType === 'edit'}
              placeholder="Member ID"
            />
          </div>
          
          <div className="form-group">
            <label>Member Name <span className="required">*</span></label>
            <input 
              type="text"
              value={form.memberName}
              onChange={(e) => setForm(prev => ({ ...prev, memberName: e.target.value }))}
              disabled={modalType === 'edit'}
              placeholder="Full member name"
            />
          </div>
          
          <div className="form-group">
            <label>Number of Shares <span className="required">*</span></label>
            <input 
              type="number"
              value={form.shares}
              onChange={(e) => setForm(prev => ({ ...prev, shares: e.target.value }))}
              placeholder="Number of shares"
              min="1"
            />
          </div>
          
          <div className="form-group">
            <label>Reason for Issue</label>
            <input 
              type="text"
              value={form.reason}
              onChange={(e) => setForm(prev => ({ ...prev, reason: e.target.value }))}
              placeholder="Reason for certificate issue"
            />
          </div>
          
          <div className="form-group">
            <label>Issued By</label>
            <input 
              type="text"
              value={form.issuedBy}
              onChange={(e) => setForm(prev => ({ ...prev, issuedBy: e.target.value }))}
              placeholder="Issuing authority"
            />
          </div>

          {form.shares && (
            <div className="col-span-2 certificate-summary">
              <h4>Certificate Summary</h4>
              <div className="summary-grid">
                <div className="summary-item">
                  <span>Number of Shares:</span>
                  <span>{form.shares}</span>
                </div>
                <div className="summary-item">
                  <span>Face Value per Share:</span>
                  <span>{formatCurrency(100)}</span>
                </div>
                <div className="summary-item">
                  <span>Total Certificate Value:</span>
                  <span><strong>{formatCurrency(parseInt(form.shares) * 100 || 0)}</strong></span>
                </div>
                <div className="summary-item">
                  <span>Certificate Number:</span>
                  <span>{form.certificateNumber}</span>
                </div>
              </div>
            </div>
          )}
        </div>
        
        <div className="modal-actions">
          <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
            Cancel
          </button>
          <button className="btn btn-primary" onClick={handleSubmit}>
            <FiFileText />
            {modalType === 'generate' ? 'Generate Certificate' : 'Update Certificate'}
          </button>
        </div>
      </Modal>

      {/* Certificate Details Modal */}
      {selectedCertificate && (
        <Modal 
          isOpen={showDetailsModal} 
          onClose={() => setShowDetailsModal(false)}
          title="Share Certificate Details"
          size="large"
        >
          <div className="certificate-preview">
            {/* Certificate Header */}
            <div className="certificate-header">
              <div className="company-info">
                <h2>NMB Microfinance Bittiya Sanstha Ltd.</h2>
                <p>Share Certificate</p>
              </div>
              <div className="certificate-number">
                <strong>Certificate No: {selectedCertificate.certificateNumber}</strong>
              </div>
            </div>

            {/* Certificate Body */}
            <div className="certificate-body">
              <div className="certificate-text">
                <p>This is to certify that</p>
                <h3>{selectedCertificate.memberName}</h3>
                <p>Member ID: {selectedCertificate.memberId}</p>
                <p>is the registered holder of</p>
                <h2>{selectedCertificate.shares} Shares</h2>
                <p>of रू {selectedCertificate.faceValue} each in NMB Microfinance Bittiya Sanstha Ltd.</p>
                <p>Serial Numbers: {selectedCertificate.serialFrom} to {selectedCertificate.serialTo}</p>
              </div>

              <div className="certificate-details">
                <div className="detail-grid">
                  <div className="detail-item">
                    <label>Certificate Number:</label>
                    <span>{selectedCertificate.certificateNumber}</span>
                  </div>
                  <div className="detail-item">
                    <label>Issue Date:</label>
                    <span>{formatDate(selectedCertificate.issueDate)}</span>
                  </div>
                  <div className="detail-item">
                    <label>Number of Shares:</label>
                    <span>{selectedCertificate.shares}</span>
                  </div>
                  <div className="detail-item">
                    <label>Face Value per Share:</label>
                    <span>{formatCurrency(selectedCertificate.faceValue)}</span>
                  </div>
                  <div className="detail-item">
                    <label>Total Value:</label>
                    <span><strong>{formatCurrency(selectedCertificate.totalValue)}</strong></span>
                  </div>
                  <div className="detail-item">
                    <label>Status:</label>
                    <span className={`badge badge-${
                      selectedCertificate.status === 'Active' ? 'success' : 
                      selectedCertificate.status === 'Cancelled' ? 'danger' : 
                      selectedCertificate.status === 'Replaced' ? 'warning' : 'info'
                    }`}>
                      {selectedCertificate.status}
                    </span>
                  </div>
                  <div className="detail-item">
                    <label>Issued By:</label>
                    <span>{selectedCertificate.issuedBy}</span>
                  </div>
                  <div className="detail-item">
                    <label>Last Updated:</label>
                    <span>{formatDate(selectedCertificate.lastUpdated)}</span>
                  </div>
                </div>
              </div>

              {/* Certificate Footer */}
              <div className="certificate-footer">
                <div className="signature-section">
                  <div className="signature">
                    <div className="signature-line"></div>
                    <p>Authorized Signatory</p>
                  </div>
                  <div className="company-seal">
                    <div className="seal-placeholder">
                      <p>Company Seal</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="modal-actions">
            <button 
              className="btn btn-secondary"
              onClick={() => downloadCertificate(selectedCertificate)}
            >
              <FiDownload /> Download PDF
            </button>
            <button 
              className="btn btn-primary"
              onClick={() => printCertificate(selectedCertificate)}
            >
              <FiPrinter /> Print Certificate
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default ShareCertificates;
