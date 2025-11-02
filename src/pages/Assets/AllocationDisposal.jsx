import React, { useState, useRef, useMemo } from 'react';
import { FiArrowRightCircle, FiArrowLeftCircle, FiTrash2, FiMapPin, FiCalendar, FiUser, FiPackage, FiPlus, FiEdit, FiEye } from 'react-icons/fi';
import DataTable from '../../components/common/DataTable';
import ExportButtons from '../../components/common/ExportButtons';
import Modal from '../../components/common/Modal';
import { getAssetAllocations, getDisposalRecords, addAllocation, addDisposal, getAllocationAnalytics, assetLocations, assetCategories, getFixedAssets } from '../../data/assetsData';
import { formatCurrency, formatDate } from '../../utils/formatters';
import toast from 'react-hot-toast';

const AllocationDisposal = () => {
  const pageRef = useRef();
  const [allocations, setAllocations] = useState(getAssetAllocations());
  const [disposals, setDisposals] = useState(getDisposalRecords());
  const [assets] = useState(getFixedAssets());
  const [analytics] = useState(getAllocationAnalytics());
  const [activeTab, setActiveTab] = useState('allocations');
  const [showModal, setShowModal] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [modalType, setModalType] = useState('allocation'); // 'allocation', 'disposal', 'view'
  const [form, setForm] = useState({
    assetId: '',
    fromLocation: '',
    toLocation: '',
    fromUser: '',
    toUser: '',
    transferDate: new Date().toISOString().split('T')[0],
    reason: '',
    authorizedBy: '',
    conditions: '',
    // Disposal fields
    disposalMethod: 'Sale',
    disposalValue: '',
    buyer: '',
    disposalDate: new Date().toISOString().split('T')[0],
    disposalReason: ''
  });

  // Allocation columns
  const allocationColumns = useMemo(() => ([
    { key: 'allocationId', label: 'Allocation ID', sortable: true },
    { key: 'assetCode', label: 'Asset Code', sortable: true },
    { key: 'assetName', label: 'Asset Name', sortable: true },
    { key: 'fromLocation', label: 'From Location' },
    { key: 'toLocation', label: 'To Location' },
    { key: 'fromUser', label: 'From User' },
    { key: 'toUser', label: 'To User' },
    { key: 'transferDate', label: 'Transfer Date', render: (value) => formatDate(value) },
    { key: 'authorizedBy', label: 'Authorized By' },
    { key: 'status', label: 'Status', render: (value) => (
      <span className={`badge badge-${
        value === 'Completed' ? 'success' : 
        value === 'Pending' ? 'warning' : 'info'
      }`}>
        {value}
      </span>
    )},
    { key: 'actions', label: 'Actions', render: (_v, row) => (
      <button
        className="btn btn-sm btn-primary"
        onClick={(e) => { e.stopPropagation(); viewAllocation(row); }}
        title="View Details"
      >
        <FiEye />
      </button>
    )}
  ]), []);

  // Disposal columns
  const disposalColumns = useMemo(() => ([
    { key: 'disposalId', label: 'Disposal ID', sortable: true },
    { key: 'assetCode', label: 'Asset Code', sortable: true },
    { key: 'assetName', label: 'Asset Name', sortable: true },
    { key: 'disposalDate', label: 'Disposal Date', render: (value) => formatDate(value) },
    { key: 'disposalMethod', label: 'Method' },
    { key: 'originalValue', label: 'Original Value', render: (value) => formatCurrency(value) },
    { key: 'disposalValue', label: 'Disposal Value', render: (value) => formatCurrency(value) },
    { key: 'gainLoss', label: 'Gain/Loss', render: (value) => (
      <span className={value >= 0 ? 'text-success' : 'text-danger'}>
        {formatCurrency(Math.abs(value))} {value >= 0 ? 'Gain' : 'Loss'}
      </span>
    )},
    { key: 'buyer', label: 'Buyer/Recipient' },
    { key: 'authorizedBy', label: 'Authorized By' },
    { key: 'actions', label: 'Actions', render: (_v, row) => (
      <button
        className="btn btn-sm btn-primary"
        onClick={(e) => { e.stopPropagation(); viewDisposal(row); }}
        title="View Details"
      >
        <FiEye />
      </button>
    )}
  ]), []);

  const allocationExportData = allocations.map(a => ({
    'Allocation ID': a.allocationId,
    'Asset Code': a.assetCode,
    'Asset Name': a.assetName,
    'From Location': a.fromLocation,
    'To Location': a.toLocation,
    'From User': a.fromUser,
    'To User': a.toUser,
    'Transfer Date': formatDate(a.transferDate),
    'Reason': a.reason,
    'Authorized By': a.authorizedBy,
    'Status': a.status,
    'Conditions': a.conditions || 'N/A',
    'Created Date': formatDate(a.createdDate)
  }));

  const disposalExportData = disposals.map(d => ({
    'Disposal ID': d.disposalId,
    'Asset Code': d.assetCode,
    'Asset Name': d.assetName,
    'Disposal Date': formatDate(d.disposalDate),
    'Disposal Method': d.disposalMethod,
    'Original Value': formatCurrency(d.originalValue),
    'Disposal Value': formatCurrency(d.disposalValue),
    'Gain/Loss': formatCurrency(d.gainLoss),
    'Buyer/Recipient': d.buyer,
    'Reason': d.reason,
    'Authorized By': d.authorizedBy,
    'Created Date': formatDate(d.createdDate)
  }));

  const exportColumns = activeTab === 'allocations' ? [
    { header: 'Allocation ID', dataKey: 'Allocation ID' },
    { header: 'Asset Code', dataKey: 'Asset Code' },
    { header: 'Asset Name', dataKey: 'Asset Name' },
    { header: 'From Location', dataKey: 'From Location' },
    { header: 'To Location', dataKey: 'To Location' },
    { header: 'From User', dataKey: 'From User' },
    { header: 'To User', dataKey: 'To User' },
    { header: 'Transfer Date', dataKey: 'Transfer Date' },
    { header: 'Reason', dataKey: 'Reason' },
    { header: 'Authorized By', dataKey: 'Authorized By' },
    { header: 'Status', dataKey: 'Status' },
    { header: 'Conditions', dataKey: 'Conditions' }
  ] : [
    { header: 'Disposal ID', dataKey: 'Disposal ID' },
    { header: 'Asset Code', dataKey: 'Asset Code' },
    { header: 'Asset Name', dataKey: 'Asset Name' },
    { header: 'Disposal Date', dataKey: 'Disposal Date' },
    { header: 'Disposal Method', dataKey: 'Disposal Method' },
    { header: 'Original Value', dataKey: 'Original Value' },
    { header: 'Disposal Value', dataKey: 'Disposal Value' },
    { header: 'Gain/Loss', dataKey: 'Gain/Loss' },
    { header: 'Buyer/Recipient', dataKey: 'Buyer/Recipient' },
    { header: 'Reason', dataKey: 'Reason' },
    { header: 'Authorized By', dataKey: 'Authorized By' }
  ];

  const addNewAllocation = () => {
    setModalType('allocation');
    setForm({
      assetId: '',
      fromLocation: '',
      toLocation: '',
      fromUser: '',
      toUser: '',
      transferDate: new Date().toISOString().split('T')[0],
      reason: '',
      authorizedBy: '',
      conditions: ''
    });
    setShowModal(true);
  };

  const addNewDisposal = () => {
    setModalType('disposal');
    setForm({
      assetId: '',
      disposalMethod: 'Sale',
      disposalValue: '',
      buyer: '',
      disposalDate: new Date().toISOString().split('T')[0],
      disposalReason: '',
      authorizedBy: ''
    });
    setShowModal(true);
  };

  const viewAllocation = (allocation) => {
    setSelectedRecord(allocation);
    setModalType('viewAllocation');
    setShowModal(true);
  };

  const viewDisposal = (disposal) => {
    setSelectedRecord(disposal);
    setModalType('viewDisposal');
    setShowModal(true);
  };

  const handleSubmit = () => {
    if (modalType === 'allocation') {
      if (!form.assetId || !form.toLocation || !form.transferDate) {
        toast.error('Please fill all required fields');
        return;
      }

      const selectedAsset = assets.find(a => a.id === parseInt(form.assetId));
      if (!selectedAsset) {
        toast.error('Selected asset not found');
        return;
      }

      const allocationData = {
        assetId: parseInt(form.assetId),
        assetCode: selectedAsset.assetCode,
        assetName: selectedAsset.assetName,
        fromLocation: form.fromLocation || selectedAsset.location,
        toLocation: form.toLocation,
        fromUser: form.fromUser || selectedAsset.assignedTo,
        toUser: form.toUser,
        transferDate: form.transferDate,
        reason: form.reason,
        authorizedBy: form.authorizedBy || 'System User',
        conditions: form.conditions
      };

      const newAllocation = addAllocation(allocationData);
      if (newAllocation) {
        setAllocations(getAssetAllocations());
        toast.success(`Allocation ${newAllocation.allocationId} created successfully`);
      }
    } else if (modalType === 'disposal') {
      if (!form.assetId || !form.disposalValue || !form.disposalReason) {
        toast.error('Please fill all required fields');
        return;
      }

      const selectedAsset = assets.find(a => a.id === parseInt(form.assetId));
      if (!selectedAsset) {
        toast.error('Selected asset not found');
        return;
      }

      const disposalData = {
        assetId: parseInt(form.assetId),
        assetCode: selectedAsset.assetCode,
        assetName: selectedAsset.assetName,
        disposalMethod: form.disposalMethod,
        originalValue: selectedAsset.purchasePrice,
        disposalValue: parseFloat(form.disposalValue),
        buyer: form.buyer,
        disposalDate: form.disposalDate,
        reason: form.disposalReason,
        authorizedBy: form.authorizedBy || 'System User'
      };

      const newDisposal = addDisposal(disposalData);
      if (newDisposal) {
        setDisposals(getDisposalRecords());
        toast.success(`Disposal ${newDisposal.disposalId} recorded successfully`);
      }
    }

    setShowModal(false);
    setSelectedRecord(null);
  };

  const activeAssets = assets.filter(a => a.status === 'Active');

  return (
    <div className="page" ref={pageRef}>
      <div className="page-header">
        <div>
          <h1>Asset Allocation & Disposal</h1>
          <p>Track asset transfers and disposal transactions</p>
        </div>
        <ExportButtons 
          data={activeTab === 'allocations' ? allocationExportData : disposalExportData} 
          columns={exportColumns} 
          filename={`asset-${activeTab}`} 
          title={`Asset ${activeTab === 'allocations' ? 'Allocations' : 'Disposals'}`}
          elementRef={pageRef} 
        />
      </div>

      {/* Analytics Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon primary">
            <FiArrowRightCircle />
          </div>
          <div className="stat-content">
            <h3>{analytics.totalAllocations}</h3>
            <p>Total Allocations</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon danger">
            <FiTrash2 />
          </div>
          <div className="stat-content">
            <h3>{analytics.totalDisposals}</h3>
            <p>Total Disposals</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon success">
            <FiDollarSign />
          </div>
          <div className="stat-content">
            <h3>{formatCurrency(analytics.disposalValue)}</h3>
            <p>Total Disposal Value</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon warning">
            <FiCalendar />
          </div>
          <div className="stat-content">
            <h3>{analytics.thisMonthTransfers}</h3>
            <p>This Month Transfers</p>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="tab-navigation">
        <button 
          className={`tab-button ${activeTab === 'allocations' ? 'active' : ''}`}
          onClick={() => setActiveTab('allocations')}
        >
          <FiArrowRightCircle />
          Asset Allocations ({allocations.length})
        </button>
        <button 
          className={`tab-button ${activeTab === 'disposals' ? 'active' : ''}`}
          onClick={() => setActiveTab('disposals')}
        >
          <FiTrash2 />
          Asset Disposals ({disposals.length})
        </button>
      </div>

      {/* Action Buttons */}
      <div className="page-actions">
        {activeTab === 'allocations' ? (
          <button 
            className="btn btn-primary"
            onClick={addNewAllocation}
          >
            <FiPlus /> New Asset Allocation
          </button>
        ) : (
          <button 
            className="btn btn-danger"
            onClick={addNewDisposal}
          >
            <FiPlus /> Record Asset Disposal
          </button>
        )}
      </div>

      {/* Data Table */}
      <div className="card">
        <div className="card-header">
          <h3>{activeTab === 'allocations' ? 'Asset Allocations' : 'Asset Disposals'}</h3>
        </div>
        <DataTable 
          data={activeTab === 'allocations' ? allocations : disposals} 
          columns={activeTab === 'allocations' ? allocationColumns : disposalColumns} 
          itemsPerPage={15} 
        />
      </div>

      {/* Form Modal */}
      <Modal 
        isOpen={showModal && (modalType === 'allocation' || modalType === 'disposal')} 
        onClose={() => setShowModal(false)}
        title={modalType === 'allocation' ? 'New Asset Allocation' : 'Record Asset Disposal'}
        size="large"
      >
        {modalType === 'allocation' ? (
          <div className="allocation-form">
            <div className="form-grid">
              <div className="form-group col-span-2">
                <label>Select Asset <span className="required">*</span></label>
                <select 
                  value={form.assetId}
                  onChange={(e) => {
                    const selectedAsset = activeAssets.find(a => a.id === parseInt(e.target.value));
                    setForm(prev => ({
                      ...prev,
                      assetId: e.target.value,
                      fromLocation: selectedAsset?.location || '',
                      fromUser: selectedAsset?.assignedTo || ''
                    }));
                  }}
                >
                  <option value="">Select an asset to allocate</option>
                  {activeAssets.map(asset => (
                    <option key={asset.id} value={asset.id}>
                      {asset.assetCode} - {asset.assetName} (Current: {asset.location})
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="form-group">
                <label>From Location</label>
                <input 
                  type="text"
                  value={form.fromLocation}
                  onChange={(e) => setForm(prev => ({ ...prev, fromLocation: e.target.value }))}
                  placeholder="Current location"
                  readOnly
                />
              </div>
              
              <div className="form-group">
                <label>To Location <span className="required">*</span></label>
                <select 
                  value={form.toLocation}
                  onChange={(e) => setForm(prev => ({ ...prev, toLocation: e.target.value }))}
                >
                  <option value="">Select destination location</option>
                  {assetLocations.map(location => (
                    <option key={location} value={location}>{location}</option>
                  ))}
                </select>
              </div>
              
              <div className="form-group">
                <label>From User/Department</label>
                <input 
                  type="text"
                  value={form.fromUser}
                  onChange={(e) => setForm(prev => ({ ...prev, fromUser: e.target.value }))}
                  placeholder="Current assignee"
                />
              </div>
              
              <div className="form-group">
                <label>To User/Department</label>
                <input 
                  type="text"
                  value={form.toUser}
                  onChange={(e) => setForm(prev => ({ ...prev, toUser: e.target.value }))}
                  placeholder="New assignee"
                />
              </div>
              
              <div className="form-group">
                <label>Transfer Date <span className="required">*</span></label>
                <input 
                  type="date"
                  value={form.transferDate}
                  onChange={(e) => setForm(prev => ({ ...prev, transferDate: e.target.value }))}
                />
              </div>
              
              <div className="form-group">
                <label>Authorized By</label>
                <input 
                  type="text"
                  value={form.authorizedBy}
                  onChange={(e) => setForm(prev => ({ ...prev, authorizedBy: e.target.value }))}
                  placeholder="Authorizing person"
                />
              </div>
              
              <div className="form-group col-span-2">
                <label>Reason for Transfer</label>
                <textarea 
                  value={form.reason}
                  onChange={(e) => setForm(prev => ({ ...prev, reason: e.target.value }))}
                  placeholder="Enter reason for asset allocation"
                  rows={3}
                />
              </div>
              
              <div className="form-group col-span-2">
                <label>Conditions/Notes</label>
                <textarea 
                  value={form.conditions}
                  onChange={(e) => setForm(prev => ({ ...prev, conditions: e.target.value }))}
                  placeholder="Any conditions or special notes"
                  rows={2}
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="disposal-form">
            <div className="form-grid">
              <div className="form-group col-span-2">
                <label>Select Asset <span className="required">*</span></label>
                <select 
                  value={form.assetId}
                  onChange={(e) => setForm(prev => ({ ...prev, assetId: e.target.value }))}
                >
                  <option value="">Select an asset to dispose</option>
                  {activeAssets.map(asset => (
                    <option key={asset.id} value={asset.id}>
                      {asset.assetCode} - {asset.assetName} (Value: {formatCurrency(asset.currentValue)})
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="form-group">
                <label>Disposal Method</label>
                <select 
                  value={form.disposalMethod}
                  onChange={(e) => setForm(prev => ({ ...prev, disposalMethod: e.target.value }))}
                >
                  <option value="Sale">Sale</option>
                  <option value="Scrap">Scrap</option>
                  <option value="Donation">Donation</option>
                  <option value="Write-off">Write-off</option>
                  <option value="Transfer">Transfer</option>
                  <option value="Trade-in">Trade-in</option>
                </select>
              </div>
              
              <div className="form-group">
                <label>Disposal Date <span className="required">*</span></label>
                <input 
                  type="date"
                  value={form.disposalDate}
                  onChange={(e) => setForm(prev => ({ ...prev, disposalDate: e.target.value }))}
                />
              </div>
              
              <div className="form-group">
                <label>Disposal Value (रू) <span className="required">*</span></label>
                <input 
                  type="number"
                  value={form.disposalValue}
                  onChange={(e) => setForm(prev => ({ ...prev, disposalValue: e.target.value }))}
                  placeholder="Enter disposal value"
                  min="0"
                />
              </div>
              
              <div className="form-group">
                <label>Buyer/Recipient</label>
                <input 
                  type="text"
                  value={form.buyer}
                  onChange={(e) => setForm(prev => ({ ...prev, buyer: e.target.value }))}
                  placeholder="Buyer or recipient name"
                />
              </div>
              
              <div className="form-group">
                <label>Authorized By</label>
                <input 
                  type="text"
                  value={form.authorizedBy}
                  onChange={(e) => setForm(prev => ({ ...prev, authorizedBy: e.target.value }))}
                  placeholder="Authorizing person"
                />
              </div>
              
              <div className="form-group col-span-2">
                <label>Reason for Disposal <span className="required">*</span></label>
                <textarea 
                  value={form.disposalReason}
                  onChange={(e) => setForm(prev => ({ ...prev, disposalReason: e.target.value }))}
                  placeholder="Enter reason for asset disposal"
                  rows={3}
                />
              </div>
            </div>
          </div>
        )}
        
        <div className="modal-actions">
          <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
            Cancel
          </button>
          <button 
            className={`btn btn-${modalType === 'disposal' ? 'danger' : 'primary'}`} 
            onClick={handleSubmit}
          >
            {modalType === 'allocation' ? (
              <>
                <FiArrowRightCircle />
                Create Allocation
              </>
            ) : (
              <>
                <FiTrash2 />
                Record Disposal
              </>
            )}
          </button>
        </div>
      </Modal>

      {/* View Details Modals */}
      {selectedRecord && (modalType === 'viewAllocation' || modalType === 'viewDisposal') && (
        <Modal 
          isOpen={showModal} 
          onClose={() => setShowModal(false)}
          title={modalType === 'viewAllocation' ? 'Allocation Details' : 'Disposal Details'}
          size="large"
        >
          {modalType === 'viewAllocation' ? (
            <div className="allocation-details">
              <div className="detail-grid">
                <div className="detail-item">
                  <label>Allocation ID:</label>
                  <span>{selectedRecord.allocationId}</span>
                </div>
                <div className="detail-item">
                  <label>Asset Code:</label>
                  <span>{selectedRecord.assetCode}</span>
                </div>
                <div className="detail-item">
                  <label>Asset Name:</label>
                  <span>{selectedRecord.assetName}</span>
                </div>
                <div className="detail-item">
                  <label>Transfer Date:</label>
                  <span>{formatDate(selectedRecord.transferDate)}</span>
                </div>
                <div className="detail-item">
                  <label>From Location:</label>
                  <span>{selectedRecord.fromLocation}</span>
                </div>
                <div className="detail-item">
                  <label>To Location:</label>
                  <span>{selectedRecord.toLocation}</span>
                </div>
                <div className="detail-item">
                  <label>From User:</label>
                  <span>{selectedRecord.fromUser}</span>
                </div>
                <div className="detail-item">
                  <label>To User:</label>
                  <span>{selectedRecord.toUser}</span>
                </div>
                <div className="detail-item">
                  <label>Status:</label>
                  <span className={`badge badge-${
                    selectedRecord.status === 'Completed' ? 'success' : 
                    selectedRecord.status === 'Pending' ? 'warning' : 'info'
                  }`}>
                    {selectedRecord.status}
                  </span>
                </div>
                <div className="detail-item">
                  <label>Authorized By:</label>
                  <span>{selectedRecord.authorizedBy}</span>
                </div>
                <div className="detail-item col-span-2">
                  <label>Reason:</label>
                  <span>{selectedRecord.reason}</span>
                </div>
                {selectedRecord.conditions && (
                  <div className="detail-item col-span-2">
                    <label>Conditions:</label>
                    <span>{selectedRecord.conditions}</span>
                  </div>
                )}
                <div className="detail-item">
                  <label>Created Date:</label>
                  <span>{formatDate(selectedRecord.createdDate)}</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="disposal-details">
              <div className="detail-grid">
                <div className="detail-item">
                  <label>Disposal ID:</label>
                  <span>{selectedRecord.disposalId}</span>
                </div>
                <div className="detail-item">
                  <label>Asset Code:</label>
                  <span>{selectedRecord.assetCode}</span>
                </div>
                <div className="detail-item">
                  <label>Asset Name:</label>
                  <span>{selectedRecord.assetName}</span>
                </div>
                <div className="detail-item">
                  <label>Disposal Date:</label>
                  <span>{formatDate(selectedRecord.disposalDate)}</span>
                </div>
                <div className="detail-item">
                  <label>Disposal Method:</label>
                  <span>{selectedRecord.disposalMethod}</span>
                </div>
                <div className="detail-item">
                  <label>Original Value:</label>
                  <span>{formatCurrency(selectedRecord.originalValue)}</span>
                </div>
                <div className="detail-item">
                  <label>Disposal Value:</label>
                  <span>{formatCurrency(selectedRecord.disposalValue)}</span>
                </div>
                <div className="detail-item">
                  <label>Gain/Loss:</label>
                  <span className={selectedRecord.gainLoss >= 0 ? 'text-success' : 'text-danger'}>
                    {formatCurrency(Math.abs(selectedRecord.gainLoss))} {selectedRecord.gainLoss >= 0 ? 'Gain' : 'Loss'}
                  </span>
                </div>
                <div className="detail-item">
                  <label>Buyer/Recipient:</label>
                  <span>{selectedRecord.buyer || 'N/A'}</span>
                </div>
                <div className="detail-item">
                  <label>Authorized By:</label>
                  <span>{selectedRecord.authorizedBy}</span>
                </div>
                <div className="detail-item col-span-2">
                  <label>Reason:</label>
                  <span>{selectedRecord.reason}</span>
                </div>
                <div className="detail-item">
                  <label>Created Date:</label>
                  <span>{formatDate(selectedRecord.createdDate)}</span>
                </div>
              </div>
            </div>
          )}
        </Modal>
      )}
    </div>
  );
};

export default AllocationDisposal;
