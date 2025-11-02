import React, { useState, useRef, useMemo } from 'react';
import { FiUsers, FiTrendingUp, FiDollarSign, FiPlus, FiEdit, FiEye } from 'react-icons/fi';
import DataTable from '../../components/common/DataTable';
import ExportButtons from '../../components/common/ExportButtons';
import Modal from '../../components/common/Modal';
import { getMemberShares, addMemberShare, getShareAnalytics } from '../../data/shareData';
import { formatCurrency, formatDate } from '../../utils/formatters';
import toast from 'react-hot-toast';

const ShareRegister = () => {
  const pageRef = useRef();
  const [members, setMembers] = useState(getMemberShares());
  const [analytics] = useState(getShareAnalytics());
  const [showModal, setShowModal] = useState(false);
  const [selectedMember, setSelectedMember] = useState(null);
  const [modalType, setModalType] = useState('add'); // 'add', 'edit', 'view'
  const [form, setForm] = useState({
    memberId: '',
    memberName: '',
    citizenshipNumber: '',
    currentShares: '',
    certificateNumbers: []
  });

  const columns = useMemo(() => ([
    { key: 'memberId', label: 'Member ID', sortable: true },
    { key: 'memberName', label: 'Member Name', sortable: true },
    { key: 'citizenshipNumber', label: 'Citizenship No.' },
    { key: 'joiningDate', label: 'Joining Date', render: (value) => formatDate(value) },
    { key: 'currentShares', label: 'Current Shares', sortable: true },
    { key: 'shareValue', label: 'Share Value', render: (value) => formatCurrency(value) },
    { key: 'status', label: 'Status', render: (value) => (
      <span className={`badge badge-${value === 'Active' ? 'success' : 'warning'}`}>
        {value}
      </span>
    )},
    { key: 'lastTransaction', label: 'Last Transaction', render: (value) => formatDate(value) },
    { key: 'actions', label: 'Actions', render: (_v, row) => (
      <div className="action-buttons">
        <button
          className="btn btn-sm btn-primary"
          onClick={(e) => { e.stopPropagation(); viewMember(row); }}
          title="View Details"
        >
          <FiEye />
        </button>
        <button
          className="btn btn-sm btn-secondary"
          onClick={(e) => { e.stopPropagation(); editMember(row); }}
          title="Edit Member"
        >
          <FiEdit />
        </button>
      </div>
    )}
  ]), []);

  const exportData = members.map(m => ({
    'Member ID': m.memberId,
    'Member Name': m.memberName,
    'Citizenship No': m.citizenshipNumber,
    'Joining Date': formatDate(m.joiningDate),
    'Purchased Shares': m.sharesPurchased,
    'Sold Shares': m.sharesSold,
    'Current Shares': m.currentShares,
    'Share Value': m.shareValue,
    Status: m.status,
    'Certificate Numbers': m.certificateNumbers.join(', ')
  }));

  const exportColumns = [
    { header: 'Member ID', dataKey: 'Member ID' },
    { header: 'Member Name', dataKey: 'Member Name' },
    { header: 'Citizenship No', dataKey: 'Citizenship No' },
    { header: 'Joining Date', dataKey: 'Joining Date' },
    { header: 'Purchased Shares', dataKey: 'Purchased Shares' },
    { header: 'Sold Shares', dataKey: 'Sold Shares' },
    { header: 'Current Shares', dataKey: 'Current Shares' },
    { header: 'Share Value', dataKey: 'Share Value' },
    { header: 'Status', dataKey: 'Status' },
    { header: 'Certificate Numbers', dataKey: 'Certificate Numbers' }
  ];

  const addNewMember = () => {
    setModalType('add');
    setForm({
      memberId: `MEM${String(members.length + 1).padStart(3, '0')}`,
      memberName: '',
      citizenshipNumber: '',
      currentShares: '',
      certificateNumbers: []
    });
    setShowModal(true);
  };

  const viewMember = (member) => {
    setModalType('view');
    setSelectedMember(member);
    setShowModal(true);
  };

  const editMember = (member) => {
    setModalType('edit');
    setSelectedMember(member);
    setForm({
      memberId: member.memberId,
      memberName: member.memberName,
      citizenshipNumber: member.citizenshipNumber,
      currentShares: member.currentShares.toString(),
      certificateNumbers: member.certificateNumbers
    });
    setShowModal(true);
  };

  const handleSubmit = () => {
    if (!form.memberName || !form.citizenshipNumber || !form.currentShares) {
      toast.error('Please fill all required fields');
      return;
    }

    if (modalType === 'add') {
      const newMember = addMemberShare({
        ...form,
        currentShares: parseInt(form.currentShares),
        sharesPurchased: parseInt(form.currentShares),
        sharesSold: 0
      });
      
      setMembers(getMemberShares());
      toast.success(`Member ${newMember.memberName} added successfully`);
    }
    
    setShowModal(false);
    setSelectedMember(null);
  };

  return (
    <div className="page" ref={pageRef}>
      <div className="page-header">
        <div>
          <h1>Member Share Register</h1>
          <p>Manage member shareholdings and track ownership</p>
        </div>
        <ExportButtons 
          data={exportData} 
          columns={exportColumns} 
          filename="member-share-register" 
          title="Member Share Register"
          elementRef={pageRef} 
        />
      </div>

      {/* Analytics Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon primary">
            <FiUsers />
          </div>
          <div className="stat-content">
            <h3>{analytics.totalMembers}</h3>
            <p>Total Active Members</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon success">
            <FiTrendingUp />
          </div>
          <div className="stat-content">
            <h3>{analytics.totalShares.toLocaleString()}</h3>
            <p>Total Shares Issued</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon info">
            <FiDollarSign />
          </div>
          <div className="stat-content">
            <h3>{formatCurrency(analytics.totalShareValue)}</h3>
            <p>Total Share Capital</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon secondary">
            <FiUsers />
          </div>
          <div className="stat-content">
            <h3>{Math.round(analytics.averageSharesPerMember)}</h3>
            <p>Avg Shares per Member</p>
          </div>
        </div>
      </div>

      {/* Action Button */}
      <div className="page-actions">
        <button 
          className="btn btn-primary"
          onClick={addNewMember}
        >
          <FiPlus /> Add New Member
        </button>
      </div>

      {/* Members Table */}
      <div className="card">
        <div className="card-header">
          <h3>Share Register</h3>
        </div>
        <DataTable data={members} columns={columns} itemsPerPage={15} />
      </div>

      {/* Member Modal */}
      <Modal 
        isOpen={showModal} 
        onClose={() => setShowModal(false)}
        title={
          modalType === 'add' ? 'Add New Member' :
          modalType === 'edit' ? 'Edit Member' :
          'Member Details'
        }
      >
        {modalType === 'view' && selectedMember ? (
          <div className="member-details">
            <div className="detail-grid">
              <div className="detail-item">
                <label>Member ID:</label>
                <span>{selectedMember.memberId}</span>
              </div>
              <div className="detail-item">
                <label>Member Name:</label>
                <span>{selectedMember.memberName}</span>
              </div>
              <div className="detail-item">
                <label>Citizenship Number:</label>
                <span>{selectedMember.citizenshipNumber}</span>
              </div>
              <div className="detail-item">
                <label>Joining Date:</label>
                <span>{formatDate(selectedMember.joiningDate)}</span>
              </div>
              <div className="detail-item">
                <label>Shares Purchased:</label>
                <span>{selectedMember.sharesPurchased}</span>
              </div>
              <div className="detail-item">
                <label>Shares Sold:</label>
                <span>{selectedMember.sharesSold}</span>
              </div>
              <div className="detail-item">
                <label>Current Shares:</label>
                <span>{selectedMember.currentShares}</span>
              </div>
              <div className="detail-item">
                <label>Share Value:</label>
                <span>{formatCurrency(selectedMember.shareValue)}</span>
              </div>
              <div className="detail-item">
                <label>Status:</label>
                <span className={`badge badge-${selectedMember.status === 'Active' ? 'success' : 'warning'}`}>
                  {selectedMember.status}
                </span>
              </div>
              <div className="detail-item col-span-2">
                <label>Certificate Numbers:</label>
                <span>{selectedMember.certificateNumbers.join(', ')}</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="form-grid">
            <div className="form-group">
              <label>Member ID</label>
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
                placeholder="Full name"
              />
            </div>
            
            <div className="form-group">
              <label>Citizenship Number <span className="required">*</span></label>
              <input 
                type="text"
                value={form.citizenshipNumber}
                onChange={(e) => setForm(prev => ({ ...prev, citizenshipNumber: e.target.value }))}
                placeholder="XX-XX-XX-XXX"
              />
            </div>
            
            <div className="form-group">
              <label>Number of Shares <span className="required">*</span></label>
              <input 
                type="number"
                value={form.currentShares}
                onChange={(e) => setForm(prev => ({ ...prev, currentShares: e.target.value }))}
                placeholder="Number of shares"
                min="1"
              />
            </div>

            {form.currentShares && (
              <div className="col-span-2 share-summary">
                <div className="summary-item">
                  <span>Share Value (रू 100 per share):</span>
                  <span>{formatCurrency(parseInt(form.currentShares) * 100 || 0)}</span>
                </div>
              </div>
            )}
          </div>
        )}
        
        {modalType !== 'view' && (
          <div className="modal-actions">
            <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
              Cancel
            </button>
            <button className="btn btn-primary" onClick={handleSubmit}>
              {modalType === 'add' ? <FiPlus /> : <FiEdit />}
              {modalType === 'add' ? 'Add Member' : 'Update Member'}
            </button>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default ShareRegister;
