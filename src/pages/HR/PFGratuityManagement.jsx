import React, { useState, useRef, useMemo } from 'react';
import { FiUser, FiDollarSign, FiCalendar, FiFileText, FiTrendingUp, FiAlertCircle, FiEye, FiPlus } from 'react-icons/fi';
import DataTable from '../../components/common/DataTable';
import ExportButtons from '../../components/common/ExportButtons';
import Modal from '../../components/common/Modal';
import { 
  getPfGratuityRecords, 
  getEmployees,
  calculatePfContribution,
  calculateGratuityEligibility,
  addPfGratuityRecord,
  getPfGratuityAnalytics
} from '../../data/hrData';
import { formatCurrency, formatDate } from '../../utils/formatters';
import toast from 'react-hot-toast';

const PFGratuityManagement = () => {
  const pageRef = useRef();
  const [records, setRecords] = useState(getPfGratuityRecords());
  const [employees] = useState(getEmployees());
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('view'); // 'view', 'add'
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [activeTab, setActiveTab] = useState('pf'); // 'pf', 'gratuity'
  const [form, setForm] = useState({
    employeeId: '',
    contributionMonth: new Date().toISOString().slice(0, 7), // YYYY-MM format
    employeeContribution: '',
    employerContribution: '',
    remarks: ''
  });

  const analytics = getPfGratuityAnalytics();

  // Filter records by type
  const pfRecords = records.filter(record => record.type === 'pf');
  const gratuityRecords = records.filter(record => record.type === 'gratuity');

  const pfColumns = useMemo(() => ([
    { 
      key: 'employeeName', 
      label: 'Employee', 
      sortable: true,
      render: (value, row) => {
        const employee = employees.find(emp => emp.id === row.employeeId);
        return employee ? `${employee.fullName} (${employee.employeeId})` : value;
      }
    },
    { 
      key: 'contributionMonth', 
      label: 'Month/Year',
      render: (value) => {
        const [year, month] = value.split('-');
        return `${month}/${year}`;
      }
    },
    { 
      key: 'employeeContribution', 
      label: 'Employee Contribution', 
      render: (value) => formatCurrency(value)
    },
    { 
      key: 'employerContribution', 
      label: 'Employer Contribution', 
      render: (value) => formatCurrency(value)
    },
    { 
      key: 'totalContribution', 
      label: 'Total Contribution', 
      render: (value) => (
        <span className="text-success font-weight-bold">{formatCurrency(value)}</span>
      )
    },
    { 
      key: 'interestEarned', 
      label: 'Interest Earned', 
      render: (value) => formatCurrency(value || 0)
    },
    { 
      key: 'cumulativeBalance', 
      label: 'Balance', 
      render: (value) => formatCurrency(value)
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (_v, row) => (
        <div className="action-buttons">
          <button
            className="btn btn-sm btn-primary"
            onClick={() => viewRecord(row)}
            title="View Details"
          >
            <FiEye />
          </button>
        </div>
      )
    }
  ]), [employees]);

  const gratuityColumns = useMemo(() => ([
    { 
      key: 'employeeName', 
      label: 'Employee', 
      sortable: true,
      render: (value, row) => {
        const employee = employees.find(emp => emp.id === row.employeeId);
        return employee ? `${employee.fullName} (${employee.employeeId})` : value;
      }
    },
    { key: 'joinDate', label: 'Join Date', render: (value) => formatDate(value) },
    { 
      key: 'serviceYears', 
      label: 'Service Years',
      render: (value) => `${value.toFixed(1)} years`
    },
    { 
      key: 'lastDrawnSalary', 
      label: 'Last Drawn Salary', 
      render: (value) => formatCurrency(value)
    },
    { 
      key: 'gratuityEligible', 
      label: 'Eligible Amount', 
      render: (value) => formatCurrency(value)
    },
    { 
      key: 'status', 
      label: 'Status', 
      render: (value, row) => {
        const eligible = row.serviceYears >= 5;
        return (
          <span className={`badge badge-${eligible ? 'success' : 'warning'}`}>
            {eligible ? 'Eligible' : 'Not Eligible'}
          </span>
        );
      }
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (_v, row) => (
        <div className="action-buttons">
          <button
            className="btn btn-sm btn-primary"
            onClick={() => viewRecord(row)}
            title="View Details"
          >
            <FiEye />
          </button>
        </div>
      )
    }
  ]), [employees]);

  const exportPfData = pfRecords.map(record => {
    const employee = employees.find(emp => emp.id === record.employeeId);
    const [year, month] = record.contributionMonth.split('-');
    
    return {
      'Employee Name': employee?.fullName || 'Unknown',
      'Employee ID': employee?.employeeId || 'Unknown',
      'Department': employee?.department || '-',
      'Month': month,
      'Year': year,
      'Employee Contribution': formatCurrency(record.employeeContribution),
      'Employer Contribution': formatCurrency(record.employerContribution),
      'Total Contribution': formatCurrency(record.totalContribution),
      'Interest Earned': formatCurrency(record.interestEarned || 0),
      'Cumulative Balance': formatCurrency(record.cumulativeBalance),
      'Contribution Date': record.contributionDate ? formatDate(record.contributionDate) : '-'
    };
  });

  const exportGratuityData = gratuityRecords.map(record => {
    const employee = employees.find(emp => emp.id === record.employeeId);
    
    return {
      'Employee Name': employee?.fullName || 'Unknown',
      'Employee ID': employee?.employeeId || 'Unknown',
      'Department': employee?.department || '-',
      'Join Date': formatDate(record.joinDate),
      'Service Years': `${record.serviceYears.toFixed(1)} years`,
      'Last Drawn Salary': formatCurrency(record.lastDrawnSalary),
      'Gratuity Eligible': formatCurrency(record.gratuityEligible),
      'Status': record.serviceYears >= 5 ? 'Eligible' : 'Not Eligible',
      'Calculated Date': record.calculationDate ? formatDate(record.calculationDate) : '-'
    };
  });

  const addPfContribution = () => {
    setModalType('add');
    setForm({
      employeeId: '',
      contributionMonth: new Date().toISOString().slice(0, 7),
      employeeContribution: '',
      employerContribution: '',
      remarks: ''
    });
    setShowModal(true);
  };

  const viewRecord = (record) => {
    setSelectedRecord(record);
    setModalType('view');
    setShowModal(true);
  };

  const handleSubmit = () => {
    if (!form.employeeId || !form.contributionMonth || !form.employeeContribution) {
      toast.error('Please fill all required fields');
      return;
    }

    const employee = employees.find(emp => emp.id === form.employeeId);
    if (!employee) {
      toast.error('Employee not found');
      return;
    }

    const recordData = {
      employeeId: form.employeeId,
      type: 'pf',
      contributionMonth: form.contributionMonth,
      employeeContribution: parseFloat(form.employeeContribution),
      employerContribution: parseFloat(form.employerContribution) || 
                           parseFloat(form.employeeContribution), // Default to same as employee
      totalContribution: parseFloat(form.employeeContribution) + 
                        (parseFloat(form.employerContribution) || parseFloat(form.employeeContribution)),
      contributionDate: new Date().toISOString().split('T')[0],
      remarks: form.remarks
    };

    addPfGratuityRecord(recordData);
    setRecords(getPfGratuityRecords());
    toast.success(`PF contribution added for ${employee.fullName}`);
    setShowModal(false);
  };

  const calculateExpectedPfContribution = (employeeId) => {
    const employee = employees.find(emp => emp.id === employeeId);
    if (!employee) return { employee: 0, employer: 0 };

    return calculatePfContribution(employee.salary.basic);
  };

  return (
    <div className="page" ref={pageRef}>
      <div className="page-header">
        <div>
          <h1>PF & Gratuity Management</h1>
          <p>Manage Provident Fund contributions and Gratuity calculations</p>
        </div>
        <ExportButtons 
          data={activeTab === 'pf' ? exportPfData : exportGratuityData} 
          columns={activeTab === 'pf' ? [
            { header: 'Employee Name', dataKey: 'Employee Name' },
            { header: 'Employee ID', dataKey: 'Employee ID' },
            { header: 'Department', dataKey: 'Department' },
            { header: 'Month', dataKey: 'Month' },
            { header: 'Year', dataKey: 'Year' },
            { header: 'Employee Contribution', dataKey: 'Employee Contribution' },
            { header: 'Employer Contribution', dataKey: 'Employer Contribution' },
            { header: 'Total Contribution', dataKey: 'Total Contribution' },
            { header: 'Interest Earned', dataKey: 'Interest Earned' },
            { header: 'Cumulative Balance', dataKey: 'Cumulative Balance' },
            { header: 'Contribution Date', dataKey: 'Contribution Date' }
          ] : [
            { header: 'Employee Name', dataKey: 'Employee Name' },
            { header: 'Employee ID', dataKey: 'Employee ID' },
            { header: 'Department', dataKey: 'Department' },
            { header: 'Join Date', dataKey: 'Join Date' },
            { header: 'Service Years', dataKey: 'Service Years' },
            { header: 'Last Drawn Salary', dataKey: 'Last Drawn Salary' },
            { header: 'Gratuity Eligible', dataKey: 'Gratuity Eligible' },
            { header: 'Status', dataKey: 'Status' },
            { header: 'Calculated Date', dataKey: 'Calculated Date' }
          ]} 
          filename={activeTab === 'pf' ? 'pf-contributions' : 'gratuity-calculations'} 
          title={activeTab === 'pf' ? 'PF Contributions' : 'Gratuity Calculations'}
          elementRef={pageRef} 
        />
      </div>

      {/* Analytics Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon primary">
            <FiDollarSign />
          </div>
          <div className="stat-content">
            <h3>{formatCurrency(analytics.totalPfBalance)}</h3>
            <p>Total PF Balance</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon success">
            <FiUser />
          </div>
          <div className="stat-content">
            <h3>{analytics.activePfMembers}</h3>
            <p>Active PF Members</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon warning">
            <FiCalendar />
          </div>
          <div className="stat-content">
            <h3>{analytics.gratuityEligible}</h3>
            <p>Gratuity Eligible</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon info">
            <FiTrendingUp />
          </div>
          <div className="stat-content">
            <h3>{formatCurrency(analytics.monthlyPfContribution)}</h3>
            <p>Monthly PF Contribution</p>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="tab-navigation">
        <button 
          className={`tab-button ${activeTab === 'pf' ? 'active' : ''}`}
          onClick={() => setActiveTab('pf')}
        >
          <FiDollarSign /> Provident Fund
        </button>
        <button 
          className={`tab-button ${activeTab === 'gratuity' ? 'active' : ''}`}
          onClick={() => setActiveTab('gratuity')}
        >
          <FiFileText /> Gratuity
        </button>
      </div>

      {/* PF Tab Content */}
      {activeTab === 'pf' && (
        <>
          <div className="page-actions">
            <button 
              className="btn btn-primary"
              onClick={addPfContribution}
            >
              <FiPlus /> Add PF Contribution
            </button>
          </div>

          <div className="card">
            <div className="card-header">
              <h3>PF Contributions</h3>
            </div>
            <DataTable data={pfRecords} columns={pfColumns} itemsPerPage={15} />
          </div>
        </>
      )}

      {/* Gratuity Tab Content */}
      {activeTab === 'gratuity' && (
        <div className="card">
          <div className="card-header">
            <h3>Gratuity Eligibility</h3>
            <div className="eligibility-info">
              <FiAlertCircle className="info-icon" />
              <span>Employees are eligible for gratuity after completing 5 years of service</span>
            </div>
          </div>
          <DataTable data={gratuityRecords} columns={gratuityColumns} itemsPerPage={15} />
        </div>
      )}

      {/* Add PF Contribution Modal */}
      <Modal 
        isOpen={showModal && modalType === 'add'} 
        onClose={() => setShowModal(false)}
        title="Add PF Contribution"
        size="medium"
      >
        <div className="pf-contribution-form">
          <div className="form-group">
            <label>Employee <span className="required">*</span></label>
            <select 
              value={form.employeeId}
              onChange={(e) => {
                const employeeId = e.target.value;
                const expected = calculateExpectedPfContribution(employeeId);
                setForm(prev => ({ 
                  ...prev, 
                  employeeId,
                  employeeContribution: expected.employee.toString(),
                  employerContribution: expected.employer.toString()
                }));
              }}
            >
              <option value="">Select employee</option>
              {employees
                .filter(emp => emp.status === 'Active')
                .map(emp => (
                  <option key={emp.id} value={emp.id}>
                    {emp.fullName} ({emp.employeeId})
                  </option>
                ))}
            </select>
          </div>

          <div className="form-group">
            <label>Contribution Month <span className="required">*</span></label>
            <input 
              type="month"
              value={form.contributionMonth}
              onChange={(e) => setForm(prev => ({ ...prev, contributionMonth: e.target.value }))}
            />
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label>Employee Contribution (रू) <span className="required">*</span></label>
              <input 
                type="number"
                value={form.employeeContribution}
                onChange={(e) => setForm(prev => ({ ...prev, employeeContribution: e.target.value }))}
                placeholder="Employee's 10% contribution"
                min="0"
                step="0.01"
              />
            </div>

            <div className="form-group">
              <label>Employer Contribution (रू)</label>
              <input 
                type="number"
                value={form.employerContribution}
                onChange={(e) => setForm(prev => ({ ...prev, employerContribution: e.target.value }))}
                placeholder="Employer's matching contribution"
                min="0"
                step="0.01"
              />
            </div>
          </div>

          <div className="form-group">
            <label>Remarks</label>
            <textarea 
              value={form.remarks}
              onChange={(e) => setForm(prev => ({ ...prev, remarks: e.target.value }))}
              placeholder="Additional notes about this contribution"
              rows="3"
            />
          </div>

          {/* Contribution Summary */}
          {form.employeeContribution && form.employerContribution && (
            <div className="contribution-summary">
              <h4>Contribution Summary</h4>
              <div className="summary-grid">
                <div className="summary-item">
                  <span className="summary-label">Employee Contribution:</span>
                  <span className="summary-value">{formatCurrency(parseFloat(form.employeeContribution) || 0)}</span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">Employer Contribution:</span>
                  <span className="summary-value">{formatCurrency(parseFloat(form.employerContribution) || 0)}</span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">Total Contribution:</span>
                  <span className="summary-value text-success font-weight-bold">
                    {formatCurrency((parseFloat(form.employeeContribution) || 0) + (parseFloat(form.employerContribution) || 0))}
                  </span>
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
            <FiDollarSign /> Add Contribution
          </button>
        </div>
      </Modal>

      {/* View Record Modal */}
      {selectedRecord && modalType === 'view' && (
        <Modal 
          isOpen={showModal} 
          onClose={() => setShowModal(false)}
          title={selectedRecord.type === 'pf' ? 'PF Contribution Details' : 'Gratuity Details'}
          size="medium"
        >
          <div className="record-details">
            <div className="detail-header">
              <h3>
                {employees.find(emp => emp.id === selectedRecord.employeeId)?.fullName || 'Unknown Employee'}
              </h3>
            </div>

            {selectedRecord.type === 'pf' ? (
              <div className="detail-sections">
                <div className="detail-section">
                  <h4><FiDollarSign /> Contribution Details</h4>
                  <div className="detail-grid">
                    <div className="detail-item">
                      <label>Month/Year:</label>
                      <span>{selectedRecord.contributionMonth}</span>
                    </div>
                    <div className="detail-item">
                      <label>Employee Contribution:</label>
                      <span>{formatCurrency(selectedRecord.employeeContribution)}</span>
                    </div>
                    <div className="detail-item">
                      <label>Employer Contribution:</label>
                      <span>{formatCurrency(selectedRecord.employerContribution)}</span>
                    </div>
                    <div className="detail-item">
                      <label>Total Contribution:</label>
                      <span className="text-success font-weight-bold">
                        {formatCurrency(selectedRecord.totalContribution)}
                      </span>
                    </div>
                    <div className="detail-item">
                      <label>Interest Earned:</label>
                      <span>{formatCurrency(selectedRecord.interestEarned || 0)}</span>
                    </div>
                    <div className="detail-item">
                      <label>Cumulative Balance:</label>
                      <span className="text-primary font-weight-bold">
                        {formatCurrency(selectedRecord.cumulativeBalance)}
                      </span>
                    </div>
                  </div>
                </div>

                {selectedRecord.remarks && (
                  <div className="detail-section">
                    <h4>Remarks</h4>
                    <p>{selectedRecord.remarks}</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="detail-sections">
                <div className="detail-section">
                  <h4><FiFileText /> Gratuity Details</h4>
                  <div className="detail-grid">
                    <div className="detail-item">
                      <label>Join Date:</label>
                      <span>{formatDate(selectedRecord.joinDate)}</span>
                    </div>
                    <div className="detail-item">
                      <label>Service Years:</label>
                      <span>{selectedRecord.serviceYears.toFixed(1)} years</span>
                    </div>
                    <div className="detail-item">
                      <label>Last Drawn Salary:</label>
                      <span>{formatCurrency(selectedRecord.lastDrawnSalary)}</span>
                    </div>
                    <div className="detail-item">
                      <label>Eligible Amount:</label>
                      <span className="text-success font-weight-bold">
                        {formatCurrency(selectedRecord.gratuityEligible)}
                      </span>
                    </div>
                    <div className="detail-item">
                      <label>Status:</label>
                      <span className={`badge badge-${selectedRecord.serviceYears >= 5 ? 'success' : 'warning'}`}>
                        {selectedRecord.serviceYears >= 5 ? 'Eligible' : 'Not Eligible'}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="detail-section">
                  <h4>Gratuity Calculation</h4>
                  <div className="calculation-info">
                    <p><strong>Formula:</strong> (Last Drawn Salary × Service Years × 15) ÷ 26</p>
                    <p><strong>Note:</strong> Minimum 5 years of service required for eligibility</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </Modal>
      )}
    </div>
  );
};

export default PFGratuityManagement;
