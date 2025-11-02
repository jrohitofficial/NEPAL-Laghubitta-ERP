import React, { useState, useRef, useMemo } from 'react';
import { FiTool, FiCalendar, FiAlertCircle, FiCheckCircle, FiClock, FiPlus, FiEdit, FiEye, FiSettings } from 'react-icons/fi';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import DataTable from '../../components/common/DataTable';
import ExportButtons from '../../components/common/ExportButtons';
import Modal from '../../components/common/Modal';
import { getMaintenanceRecords, addMaintenanceRecord, updateMaintenanceRecord, getMaintenanceAnalytics, assetCategories, getFixedAssets } from '../../data/assetsData';
import { formatCurrency, formatDate } from '../../utils/formatters';
import toast from 'react-hot-toast';

const MaintenanceTracking = () => {
  const pageRef = useRef();
  const [maintenanceRecords, setMaintenanceRecords] = useState(getMaintenanceRecords());
  const [assets] = useState(getFixedAssets());
  const [analytics] = useState(getMaintenanceAnalytics());
  const [showModal, setShowModal] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [modalType, setModalType] = useState('add'); // 'add', 'edit', 'view'
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [form, setForm] = useState({
    assetId: '',
    maintenanceType: 'Preventive',
    description: '',
    scheduledDate: '',
    completedDate: '',
    cost: '',
    vendor: '',
    performedBy: '',
    priority: 'Medium',
    status: 'Scheduled',
    notes: '',
    nextMaintenanceDate: ''
  });

  // Filter records
  const filteredRecords = useMemo(() => {
    let filtered = maintenanceRecords;
    
    if (filterStatus !== 'all') {
      filtered = filtered.filter(record => record.status === filterStatus);
    }
    
    if (filterType !== 'all') {
      filtered = filtered.filter(record => record.maintenanceType === filterType);
    }
    
    return filtered;
  }, [maintenanceRecords, filterStatus, filterType]);

  // Prepare chart data
  const monthlyMaintenance = useMemo(() => {
    const months = {};
    maintenanceRecords.forEach(record => {
      const month = new Date(record.scheduledDate).toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'short' 
      });
      months[month] = (months[month] || 0) + 1;
    });
    
    return Object.entries(months).map(([month, count]) => ({
      month,
      count,
      cost: maintenanceRecords
        .filter(r => new Date(r.scheduledDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short' }) === month)
        .reduce((sum, r) => sum + (r.cost || 0), 0)
    }));
  }, [maintenanceRecords]);

  const maintenanceByType = useMemo(() => {
    const types = {};
    maintenanceRecords.forEach(record => {
      types[record.maintenanceType] = (types[record.maintenanceType] || 0) + 1;
    });
    
    return Object.entries(types).map(([type, count]) => ({
      name: type,
      value: count,
      cost: maintenanceRecords
        .filter(r => r.maintenanceType === type)
        .reduce((sum, r) => sum + (r.cost || 0), 0)
    }));
  }, [maintenanceRecords]);

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

  const columns = useMemo(() => ([
    { key: 'maintenanceId', label: 'Maintenance ID', sortable: true },
    { key: 'assetCode', label: 'Asset Code', sortable: true },
    { key: 'assetName', label: 'Asset Name', sortable: true },
    { key: 'maintenanceType', label: 'Type', render: (value) => (
      <span className={`badge badge-${
        value === 'Preventive' ? 'info' : 
        value === 'Corrective' ? 'warning' : 
        value === 'Emergency' ? 'danger' : 'secondary'
      }`}>
        {value}
      </span>
    )},
    { key: 'scheduledDate', label: 'Scheduled Date', render: (value) => formatDate(value) },
    { key: 'status', label: 'Status', render: (value) => (
      <span className={`badge badge-${
        value === 'Completed' ? 'success' : 
        value === 'In Progress' ? 'warning' : 
        value === 'Overdue' ? 'danger' : 'info'
      }`}>
        {value}
      </span>
    )},
    { key: 'priority', label: 'Priority', render: (value) => (
      <span className={`badge badge-${
        value === 'High' ? 'danger' : 
        value === 'Medium' ? 'warning' : 'success'
      }`}>
        {value}
      </span>
    )},
    { key: 'cost', label: 'Cost', render: (value) => value ? formatCurrency(value) : 'N/A' },
    { key: 'performedBy', label: 'Performed By' },
    { key: 'actions', label: 'Actions', render: (_v, row) => (
      <div className="action-buttons">
        <button
          className="btn btn-sm btn-primary"
          onClick={(e) => { e.stopPropagation(); viewRecord(row); }}
          title="View Details"
        >
          <FiEye />
        </button>
        {row.status !== 'Completed' && (
          <button
            className="btn btn-sm btn-secondary"
            onClick={(e) => { e.stopPropagation(); editRecord(row); }}
            title="Edit Record"
          >
            <FiEdit />
          </button>
        )}
      </div>
    )}
  ]), []);

  const exportData = filteredRecords.map(r => ({
    'Maintenance ID': r.maintenanceId,
    'Asset Code': r.assetCode,
    'Asset Name': r.assetName,
    'Maintenance Type': r.maintenanceType,
    'Description': r.description,
    'Scheduled Date': formatDate(r.scheduledDate),
    'Completed Date': r.completedDate ? formatDate(r.completedDate) : 'N/A',
    'Status': r.status,
    'Priority': r.priority,
    'Cost': r.cost ? formatCurrency(r.cost) : 'N/A',
    'Vendor': r.vendor || 'N/A',
    'Performed By': r.performedBy,
    'Notes': r.notes || 'N/A',
    'Next Maintenance': r.nextMaintenanceDate ? formatDate(r.nextMaintenanceDate) : 'N/A',
    'Created Date': formatDate(r.createdDate)
  }));

  const exportColumns = [
    { header: 'Maintenance ID', dataKey: 'Maintenance ID' },
    { header: 'Asset Code', dataKey: 'Asset Code' },
    { header: 'Asset Name', dataKey: 'Asset Name' },
    { header: 'Maintenance Type', dataKey: 'Maintenance Type' },
    { header: 'Description', dataKey: 'Description' },
    { header: 'Scheduled Date', dataKey: 'Scheduled Date' },
    { header: 'Completed Date', dataKey: 'Completed Date' },
    { header: 'Status', dataKey: 'Status' },
    { header: 'Priority', dataKey: 'Priority' },
    { header: 'Cost', dataKey: 'Cost' },
    { header: 'Vendor', dataKey: 'Vendor' },
    { header: 'Performed By', dataKey: 'Performed By' },
    { header: 'Notes', dataKey: 'Notes' },
    { header: 'Next Maintenance', dataKey: 'Next Maintenance' }
  ];

  const addNewMaintenance = () => {
    setModalType('add');
    setForm({
      assetId: '',
      maintenanceType: 'Preventive',
      description: '',
      scheduledDate: new Date().toISOString().split('T')[0],
      completedDate: '',
      cost: '',
      vendor: '',
      performedBy: '',
      priority: 'Medium',
      status: 'Scheduled',
      notes: '',
      nextMaintenanceDate: ''
    });
    setShowModal(true);
  };

  const editRecord = (record) => {
    setModalType('edit');
    setSelectedRecord(record);
    setForm({
      assetId: record.assetId?.toString() || '',
      maintenanceType: record.maintenanceType,
      description: record.description,
      scheduledDate: record.scheduledDate,
      completedDate: record.completedDate || '',
      cost: record.cost?.toString() || '',
      vendor: record.vendor || '',
      performedBy: record.performedBy,
      priority: record.priority,
      status: record.status,
      notes: record.notes || '',
      nextMaintenanceDate: record.nextMaintenanceDate || ''
    });
    setShowModal(true);
  };

  const viewRecord = (record) => {
    setSelectedRecord(record);
    setModalType('view');
    setShowModal(true);
  };

  const handleSubmit = () => {
    if (!form.assetId || !form.description || !form.scheduledDate) {
      toast.error('Please fill all required fields');
      return;
    }

    const selectedAsset = assets.find(a => a.id === parseInt(form.assetId));
    if (!selectedAsset) {
      toast.error('Selected asset not found');
      return;
    }

    const maintenanceData = {
      assetId: parseInt(form.assetId),
      assetCode: selectedAsset.assetCode,
      assetName: selectedAsset.assetName,
      maintenanceType: form.maintenanceType,
      description: form.description,
      scheduledDate: form.scheduledDate,
      completedDate: form.completedDate || null,
      cost: form.cost ? parseFloat(form.cost) : null,
      vendor: form.vendor || null,
      performedBy: form.performedBy,
      priority: form.priority,
      status: form.status,
      notes: form.notes || null,
      nextMaintenanceDate: form.nextMaintenanceDate || null
    };

    if (modalType === 'add') {
      const newRecord = addMaintenanceRecord(maintenanceData);
      if (newRecord) {
        setMaintenanceRecords(getMaintenanceRecords());
        toast.success(`Maintenance record ${newRecord.maintenanceId} created successfully`);
      }
    } else if (modalType === 'edit') {
      const updated = updateMaintenanceRecord(selectedRecord.id, maintenanceData);
      if (updated) {
        setMaintenanceRecords(getMaintenanceRecords());
        toast.success(`Maintenance record updated successfully`);
      }
    }

    setShowModal(false);
    setSelectedRecord(null);
  };

  const activeAssets = assets.filter(a => a.status === 'Active');
  const upcomingMaintenance = maintenanceRecords.filter(r => 
    r.status === 'Scheduled' && 
    new Date(r.scheduledDate) <= new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
  );
  const overdueMaintenance = maintenanceRecords.filter(r => 
    r.status === 'Scheduled' && 
    new Date(r.scheduledDate) < new Date()
  );

  return (
    <div className="page" ref={pageRef}>
      <div className="page-header">
        <div>
          <h1>Maintenance Tracking</h1>
          <p>Schedule and track asset maintenance activities</p>
        </div>
        <ExportButtons 
          data={exportData} 
          columns={exportColumns} 
          filename="maintenance-records" 
          title="Maintenance Records"
          elementRef={pageRef} 
        />
      </div>

      {/* Analytics Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon primary">
            <FiTool />
          </div>
          <div className="stat-content">
            <h3>{analytics.totalRecords}</h3>
            <p>Total Maintenance Records</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon warning">
            <FiCalendar />
          </div>
          <div className="stat-content">
            <h3>{upcomingMaintenance.length}</h3>
            <p>Upcoming (7 Days)</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon danger">
            <FiAlertCircle />
          </div>
          <div className="stat-content">
            <h3>{overdueMaintenance.length}</h3>
            <p>Overdue Maintenance</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon success">
            <FiCheckCircle />
          </div>
          <div className="stat-content">
            <h3>{formatCurrency(analytics.totalCost)}</h3>
            <p>Total Maintenance Cost</p>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="chart-grid">
        <div className="card">
          <div className="card-header">
            <h3>Monthly Maintenance Activity</h3>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyMaintenance}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip 
                  formatter={(value, name) => [
                    name === 'count' ? `${value} records` : formatCurrency(value),
                    name === 'count' ? 'Maintenance Count' : 'Total Cost'
                  ]}
                />
                <Bar dataKey="count" fill="#8884d8" name="count" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h3>Maintenance by Type</h3>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={maintenanceByType}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({name, percent}) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {maintenanceByType.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Alerts Section */}
      {(upcomingMaintenance.length > 0 || overdueMaintenance.length > 0) && (
        <div className="alerts-section">
          {overdueMaintenance.length > 0 && (
            <div className="alert alert-danger">
              <FiAlertCircle />
              <div>
                <strong>Overdue Maintenance Alert!</strong>
                <p>{overdueMaintenance.length} maintenance activities are overdue. Please take immediate action.</p>
              </div>
            </div>
          )}
          
          {upcomingMaintenance.length > 0 && (
            <div className="alert alert-warning">
              <FiClock />
              <div>
                <strong>Upcoming Maintenance</strong>
                <p>{upcomingMaintenance.length} maintenance activities scheduled for the next 7 days.</p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Filters */}
      <div className="filters-section">
        <div className="filter-group">
          <label>Status:</label>
          <select 
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="Scheduled">Scheduled</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
            <option value="Overdue">Overdue</option>
          </select>
        </div>
        
        <div className="filter-group">
          <label>Type:</label>
          <select 
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
          >
            <option value="all">All Types</option>
            <option value="Preventive">Preventive</option>
            <option value="Corrective">Corrective</option>
            <option value="Emergency">Emergency</option>
            <option value="Routine">Routine</option>
          </select>
        </div>
        
        <div className="filter-summary">
          Showing {filteredRecords.length} maintenance records
        </div>
      </div>

      {/* Action Button */}
      <div className="page-actions">
        <button 
          className="btn btn-primary"
          onClick={addNewMaintenance}
        >
          <FiPlus /> Schedule Maintenance
        </button>
      </div>

      {/* Maintenance Records Table */}
      <div className="card">
        <div className="card-header">
          <h3>Maintenance Records</h3>
        </div>
        <DataTable data={filteredRecords} columns={columns} itemsPerPage={15} />
      </div>

      {/* Form Modal */}
      <Modal 
        isOpen={showModal && (modalType === 'add' || modalType === 'edit')} 
        onClose={() => setShowModal(false)}
        title={modalType === 'add' ? 'Schedule New Maintenance' : 'Edit Maintenance Record'}
        size="large"
      >
        <div className="maintenance-form">
          <div className="form-grid">
            <div className="form-group col-span-2">
              <label>Select Asset <span className="required">*</span></label>
              <select 
                value={form.assetId}
                onChange={(e) => setForm(prev => ({ ...prev, assetId: e.target.value }))}
                disabled={modalType === 'edit'}
              >
                <option value="">Select an asset</option>
                {activeAssets.map(asset => (
                  <option key={asset.id} value={asset.id}>
                    {asset.assetCode} - {asset.assetName} ({asset.location})
                  </option>
                ))}
              </select>
            </div>
            
            <div className="form-group">
              <label>Maintenance Type</label>
              <select 
                value={form.maintenanceType}
                onChange={(e) => setForm(prev => ({ ...prev, maintenanceType: e.target.value }))}
              >
                <option value="Preventive">Preventive</option>
                <option value="Corrective">Corrective</option>
                <option value="Emergency">Emergency</option>
                <option value="Routine">Routine</option>
              </select>
            </div>
            
            <div className="form-group">
              <label>Priority</label>
              <select 
                value={form.priority}
                onChange={(e) => setForm(prev => ({ ...prev, priority: e.target.value }))}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>
            
            <div className="form-group">
              <label>Scheduled Date <span className="required">*</span></label>
              <input 
                type="date"
                value={form.scheduledDate}
                onChange={(e) => setForm(prev => ({ ...prev, scheduledDate: e.target.value }))}
              />
            </div>
            
            <div className="form-group">
              <label>Status</label>
              <select 
                value={form.status}
                onChange={(e) => setForm(prev => ({ ...prev, status: e.target.value }))}
              >
                <option value="Scheduled">Scheduled</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
                <option value="Overdue">Overdue</option>
              </select>
            </div>
            
            <div className="form-group">
              <label>Completed Date</label>
              <input 
                type="date"
                value={form.completedDate}
                onChange={(e) => setForm(prev => ({ ...prev, completedDate: e.target.value }))}
              />
            </div>
            
            <div className="form-group">
              <label>Cost (रू)</label>
              <input 
                type="number"
                value={form.cost}
                onChange={(e) => setForm(prev => ({ ...prev, cost: e.target.value }))}
                placeholder="Maintenance cost"
                min="0"
              />
            </div>
            
            <div className="form-group">
              <label>Vendor/Contractor</label>
              <input 
                type="text"
                value={form.vendor}
                onChange={(e) => setForm(prev => ({ ...prev, vendor: e.target.value }))}
                placeholder="Vendor or contractor name"
              />
            </div>
            
            <div className="form-group">
              <label>Performed By</label>
              <input 
                type="text"
                value={form.performedBy}
                onChange={(e) => setForm(prev => ({ ...prev, performedBy: e.target.value }))}
                placeholder="Technician or team name"
              />
            </div>
            
            <div className="form-group">
              <label>Next Maintenance Date</label>
              <input 
                type="date"
                value={form.nextMaintenanceDate}
                onChange={(e) => setForm(prev => ({ ...prev, nextMaintenanceDate: e.target.value }))}
              />
            </div>
            
            <div className="form-group col-span-2">
              <label>Description <span className="required">*</span></label>
              <textarea 
                value={form.description}
                onChange={(e) => setForm(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Describe the maintenance activity"
                rows={3}
              />
            </div>
            
            <div className="form-group col-span-2">
              <label>Notes</label>
              <textarea 
                value={form.notes}
                onChange={(e) => setForm(prev => ({ ...prev, notes: e.target.value }))}
                placeholder="Additional notes or observations"
                rows={2}
              />
            </div>
          </div>
        </div>
        
        <div className="modal-actions">
          <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
            Cancel
          </button>
          <button className="btn btn-primary" onClick={handleSubmit}>
            <FiSettings />
            {modalType === 'add' ? 'Schedule Maintenance' : 'Update Record'}
          </button>
        </div>
      </Modal>

      {/* View Details Modal */}
      {selectedRecord && modalType === 'view' && (
        <Modal 
          isOpen={showModal} 
          onClose={() => setShowModal(false)}
          title="Maintenance Record Details"
          size="large"
        >
          <div className="maintenance-details">
            <div className="detail-grid">
              <div className="detail-item">
                <label>Maintenance ID:</label>
                <span>{selectedRecord.maintenanceId}</span>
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
                <label>Maintenance Type:</label>
                <span className={`badge badge-${
                  selectedRecord.maintenanceType === 'Preventive' ? 'info' : 
                  selectedRecord.maintenanceType === 'Corrective' ? 'warning' : 
                  selectedRecord.maintenanceType === 'Emergency' ? 'danger' : 'secondary'
                }`}>
                  {selectedRecord.maintenanceType}
                </span>
              </div>
              <div className="detail-item">
                <label>Priority:</label>
                <span className={`badge badge-${
                  selectedRecord.priority === 'High' ? 'danger' : 
                  selectedRecord.priority === 'Medium' ? 'warning' : 'success'
                }`}>
                  {selectedRecord.priority}
                </span>
              </div>
              <div className="detail-item">
                <label>Status:</label>
                <span className={`badge badge-${
                  selectedRecord.status === 'Completed' ? 'success' : 
                  selectedRecord.status === 'In Progress' ? 'warning' : 
                  selectedRecord.status === 'Overdue' ? 'danger' : 'info'
                }`}>
                  {selectedRecord.status}
                </span>
              </div>
              <div className="detail-item">
                <label>Scheduled Date:</label>
                <span>{formatDate(selectedRecord.scheduledDate)}</span>
              </div>
              <div className="detail-item">
                <label>Completed Date:</label>
                <span>{selectedRecord.completedDate ? formatDate(selectedRecord.completedDate) : 'Not completed'}</span>
              </div>
              <div className="detail-item">
                <label>Cost:</label>
                <span>{selectedRecord.cost ? formatCurrency(selectedRecord.cost) : 'N/A'}</span>
              </div>
              <div className="detail-item">
                <label>Vendor:</label>
                <span>{selectedRecord.vendor || 'N/A'}</span>
              </div>
              <div className="detail-item">
                <label>Performed By:</label>
                <span>{selectedRecord.performedBy}</span>
              </div>
              <div className="detail-item">
                <label>Next Maintenance:</label>
                <span>{selectedRecord.nextMaintenanceDate ? formatDate(selectedRecord.nextMaintenanceDate) : 'Not scheduled'}</span>
              </div>
              <div className="detail-item col-span-2">
                <label>Description:</label>
                <span>{selectedRecord.description}</span>
              </div>
              {selectedRecord.notes && (
                <div className="detail-item col-span-2">
                  <label>Notes:</label>
                  <span>{selectedRecord.notes}</span>
                </div>
              )}
              <div className="detail-item">
                <label>Created Date:</label>
                <span>{formatDate(selectedRecord.createdDate)}</span>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default MaintenanceTracking;
