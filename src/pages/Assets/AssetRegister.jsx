import React, { useState, useRef, useMemo } from 'react';
import { FiPackage, FiDollarSign, FiTrendingDown, FiTool, FiPlus, FiEdit, FiEye, FiTrash2 } from 'react-icons/fi';
import DataTable from '../../components/common/DataTable';
import ExportButtons from '../../components/common/ExportButtons';
import Modal from '../../components/common/Modal';
import { getFixedAssets, addAsset, updateAsset, disposeAsset, getAssetAnalytics, assetCategories, assetLocations, assetConditions, depreciationMethods } from '../../data/assetsData';
import { formatCurrency, formatDate } from '../../utils/formatters';
import toast from 'react-hot-toast';

const AssetRegister = () => {
  const pageRef = useRef();
  const [assets, setAssets] = useState(getFixedAssets());
  const [analytics] = useState(getAssetAnalytics());
  const [showModal, setShowModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedAsset, setSelectedAsset] = useState(null);
  const [modalType, setModalType] = useState('add'); // 'add', 'edit', 'view', 'dispose'
  const [form, setForm] = useState({
    assetCode: '',
    assetName: '',
    category: '',
    purchaseDate: '',
    purchasePrice: '',
    supplier: '',
    location: '',
    condition: 'excellent',
    assignedTo: '',
    depreciationMethod: 'straight_line',
    depreciationRate: '',
    usefulLife: '',
    salvageValue: '',
    warrantyExpiry: '',
    insuranceDetails: {
      policyNumber: '',
      provider: '',
      coverage: '',
      expiryDate: ''
    }
  });

  const columns = useMemo(() => ([
    { key: 'assetCode', label: 'Asset Code', sortable: true },
    { key: 'assetName', label: 'Asset Name', sortable: true },
    { key: 'category', label: 'Category', render: (value) => {
      const cat = assetCategories.find(c => c.id === value);
      return cat ? cat.name : value;
    }},
    { key: 'purchaseDate', label: 'Purchase Date', render: (value) => formatDate(value) },
    { key: 'purchasePrice', label: 'Original Cost', render: (value) => formatCurrency(value) },
    { key: 'currentValue', label: 'Current Value', render: (value) => formatCurrency(value) },
    { key: 'location', label: 'Location' },
    { key: 'condition', label: 'Condition', render: (value) => {
      const condition = assetConditions.find(c => c.id === value);
      return (
        <span className={`badge badge-${condition ? condition.color : 'secondary'}`}>
          {condition ? condition.name : value}
        </span>
      );
    }},
    { key: 'status', label: 'Status', render: (value) => (
      <span className={`badge badge-${
        value === 'Active' ? 'success' : 
        value === 'Disposed' ? 'danger' : 
        value === 'Under Maintenance' ? 'warning' : 'secondary'
      }`}>
        {value}
      </span>
    )},
    { key: 'actions', label: 'Actions', render: (_v, row) => (
      <div className="action-buttons">
        <button
          className="btn btn-sm btn-primary"
          onClick={(e) => { e.stopPropagation(); viewAsset(row); }}
          title="View Details"
        >
          <FiEye />
        </button>
        {row.status === 'Active' && (
          <>
            <button
              className="btn btn-sm btn-secondary"
              onClick={(e) => { e.stopPropagation(); editAsset(row); }}
              title="Edit Asset"
            >
              <FiEdit />
            </button>
            <button
              className="btn btn-sm btn-danger"
              onClick={(e) => { e.stopPropagation(); disposeAssetHandler(row); }}
              title="Dispose Asset"
            >
              <FiTrash2 />
            </button>
          </>
        )}
      </div>
    )}
  ]), []);

  const exportData = assets.map(a => ({
    'Asset Code': a.assetCode,
    'Asset Name': a.assetName,
    'Category': assetCategories.find(c => c.id === a.category)?.name || a.category,
    'Purchase Date': formatDate(a.purchaseDate),
    'Original Cost': formatCurrency(a.purchasePrice),
    'Current Value': formatCurrency(a.currentValue),
    'Accumulated Depreciation': formatCurrency(a.accumulatedDepreciation),
    'Location': a.location,
    'Assigned To': a.assignedTo,
    'Condition': assetConditions.find(c => c.id === a.condition)?.name || a.condition,
    'Status': a.status,
    'Supplier': a.supplier,
    'Warranty Expiry': a.warrantyExpiry ? formatDate(a.warrantyExpiry) : 'N/A',
    'Depreciation Method': a.depreciationMethod,
    'Depreciation Rate (%)': a.depreciationRate,
    'Useful Life (Years)': a.usefulLife
  }));

  const exportColumns = [
    { header: 'Asset Code', dataKey: 'Asset Code' },
    { header: 'Asset Name', dataKey: 'Asset Name' },
    { header: 'Category', dataKey: 'Category' },
    { header: 'Purchase Date', dataKey: 'Purchase Date' },
    { header: 'Original Cost', dataKey: 'Original Cost' },
    { header: 'Current Value', dataKey: 'Current Value' },
    { header: 'Accumulated Depreciation', dataKey: 'Accumulated Depreciation' },
    { header: 'Location', dataKey: 'Location' },
    { header: 'Assigned To', dataKey: 'Assigned To' },
    { header: 'Condition', dataKey: 'Condition' },
    { header: 'Status', dataKey: 'Status' },
    { header: 'Supplier', dataKey: 'Supplier' },
    { header: 'Warranty Expiry', dataKey: 'Warranty Expiry' },
    { header: 'Depreciation Method', dataKey: 'Depreciation Method' },
    { header: 'Depreciation Rate (%)', dataKey: 'Depreciation Rate (%)' },
    { header: 'Useful Life (Years)', dataKey: 'Useful Life (Years)' }
  ];

  const addNewAsset = () => {
    setModalType('add');
    setForm({
      assetCode: `AST${String(assets.length + 1).padStart(3, '0')}`,
      assetName: '',
      category: '',
      purchaseDate: '',
      purchasePrice: '',
      supplier: '',
      location: '',
      condition: 'excellent',
      assignedTo: '',
      depreciationMethod: 'straight_line',
      depreciationRate: '',
      usefulLife: '',
      salvageValue: '',
      warrantyExpiry: '',
      insuranceDetails: {
        policyNumber: '',
        provider: '',
        coverage: '',
        expiryDate: ''
      }
    });
    setShowModal(true);
  };

  const viewAsset = (asset) => {
    setSelectedAsset(asset);
    setShowDetailsModal(true);
  };

  const editAsset = (asset) => {
    setModalType('edit');
    setSelectedAsset(asset);
    setForm({
      assetCode: asset.assetCode,
      assetName: asset.assetName,
      category: asset.category,
      purchaseDate: asset.purchaseDate,
      purchasePrice: asset.purchasePrice.toString(),
      supplier: asset.supplier,
      location: asset.location,
      condition: asset.condition,
      assignedTo: asset.assignedTo,
      depreciationMethod: asset.depreciationMethod,
      depreciationRate: asset.depreciationRate.toString(),
      usefulLife: asset.usefulLife.toString(),
      salvageValue: asset.salvageValue?.toString() || '',
      warrantyExpiry: asset.warrantyExpiry || '',
      insuranceDetails: asset.insuranceDetails || {
        policyNumber: '',
        provider: '',
        coverage: '',
        expiryDate: ''
      }
    });
    setShowModal(true);
  };

  const disposeAssetHandler = (asset) => {
    setModalType('dispose');
    setSelectedAsset(asset);
    setForm({
      disposalMethod: 'Sale',
      disposalValue: '',
      reason: '',
      buyer: '',
      authorizedBy: ''
    });
    setShowModal(true);
  };

  const handleCategoryChange = (categoryId) => {
    const category = assetCategories.find(c => c.id === categoryId);
    setForm(prev => ({
      ...prev,
      category: categoryId,
      depreciationRate: category ? category.depreciationRate.toString() : '',
      depreciationMethod: category ? category.method.toLowerCase().replace(' ', '_') : 'straight_line'
    }));
  };

  const handleSubmit = () => {
    if (modalType === 'dispose') {
      if (!form.disposalMethod || !form.disposalValue || !form.reason) {
        toast.error('Please fill all required disposal fields');
        return;
      }

      const disposal = disposeAsset(selectedAsset.id, {
        disposalMethod: form.disposalMethod,
        disposalValue: parseFloat(form.disposalValue),
        reason: form.reason,
        buyer: form.buyer,
        authorizedBy: form.authorizedBy || 'System User'
      });

      if (disposal) {
        setAssets(getFixedAssets());
        toast.success(`Asset ${selectedAsset.assetCode} disposed successfully`);
      }
    } else {
      if (!form.assetName || !form.category || !form.purchaseDate || !form.purchasePrice) {
        toast.error('Please fill all required fields');
        return;
      }

      const assetData = {
        ...form,
        purchasePrice: parseFloat(form.purchasePrice),
        depreciationRate: parseFloat(form.depreciationRate),
        usefulLife: parseInt(form.usefulLife),
        salvageValue: form.salvageValue ? parseFloat(form.salvageValue) : 0,
        insuranceDetails: form.insuranceDetails.policyNumber ? {
          ...form.insuranceDetails,
          coverage: parseFloat(form.insuranceDetails.coverage)
        } : null
      };

      if (modalType === 'add') {
        const newAsset = addAsset(assetData);
        setAssets(getFixedAssets());
        toast.success(`Asset ${newAsset.assetCode} added successfully`);
      } else if (modalType === 'edit') {
        const updated = updateAsset(selectedAsset.id, assetData);
        if (updated) {
          setAssets(getFixedAssets());
          toast.success(`Asset ${form.assetCode} updated successfully`);
        }
      }
    }

    setShowModal(false);
    setSelectedAsset(null);
  };

  return (
    <div className="page" ref={pageRef}>
      <div className="page-header">
        <div>
          <h1>Fixed Assets Register</h1>
          <p>Manage and track all fixed assets and their depreciation</p>
        </div>
        <ExportButtons 
          data={exportData} 
          columns={exportColumns} 
          filename="fixed-assets-register" 
          title="Fixed Assets Register"
          elementRef={pageRef} 
        />
      </div>

      {/* Analytics Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon primary">
            <FiPackage />
          </div>
          <div className="stat-content">
            <h3>{analytics.totalAssets}</h3>
            <p>Total Active Assets</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon success">
            <FiDollarSign />
          </div>
          <div className="stat-content">
            <h3>{formatCurrency(analytics.totalValue)}</h3>
            <p>Current Asset Value</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon warning">
            <FiTrendingDown />
          </div>
          <div className="stat-content">
            <h3>{formatCurrency(analytics.totalDepreciation)}</h3>
            <p>Total Depreciation</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon info">
            <FiTool />
          </div>
          <div className="stat-content">
            <h3>{analytics.upcomingMaintenance}</h3>
            <p>Upcoming Maintenance</p>
          </div>
        </div>
      </div>

      {/* Action Button */}
      <div className="page-actions">
        <button 
          className="btn btn-primary"
          onClick={addNewAsset}
        >
          <FiPlus /> Add New Asset
        </button>
      </div>

      {/* Assets Table */}
      <div className="card">
        <div className="card-header">
          <h3>Assets Register</h3>
        </div>
        <DataTable data={assets} columns={columns} itemsPerPage={15} />
      </div>

      {/* Asset Form Modal */}
      <Modal 
        isOpen={showModal} 
        onClose={() => setShowModal(false)}
        title={
          modalType === 'add' ? 'Add New Asset' :
          modalType === 'edit' ? 'Edit Asset' :
          'Dispose Asset'
        }
        size={modalType === 'dispose' ? 'medium' : 'large'}
      >
        {modalType === 'dispose' ? (
          <div className="disposal-form">
            <div className="asset-info">
              <h4>Asset: {selectedAsset?.assetName}</h4>
              <p>Code: {selectedAsset?.assetCode} | Current Value: {formatCurrency(selectedAsset?.currentValue || 0)}</p>
            </div>
            
            <div className="form-grid">
              <div className="form-group">
                <label>Disposal Method <span className="required">*</span></label>
                <select 
                  value={form.disposalMethod}
                  onChange={(e) => setForm(prev => ({ ...prev, disposalMethod: e.target.value }))}
                >
                  <option value="Sale">Sale</option>
                  <option value="Scrap">Scrap</option>
                  <option value="Donation">Donation</option>
                  <option value="Write-off">Write-off</option>
                  <option value="Transfer">Transfer</option>
                </select>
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
                  value={form.reason}
                  onChange={(e) => setForm(prev => ({ ...prev, reason: e.target.value }))}
                  placeholder="Enter reason for disposal"
                  rows={3}
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="asset-form">
            <div className="form-grid">
              <div className="form-group">
                <label>Asset Code</label>
                <input 
                  type="text"
                  value={form.assetCode}
                  onChange={(e) => setForm(prev => ({ ...prev, assetCode: e.target.value }))}
                  disabled={modalType === 'edit'}
                  placeholder="Asset code"
                />
              </div>
              
              <div className="form-group">
                <label>Asset Name <span className="required">*</span></label>
                <input 
                  type="text"
                  value={form.assetName}
                  onChange={(e) => setForm(prev => ({ ...prev, assetName: e.target.value }))}
                  placeholder="Enter asset name"
                />
              </div>
              
              <div className="form-group">
                <label>Category <span className="required">*</span></label>
                <select 
                  value={form.category}
                  onChange={(e) => handleCategoryChange(e.target.value)}
                >
                  <option value="">Select category</option>
                  {assetCategories.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>
              
              <div className="form-group">
                <label>Purchase Date <span className="required">*</span></label>
                <input 
                  type="date"
                  value={form.purchaseDate}
                  onChange={(e) => setForm(prev => ({ ...prev, purchaseDate: e.target.value }))}
                />
              </div>
              
              <div className="form-group">
                <label>Purchase Price (रू) <span className="required">*</span></label>
                <input 
                  type="number"
                  value={form.purchasePrice}
                  onChange={(e) => setForm(prev => ({ ...prev, purchasePrice: e.target.value }))}
                  placeholder="Enter purchase price"
                  min="0"
                />
              </div>
              
              <div className="form-group">
                <label>Supplier</label>
                <input 
                  type="text"
                  value={form.supplier}
                  onChange={(e) => setForm(prev => ({ ...prev, supplier: e.target.value }))}
                  placeholder="Enter supplier name"
                />
              </div>
              
              <div className="form-group">
                <label>Location</label>
                <select 
                  value={form.location}
                  onChange={(e) => setForm(prev => ({ ...prev, location: e.target.value }))}
                >
                  <option value="">Select location</option>
                  {assetLocations.map(location => (
                    <option key={location} value={location}>{location}</option>
                  ))}
                </select>
              </div>
              
              <div className="form-group">
                <label>Condition</label>
                <select 
                  value={form.condition}
                  onChange={(e) => setForm(prev => ({ ...prev, condition: e.target.value }))}
                >
                  {assetConditions.map(condition => (
                    <option key={condition.id} value={condition.id}>{condition.name}</option>
                  ))}
                </select>
              </div>
              
              <div className="form-group">
                <label>Assigned To</label>
                <input 
                  type="text"
                  value={form.assignedTo}
                  onChange={(e) => setForm(prev => ({ ...prev, assignedTo: e.target.value }))}
                  placeholder="Department or person"
                />
              </div>
              
              <div className="form-group">
                <label>Depreciation Method</label>
                <select 
                  value={form.depreciationMethod}
                  onChange={(e) => setForm(prev => ({ ...prev, depreciationMethod: e.target.value }))}
                >
                  {depreciationMethods.map(method => (
                    <option key={method.id} value={method.id}>{method.name}</option>
                  ))}
                </select>
              </div>
              
              <div className="form-group">
                <label>Depreciation Rate (%)</label>
                <input 
                  type="number"
                  value={form.depreciationRate}
                  onChange={(e) => setForm(prev => ({ ...prev, depreciationRate: e.target.value }))}
                  placeholder="Depreciation rate"
                  min="0"
                  max="100"
                  step="0.1"
                />
              </div>
              
              <div className="form-group">
                <label>Useful Life (Years)</label>
                <input 
                  type="number"
                  value={form.usefulLife}
                  onChange={(e) => setForm(prev => ({ ...prev, usefulLife: e.target.value }))}
                  placeholder="Useful life in years"
                  min="1"
                />
              </div>
              
              <div className="form-group">
                <label>Salvage Value (রू)</label>
                <input 
                  type="number"
                  value={form.salvageValue}
                  onChange={(e) => setForm(prev => ({ ...prev, salvageValue: e.target.value }))}
                  placeholder="Salvage value"
                  min="0"
                />
              </div>
              
              <div className="form-group">
                <label>Warranty Expiry</label>
                <input 
                  type="date"
                  value={form.warrantyExpiry}
                  onChange={(e) => setForm(prev => ({ ...prev, warrantyExpiry: e.target.value }))}
                />
              </div>
              
              {/* Insurance Details */}
              <div className="col-span-2">
                <h4>Insurance Details (Optional)</h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>Policy Number</label>
                    <input 
                      type="text"
                      value={form.insuranceDetails.policyNumber}
                      onChange={(e) => setForm(prev => ({
                        ...prev,
                        insuranceDetails: { ...prev.insuranceDetails, policyNumber: e.target.value }
                      }))}
                      placeholder="Insurance policy number"
                    />
                  </div>
                  
                  <div className="form-group">
                    <label>Insurance Provider</label>
                    <input 
                      type="text"
                      value={form.insuranceDetails.provider}
                      onChange={(e) => setForm(prev => ({
                        ...prev,
                        insuranceDetails: { ...prev.insuranceDetails, provider: e.target.value }
                      }))}
                      placeholder="Insurance company name"
                    />
                  </div>
                  
                  <div className="form-group">
                    <label>Coverage Amount (রू)</label>
                    <input 
                      type="number"
                      value={form.insuranceDetails.coverage}
                      onChange={(e) => setForm(prev => ({
                        ...prev,
                        insuranceDetails: { ...prev.insuranceDetails, coverage: e.target.value }
                      }))}
                      placeholder="Insurance coverage"
                      min="0"
                    />
                  </div>
                  
                  <div className="form-group">
                    <label>Expiry Date</label>
                    <input 
                      type="date"
                      value={form.insuranceDetails.expiryDate}
                      onChange={(e) => setForm(prev => ({
                        ...prev,
                        insuranceDetails: { ...prev.insuranceDetails, expiryDate: e.target.value }
                      }))}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
        
        <div className="modal-actions">
          <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
            Cancel
          </button>
          <button 
            className={`btn btn-${modalType === 'dispose' ? 'danger' : 'primary'}`} 
            onClick={handleSubmit}
          >
            {modalType === 'add' && <FiPlus />}
            {modalType === 'edit' && <FiEdit />}
            {modalType === 'dispose' && <FiTrash2 />}
            {modalType === 'add' ? 'Add Asset' : 
             modalType === 'edit' ? 'Update Asset' : 'Dispose Asset'}
          </button>
        </div>
      </Modal>

      {/* Asset Details Modal */}
      {selectedAsset && (
        <Modal 
          isOpen={showDetailsModal} 
          onClose={() => setShowDetailsModal(false)}
          title="Asset Details"
          size="large"
        >
          <div className="asset-details">
            <div className="detail-grid">
              <div className="detail-item">
                <label>Asset Code:</label>
                <span>{selectedAsset.assetCode}</span>
              </div>
              <div className="detail-item">
                <label>Asset Name:</label>
                <span>{selectedAsset.assetName}</span>
              </div>
              <div className="detail-item">
                <label>Category:</label>
                <span>{assetCategories.find(c => c.id === selectedAsset.category)?.name || selectedAsset.category}</span>
              </div>
              <div className="detail-item">
                <label>Purchase Date:</label>
                <span>{formatDate(selectedAsset.purchaseDate)}</span>
              </div>
              <div className="detail-item">
                <label>Original Cost:</label>
                <span>{formatCurrency(selectedAsset.purchasePrice)}</span>
              </div>
              <div className="detail-item">
                <label>Current Value:</label>
                <span>{formatCurrency(selectedAsset.currentValue)}</span>
              </div>
              <div className="detail-item">
                <label>Accumulated Depreciation:</label>
                <span>{formatCurrency(selectedAsset.accumulatedDepreciation)}</span>
              </div>
              <div className="detail-item">
                <label>Location:</label>
                <span>{selectedAsset.location}</span>
              </div>
              <div className="detail-item">
                <label>Assigned To:</label>
                <span>{selectedAsset.assignedTo}</span>
              </div>
              <div className="detail-item">
                <label>Condition:</label>
                <span className={`badge badge-${assetConditions.find(c => c.id === selectedAsset.condition)?.color || 'secondary'}`}>
                  {assetConditions.find(c => c.id === selectedAsset.condition)?.name || selectedAsset.condition}
                </span>
              </div>
              <div className="detail-item">
                <label>Status:</label>
                <span className={`badge badge-${
                  selectedAsset.status === 'Active' ? 'success' : 
                  selectedAsset.status === 'Disposed' ? 'danger' : 'warning'
                }`}>
                  {selectedAsset.status}
                </span>
              </div>
              <div className="detail-item">
                <label>Supplier:</label>
                <span>{selectedAsset.supplier}</span>
              </div>
              <div className="detail-item">
                <label>Warranty Expiry:</label>
                <span>{selectedAsset.warrantyExpiry ? formatDate(selectedAsset.warrantyExpiry) : 'N/A'}</span>
              </div>
              <div className="detail-item">
                <label>Depreciation Method:</label>
                <span>{depreciationMethods.find(m => m.id === selectedAsset.depreciationMethod)?.name || selectedAsset.depreciationMethod}</span>
              </div>
              <div className="detail-item">
                <label>Depreciation Rate:</label>
                <span>{selectedAsset.depreciationRate}% per annum</span>
              </div>
              <div className="detail-item">
                <label>Useful Life:</label>
                <span>{selectedAsset.usefulLife} years</span>
              </div>
              
              {selectedAsset.insuranceDetails && (
                <>
                  <div className="col-span-2">
                    <h4>Insurance Information</h4>
                  </div>
                  <div className="detail-item">
                    <label>Policy Number:</label>
                    <span>{selectedAsset.insuranceDetails.policyNumber}</span>
                  </div>
                  <div className="detail-item">
                    <label>Insurance Provider:</label>
                    <span>{selectedAsset.insuranceDetails.provider}</span>
                  </div>
                  <div className="detail-item">
                    <label>Coverage Amount:</label>
                    <span>{formatCurrency(selectedAsset.insuranceDetails.coverage)}</span>
                  </div>
                  <div className="detail-item">
                    <label>Expiry Date:</label>
                    <span>{formatDate(selectedAsset.insuranceDetails.expiryDate)}</span>
                  </div>
                </>
              )}
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default AssetRegister;
