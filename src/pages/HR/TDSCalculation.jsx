import React, { useState, useRef, useMemo } from 'react';
import { FiCpu, FiFileText, FiDollarSign, FiUser, FiCalendar, FiTrendingUp, FiEye, FiPlus } from 'react-icons/fi';
import DataTable from '../../components/common/DataTable';
import ExportButtons from '../../components/common/ExportButtons';
import Modal from '../../components/common/Modal';
import { 
  getTdsRecords, 
  getEmployees,
  calculateTds,
  addTdsRecord,
  getTdsAnalytics,
  nepaliTaxSlabs,
  getTdsDeductions
} from '../../data/hrData';
import { formatCurrency, formatDate } from '../../utils/formatters';
import toast from 'react-hot-toast';

const TDSCalculation = () => {
  const pageRef = useRef();
  const [tdsRecords, setTdsRecords] = useState(getTdsRecords());
  const [employees] = useState(getEmployees());
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('calculate'); // 'calculate', 'view'
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [fiscalYear, setFiscalYear] = useState('2081/082');
  const [form, setForm] = useState({
    employeeId: '',
    fiscalYear: '2081/082',
    annualSalary: '',
    exemptions: {
      personalExemption: 450000, // Standard personal exemption
      insurancePremium: 0,
      pfContribution: 0,
      socialSecurity: 0,
      medicineExpense: 0,
      donations: 0
    },
    bonusIncome: 0,
    otherIncome: 0
  });

  const analytics = getTdsAnalytics();

  // Filter records by fiscal year
  const filteredRecords = tdsRecords.filter(record => record.fiscalYear === fiscalYear);

  const columns = useMemo(() => ([
    { 
      key: 'employeeName', 
      label: 'Employee', 
      sortable: true,
      render: (value, row) => {
        const employee = employees.find(emp => emp.id === row.employeeId);
        return employee ? `${employee.fullName} (${employee.employeeId})` : value;
      }
    },
    { key: 'fiscalYear', label: 'Fiscal Year' },
    { 
      key: 'annualSalary', 
      label: 'Annual Salary', 
      render: (value) => formatCurrency(value)
    },
    { 
      key: 'totalExemptions', 
      label: 'Total Exemptions', 
      render: (value) => formatCurrency(value)
    },
    { 
      key: 'taxableIncome', 
      label: 'Taxable Income', 
      render: (value) => formatCurrency(value)
    },
    { 
      key: 'annualTax', 
      label: 'Annual Tax', 
      render: (value) => (
        <span className="text-danger font-weight-bold">{formatCurrency(value)}</span>
      )
    },
    { 
      key: 'monthlyTds', 
      label: 'Monthly TDS', 
      render: (value) => formatCurrency(value)
    },
    { 
      key: 'effectiveRate', 
      label: 'Effective Rate', 
      render: (value) => `${value.toFixed(2)}%`
    },
    { key: 'calculationDate', label: 'Calculated Date', render: (value) => formatDate(value) },
    {
      key: 'actions',
      label: 'Actions',
      render: (_v, row) => (
        <div className="action-buttons">
          <button
            className="btn btn-sm btn-primary"
            onClick={() => viewTdsDetails(row)}
            title="View Details"
          >
            <FiEye />
          </button>
        </div>
      )
    }
  ]), [employees]);

  const exportData = filteredRecords.map(record => {
    const employee = employees.find(emp => emp.id === record.employeeId);
    
    return {
      'Employee Name': employee?.fullName || 'Unknown',
      'Employee ID': employee?.employeeId || 'Unknown',
      'Department': employee?.department || '-',
      'Position': employee?.position || '-',
      'Fiscal Year': record.fiscalYear,
      'Annual Salary': formatCurrency(record.annualSalary),
      'Bonus Income': formatCurrency(record.bonusIncome || 0),
      'Other Income': formatCurrency(record.otherIncome || 0),
      'Gross Annual Income': formatCurrency(record.grossAnnualIncome),
      'Personal Exemption': formatCurrency(record.exemptions.personalExemption || 0),
      'Insurance Premium': formatCurrency(record.exemptions.insurancePremium || 0),
      'PF Contribution': formatCurrency(record.exemptions.pfContribution || 0),
      'Total Exemptions': formatCurrency(record.totalExemptions),
      'Taxable Income': formatCurrency(record.taxableIncome),
      'Annual Tax': formatCurrency(record.annualTax),
      'Monthly TDS': formatCurrency(record.monthlyTds),
      'Effective Tax Rate': `${record.effectiveRate.toFixed(2)}%`,
      'Calculation Date': formatDate(record.calculationDate)
    };
  });

  const exportColumns = [
    { header: 'Employee Name', dataKey: 'Employee Name' },
    { header: 'Employee ID', dataKey: 'Employee ID' },
    { header: 'Department', dataKey: 'Department' },
    { header: 'Position', dataKey: 'Position' },
    { header: 'Fiscal Year', dataKey: 'Fiscal Year' },
    { header: 'Annual Salary', dataKey: 'Annual Salary' },
    { header: 'Bonus Income', dataKey: 'Bonus Income' },
    { header: 'Other Income', dataKey: 'Other Income' },
    { header: 'Gross Annual Income', dataKey: 'Gross Annual Income' },
    { header: 'Personal Exemption', dataKey: 'Personal Exemption' },
    { header: 'Insurance Premium', dataKey: 'Insurance Premium' },
    { header: 'PF Contribution', dataKey: 'PF Contribution' },
    { header: 'Total Exemptions', dataKey: 'Total Exemptions' },
    { header: 'Taxable Income', dataKey: 'Taxable Income' },
    { header: 'Annual Tax', dataKey: 'Annual Tax' },
    { header: 'Monthly TDS', dataKey: 'Monthly TDS' },
    { header: 'Effective Tax Rate', dataKey: 'Effective Tax Rate' },
    { header: 'Calculation Date', dataKey: 'Calculation Date' }
  ];

  const calculateTdsForEmployee = () => {
    setModalType('calculate');
    setForm({
      employeeId: '',
      fiscalYear: fiscalYear,
      annualSalary: '',
      exemptions: {
        personalExemption: 450000,
        insurancePremium: 0,
        pfContribution: 0,
        socialSecurity: 0,
        medicineExpense: 0,
        donations: 0
      },
      bonusIncome: 0,
      otherIncome: 0
    });
    setShowModal(true);
  };

  const viewTdsDetails = (record) => {
    setSelectedRecord(record);
    setModalType('view');
    setShowModal(true);
  };

  const handleTdsCalculation = () => {
    if (!form.employeeId || !form.annualSalary) {
      toast.error('Please fill all required fields');
      return;
    }

    const employee = employees.find(emp => emp.id === form.employeeId);
    if (!employee) {
      toast.error('Employee not found');
      return;
    }

    // Check if TDS already calculated for this employee in this fiscal year
    const existingRecord = tdsRecords.find(record => 
      record.employeeId === form.employeeId && 
      record.fiscalYear === form.fiscalYear
    );

    if (existingRecord) {
      toast.error('TDS already calculated for this employee in selected fiscal year');
      return;
    }

    const tdsData = {
      employeeId: form.employeeId,
      fiscalYear: form.fiscalYear,
      annualSalary: parseFloat(form.annualSalary),
      bonusIncome: parseFloat(form.bonusIncome) || 0,
      otherIncome: parseFloat(form.otherIncome) || 0,
      exemptions: {
        personalExemption: parseFloat(form.exemptions.personalExemption) || 0,
        insurancePremium: parseFloat(form.exemptions.insurancePremium) || 0,
        pfContribution: parseFloat(form.exemptions.pfContribution) || 0,
        socialSecurity: parseFloat(form.exemptions.socialSecurity) || 0,
        medicineExpense: parseFloat(form.exemptions.medicineExpense) || 0,
        donations: parseFloat(form.exemptions.donations) || 0
      }
    };

    const calculatedTds = calculateTds(tdsData);
    addTdsRecord(calculatedTds);
    setTdsRecords(getTdsRecords());
    toast.success(`TDS calculated for ${employee.fullName}`);
    setShowModal(false);
  };

  const calculatePreviewTds = () => {
    if (!form.annualSalary) return null;

    const tdsData = {
      annualSalary: parseFloat(form.annualSalary),
      bonusIncome: parseFloat(form.bonusIncome) || 0,
      otherIncome: parseFloat(form.otherIncome) || 0,
      exemptions: {
        personalExemption: parseFloat(form.exemptions.personalExemption) || 0,
        insurancePremium: parseFloat(form.exemptions.insurancePremium) || 0,
        pfContribution: parseFloat(form.exemptions.pfContribution) || 0,
        socialSecurity: parseFloat(form.exemptions.socialSecurity) || 0,
        medicineExpense: parseFloat(form.exemptions.medicineExpense) || 0,
        donations: parseFloat(form.exemptions.donations) || 0
      }
    };

    return calculateTds(tdsData);
  };

  const previewTds = calculatePreviewTds();

  return (
    <div className="page" ref={pageRef}>
      <div className="page-header">
        <div>
          <h1>TDS Calculation</h1>
          <p>Calculate Tax Deducted at Source as per Nepal Income Tax Act</p>
        </div>
        <ExportButtons 
          data={exportData} 
          columns={exportColumns} 
          filename={`tds-calculations-${fiscalYear.replace('/', '-')}`} 
          title="TDS Calculations"
          elementRef={pageRef} 
        />
      </div>

      {/* Analytics Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon primary">
            <FiUser />
          </div>
          <div className="stat-content">
            <h3>{analytics.totalEmployees}</h3>
            <p>Total Employees</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon danger">
            <FiCpu />
          </div>
          <div className="stat-content">
            <h3>{formatCurrency(analytics.totalAnnualTax)}</h3>
            <p>Total Annual Tax</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon warning">
            <FiDollarSign />
          </div>
          <div className="stat-content">
            <h3>{formatCurrency(analytics.totalMonthlyTds)}</h3>
            <p>Total Monthly TDS</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon info">
            <FiTrendingUp />
          </div>
          <div className="stat-content">
            <h3>{analytics.averageTaxRate.toFixed(2)}%</h3>
            <p>Average Tax Rate</p>
          </div>
        </div>
      </div>

      {/* Fiscal Year Filter and Actions */}
      <div className="page-filters">
        <div className="filter-group">
          <label>Fiscal Year:</label>
          <select
            value={fiscalYear}
            onChange={(e) => setFiscalYear(e.target.value)}
          >
            <option value="2081/082">2081/082 (2024-25)</option>
            <option value="2080/081">2080/081 (2023-24)</option>
            <option value="2079/080">2079/080 (2022-23)</option>
          </select>
        </div>
        <button 
          className="btn btn-primary"
          onClick={calculateTdsForEmployee}
        >
          <FiPlus /> Calculate TDS
        </button>
      </div>

      {/* Tax Slabs Information */}
      <div className="card">
        <div className="card-header">
          <h3>Nepal Income Tax Slabs (Fiscal Year {fiscalYear})</h3>
        </div>
        <div className="tax-slabs">
          <div className="tax-slabs-grid">
            {nepaliTaxSlabs.map((slab, index) => (
              <div key={index} className="tax-slab-item">
                <div className="slab-range">
                  {slab.from === 0 ? 'Up to' : `${formatCurrency(slab.from)} to`} {formatCurrency(slab.to)}
                </div>
                <div className="slab-rate">{slab.rate}%</div>
              </div>
            ))}
          </div>
          <div className="tax-info">
            <p><strong>Personal Exemption:</strong> रू 4,50,000 (Standard)</p>
            <p><strong>Additional Exemptions:</strong> Insurance premium, PF contribution, social security, medical expenses, donations</p>
          </div>
        </div>
      </div>

      {/* TDS Records Table */}
      <div className="card">
        <div className="card-header">
          <h3>TDS Records - Fiscal Year {fiscalYear}</h3>
        </div>
        <DataTable data={filteredRecords} columns={columns} itemsPerPage={15} />
      </div>

      {/* Calculate TDS Modal */}
      <Modal 
        isOpen={showModal && modalType === 'calculate'} 
        onClose={() => setShowModal(false)}
        title="Calculate TDS"
        size="large"
      >
        <div className="tds-calculation-form">
          <div className="form-group">
            <label>Employee <span className="required">*</span></label>
            <select 
              value={form.employeeId}
              onChange={(e) => {
                const employeeId = e.target.value;
                const employee = employees.find(emp => emp.id === employeeId);
                setForm(prev => ({ 
                  ...prev, 
                  employeeId,
                  annualSalary: employee ? (employee.salary.gross * 12).toString() : ''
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
            <label>Fiscal Year</label>
            <select 
              value={form.fiscalYear}
              onChange={(e) => setForm(prev => ({ ...prev, fiscalYear: e.target.value }))}
            >
              <option value="2081/082">2081/082 (2024-25)</option>
              <option value="2080/081">2080/081 (2023-24)</option>
              <option value="2079/080">2079/080 (2022-23)</option>
            </select>
          </div>

          {/* Income Section */}
          <div className="form-section">
            <h4>Annual Income</h4>
            <div className="form-grid">
              <div className="form-group">
                <label>Annual Salary (रू) <span className="required">*</span></label>
                <input 
                  type="number"
                  value={form.annualSalary}
                  onChange={(e) => setForm(prev => ({ ...prev, annualSalary: e.target.value }))}
                  placeholder="Annual basic salary"
                  min="0"
                />
              </div>
              
              <div className="form-group">
                <label>Bonus Income (रू)</label>
                <input 
                  type="number"
                  value={form.bonusIncome}
                  onChange={(e) => setForm(prev => ({ ...prev, bonusIncome: e.target.value }))}
                  placeholder="Annual bonus"
                  min="0"
                />
              </div>
              
              <div className="form-group">
                <label>Other Income (रू)</label>
                <input 
                  type="number"
                  value={form.otherIncome}
                  onChange={(e) => setForm(prev => ({ ...prev, otherIncome: e.target.value }))}
                  placeholder="Other taxable income"
                  min="0"
                />
              </div>
            </div>
          </div>

          {/* Exemptions Section */}
          <div className="form-section">
            <h4>Tax Exemptions</h4>
            <div className="form-grid">
              <div className="form-group">
                <label>Personal Exemption (रू)</label>
                <input 
                  type="number"
                  value={form.exemptions.personalExemption}
                  onChange={(e) => setForm(prev => ({ 
                    ...prev, 
                    exemptions: { ...prev.exemptions, personalExemption: e.target.value }
                  }))}
                  min="0"
                />
              </div>
              
              <div className="form-group">
                <label>Insurance Premium (रू)</label>
                <input 
                  type="number"
                  value={form.exemptions.insurancePremium}
                  onChange={(e) => setForm(prev => ({ 
                    ...prev, 
                    exemptions: { ...prev.exemptions, insurancePremium: e.target.value }
                  }))}
                  min="0"
                />
              </div>
              
              <div className="form-group">
                <label>PF Contribution (रू)</label>
                <input 
                  type="number"
                  value={form.exemptions.pfContribution}
                  onChange={(e) => setForm(prev => ({ 
                    ...prev, 
                    exemptions: { ...prev.exemptions, pfContribution: e.target.value }
                  }))}
                  min="0"
                />
              </div>
              
              <div className="form-group">
                <label>Social Security (रू)</label>
                <input 
                  type="number"
                  value={form.exemptions.socialSecurity}
                  onChange={(e) => setForm(prev => ({ 
                    ...prev, 
                    exemptions: { ...prev.exemptions, socialSecurity: e.target.value }
                  }))}
                  min="0"
                />
              </div>
              
              <div className="form-group">
                <label>Medicine Expense (रू)</label>
                <input 
                  type="number"
                  value={form.exemptions.medicineExpense}
                  onChange={(e) => setForm(prev => ({ 
                    ...prev, 
                    exemptions: { ...prev.exemptions, medicineExpense: e.target.value }
                  }))}
                  min="0"
                />
              </div>
              
              <div className="form-group">
                <label>Donations (रू)</label>
                <input 
                  type="number"
                  value={form.exemptions.donations}
                  onChange={(e) => setForm(prev => ({ 
                    ...prev, 
                    exemptions: { ...prev.exemptions, donations: e.target.value }
                  }))}
                  min="0"
                />
              </div>
            </div>
          </div>

          {/* TDS Preview */}
          {previewTds && (
            <div className="tds-preview">
              <h4>TDS Calculation Preview</h4>
              <div className="calculation-summary">
                <div className="summary-grid">
                  <div className="summary-item">
                    <span className="summary-label">Gross Annual Income:</span>
                    <span className="summary-value">{formatCurrency(previewTds.grossAnnualIncome)}</span>
                  </div>
                  <div className="summary-item">
                    <span className="summary-label">Total Exemptions:</span>
                    <span className="summary-value text-info">{formatCurrency(previewTds.totalExemptions)}</span>
                  </div>
                  <div className="summary-item">
                    <span className="summary-label">Taxable Income:</span>
                    <span className="summary-value">{formatCurrency(previewTds.taxableIncome)}</span>
                  </div>
                  <div className="summary-item">
                    <span className="summary-label">Annual Tax:</span>
                    <span className="summary-value text-danger font-weight-bold">
                      {formatCurrency(previewTds.annualTax)}
                    </span>
                  </div>
                  <div className="summary-item">
                    <span className="summary-label">Monthly TDS:</span>
                    <span className="summary-value text-warning font-weight-bold">
                      {formatCurrency(previewTds.monthlyTds)}
                    </span>
                  </div>
                  <div className="summary-item">
                    <span className="summary-label">Effective Rate:</span>
                    <span className="summary-value">{previewTds.effectiveRate.toFixed(2)}%</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
        
        <div className="modal-actions">
          <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
            Cancel
          </button>
          <button className="btn btn-primary" onClick={handleTdsCalculation}>
            <FiCpu /> Calculate & Save TDS
          </button>
        </div>
      </Modal>

      {/* View TDS Details Modal */}
      {selectedRecord && modalType === 'view' && (
        <Modal 
          isOpen={showModal} 
          onClose={() => setShowModal(false)}
          title="TDS Calculation Details"
          size="large"
        >
          <div className="tds-details">
            <div className="detail-header">
              <h3>
                {employees.find(emp => emp.id === selectedRecord.employeeId)?.fullName || 'Unknown Employee'}
              </h3>
              <p>Fiscal Year: {selectedRecord.fiscalYear}</p>
            </div>

            <div className="detail-sections">
              <div className="detail-section">
                <h4><FiDollarSign /> Income Details</h4>
                <div className="detail-grid">
                  <div className="detail-item">
                    <label>Annual Salary:</label>
                    <span>{formatCurrency(selectedRecord.annualSalary)}</span>
                  </div>
                  <div className="detail-item">
                    <label>Bonus Income:</label>
                    <span>{formatCurrency(selectedRecord.bonusIncome || 0)}</span>
                  </div>
                  <div className="detail-item">
                    <label>Other Income:</label>
                    <span>{formatCurrency(selectedRecord.otherIncome || 0)}</span>
                  </div>
                  <div className="detail-item total">
                    <label>Gross Annual Income:</label>
                    <span className="text-primary font-weight-bold">
                      {formatCurrency(selectedRecord.grossAnnualIncome)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="detail-section">
                <h4>Tax Exemptions</h4>
                <div className="detail-grid">
                  <div className="detail-item">
                    <label>Personal Exemption:</label>
                    <span>{formatCurrency(selectedRecord.exemptions.personalExemption || 0)}</span>
                  </div>
                  <div className="detail-item">
                    <label>Insurance Premium:</label>
                    <span>{formatCurrency(selectedRecord.exemptions.insurancePremium || 0)}</span>
                  </div>
                  <div className="detail-item">
                    <label>PF Contribution:</label>
                    <span>{formatCurrency(selectedRecord.exemptions.pfContribution || 0)}</span>
                  </div>
                  <div className="detail-item">
                    <label>Social Security:</label>
                    <span>{formatCurrency(selectedRecord.exemptions.socialSecurity || 0)}</span>
                  </div>
                  <div className="detail-item">
                    <label>Medicine Expense:</label>
                    <span>{formatCurrency(selectedRecord.exemptions.medicineExpense || 0)}</span>
                  </div>
                  <div className="detail-item">
                    <label>Donations:</label>
                    <span>{formatCurrency(selectedRecord.exemptions.donations || 0)}</span>
                  </div>
                  <div className="detail-item total">
                    <label>Total Exemptions:</label>
                    <span className="text-info font-weight-bold">
                      {formatCurrency(selectedRecord.totalExemptions)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="detail-section">
                <h4><FiCpu /> Tax Calculation</h4>
                <div className="detail-grid">
                  <div className="detail-item">
                    <label>Taxable Income:</label>
                    <span>{formatCurrency(selectedRecord.taxableIncome)}</span>
                  </div>
                  <div className="detail-item">
                    <label>Annual Tax:</label>
                    <span className="text-danger font-weight-bold">
                      {formatCurrency(selectedRecord.annualTax)}
                    </span>
                  </div>
                  <div className="detail-item">
                    <label>Monthly TDS:</label>
                    <span className="text-warning font-weight-bold">
                      {formatCurrency(selectedRecord.monthlyTds)}
                    </span>
                  </div>
                  <div className="detail-item">
                    <label>Effective Tax Rate:</label>
                    <span>{selectedRecord.effectiveRate.toFixed(2)}%</span>
                  </div>
                </div>
              </div>

              <div className="detail-section">
                <h4>Calculation Information</h4>
                <div className="detail-grid">
                  <div className="detail-item">
                    <label>Calculated Date:</label>
                    <span>{formatDate(selectedRecord.calculationDate)}</span>
                  </div>
                  <div className="detail-item">
                    <label>Tax Slabs Applied:</label>
                    <span>Nepal Income Tax Act 2058</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default TDSCalculation;
