import React, { useState, useRef, useMemo } from 'react';
import { FiDollarSign, FiCalendar, FiUser, FiFileText, FiPlus, FiEye, FiDownload, FiCreditCard, FiTrendingUp } from 'react-icons/fi';
import DataTable from '../../components/common/DataTable';
import ExportButtons from '../../components/common/ExportButtons';
import Modal from '../../components/common/Modal';
import { 
  getSalaryRecords, 
  getEmployees,
  processSalary,
  generatePayslip,
  getSalaryAnalytics,
  salaryComponents,
  calculateTotalSalary
} from '../../data/hrData';
import { formatCurrency, formatDate } from '../../utils/formatters';
import toast from 'react-hot-toast';

const SalaryProcessing = () => {
  const pageRef = useRef();
  const [salaryRecords, setSalaryRecords] = useState(getSalaryRecords());
  const [employees] = useState(getEmployees());
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('process'); // 'process', 'view', 'payslip'
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [monthFilter, setMonthFilter] = useState({
    month: new Date().getMonth() + 1,
    year: new Date().getFullYear()
  });
  const [bulkProcessing, setBulkProcessing] = useState(false);
  const [form, setForm] = useState({
    employeeId: '',
    month: new Date().getMonth() + 1,
    year: new Date().getFullYear(),
    components: {}
  });

  const analytics = getSalaryAnalytics();
  
  // Filter records by month/year
  const filteredRecords = salaryRecords.filter(record => {
    const recordMonth = new Date(record.paymentDate).getMonth() + 1;
    const recordYear = new Date(record.paymentDate).getFullYear();
    return recordMonth === monthFilter.month && recordYear === monthFilter.year;
  });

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
    { 
      key: 'month', 
      label: 'Month/Year',
      render: (value, row) => `${String(value).padStart(2, '0')}/${row.year}`
    },
    { 
      key: 'basicSalary', 
      label: 'Basic Salary', 
      render: (value) => formatCurrency(value)
    },
    { 
      key: 'allowances', 
      label: 'Allowances', 
      render: (value) => formatCurrency(value)
    },
    { 
      key: 'deductions', 
      label: 'Deductions', 
      render: (value) => formatCurrency(value)
    },
    { 
      key: 'netSalary', 
      label: 'Net Salary', 
      render: (value) => (
        <span className="text-success font-weight-bold">{formatCurrency(value)}</span>
      )
    },
    { 
      key: 'status', 
      label: 'Status', 
      render: (value) => (
        <span className={`badge badge-${
          value === 'Paid' ? 'success' : 
          value === 'Processed' ? 'warning' : 
          value === 'Pending' ? 'info' : 'secondary'
        }`}>
          {value}
        </span>
      )
    },
    { key: 'paymentDate', label: 'Payment Date', render: (value) => value ? formatDate(value) : '-' },
    {
      key: 'actions',
      label: 'Actions',
      render: (_v, row) => (
        <div className="action-buttons">
          <button
            className="btn btn-sm btn-primary"
            onClick={() => viewSalaryDetails(row)}
            title="View Details"
          >
            <FiEye />
          </button>
          <button
            className="btn btn-sm btn-success"
            onClick={() => generateEmployeePayslip(row)}
            title="Generate Payslip"
          >
            <FiDownload />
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
      'Month': String(record.month).padStart(2, '0'),
      'Year': record.year,
      'Basic Salary': formatCurrency(record.basicSalary),
      'DA': formatCurrency(record.components.da || 0),
      'HRA': formatCurrency(record.components.hra || 0),
      'Transport': formatCurrency(record.components.transport || 0),
      'Medical': formatCurrency(record.components.medical || 0),
      'Overtime': formatCurrency(record.components.overtime || 0),
      'Total Allowances': formatCurrency(record.allowances),
      'PF Deduction': formatCurrency(record.deductions.pf || 0),
      'TDS': formatCurrency(record.deductions.tds || 0),
      'Insurance': formatCurrency(record.deductions.insurance || 0),
      'Loan EMI': formatCurrency(record.deductions.loanEmi || 0),
      'Total Deductions': formatCurrency(record.deductions),
      'Gross Salary': formatCurrency(record.grossSalary),
      'Net Salary': formatCurrency(record.netSalary),
      'Status': record.status,
      'Payment Date': record.paymentDate ? formatDate(record.paymentDate) : '-'
    };
  });

  const exportColumns = [
    { header: 'Employee Name', dataKey: 'Employee Name' },
    { header: 'Employee ID', dataKey: 'Employee ID' },
    { header: 'Department', dataKey: 'Department' },
    { header: 'Position', dataKey: 'Position' },
    { header: 'Month', dataKey: 'Month' },
    { header: 'Year', dataKey: 'Year' },
    { header: 'Basic Salary', dataKey: 'Basic Salary' },
    { header: 'DA', dataKey: 'DA' },
    { header: 'HRA', dataKey: 'HRA' },
    { header: 'Transport', dataKey: 'Transport' },
    { header: 'Medical', dataKey: 'Medical' },
    { header: 'Overtime', dataKey: 'Overtime' },
    { header: 'Total Allowances', dataKey: 'Total Allowances' },
    { header: 'PF Deduction', dataKey: 'PF Deduction' },
    { header: 'TDS', dataKey: 'TDS' },
    { header: 'Insurance', dataKey: 'Insurance' },
    { header: 'Loan EMI', dataKey: 'Loan EMI' },
    { header: 'Total Deductions', dataKey: 'Total Deductions' },
    { header: 'Gross Salary', dataKey: 'Gross Salary' },
    { header: 'Net Salary', dataKey: 'Net Salary' },
    { header: 'Status', dataKey: 'Status' },
    { header: 'Payment Date', dataKey: 'Payment Date' }
  ];

  const processSalaryForEmployee = () => {
    setModalType('process');
    setForm({
      employeeId: '',
      month: monthFilter.month,
      year: monthFilter.year,
      components: {}
    });
    setShowModal(true);
  };

  const viewSalaryDetails = (record) => {
    setSelectedRecord(record);
    setModalType('view');
    setShowModal(true);
  };

  const generateEmployeePayslip = (record) => {
    const employee = employees.find(emp => emp.id === record.employeeId);
    if (!employee) {
      toast.error('Employee not found');
      return;
    }

    const payslip = generatePayslip(record, employee);
    toast.success(`Payslip generated for ${employee.fullName}`);
    
    // In a real application, you would download or open the payslip
    console.log('Generated Payslip:', payslip);
  };

  const handleSalaryProcessing = () => {
    if (!form.employeeId) {
      toast.error('Please select an employee');
      return;
    }

    const employee = employees.find(emp => emp.id === form.employeeId);
    if (!employee) {
      toast.error('Employee not found');
      return;
    }

    // Check if salary already processed for this month
    const existingRecord = salaryRecords.find(record => 
      record.employeeId === form.employeeId && 
      record.month === form.month && 
      record.year === form.year
    );

    if (existingRecord) {
      toast.error('Salary already processed for this employee in selected month');
      return;
    }

    const processedSalary = processSalary(employee, form.month, form.year, form.components);
    setSalaryRecords(getSalaryRecords());
    toast.success(`Salary processed for ${employee.fullName}`);
    setShowModal(false);
  };

  const bulkProcessSalaries = async () => {
    setBulkProcessing(true);
    const activeEmployees = employees.filter(emp => emp.status === 'Active');
    let processed = 0;
    
    for (const employee of activeEmployees) {
      // Check if not already processed
      const existingRecord = salaryRecords.find(record => 
        record.employeeId === employee.id && 
        record.month === monthFilter.month && 
        record.year === monthFilter.year
      );

      if (!existingRecord) {
        processSalary(employee, monthFilter.month, monthFilter.year);
        processed++;
      }
    }

    setSalaryRecords(getSalaryRecords());
    toast.success(`Processed salaries for ${processed} employees`);
    setBulkProcessing(false);
  };

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  return (
    <div className="page" ref={pageRef}>
      <div className="page-header">
        <div>
          <h1>Salary Processing</h1>
          <p>Process salaries, manage payroll, and generate payslips</p>
        </div>
        <ExportButtons 
          data={exportData} 
          columns={exportColumns} 
          filename={`salary-records-${monthFilter.month}-${monthFilter.year}`} 
          title="Salary Records"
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
          <div className="stat-icon success">
            <FiDollarSign />
          </div>
          <div className="stat-content">
            <h3>{formatCurrency(analytics.totalPayroll)}</h3>
            <p>Monthly Payroll</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon warning">
            <FiCreditCard />
          </div>
          <div className="stat-content">
            <h3>{formatCurrency(analytics.averageSalary)}</h3>
            <p>Average Salary</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon info">
            <FiTrendingUp />
          </div>
          <div className="stat-content">
            <h3>{analytics.processedCount}</h3>
            <p>Processed This Month</p>
          </div>
        </div>
      </div>

      {/* Month Filter and Actions */}
      <div className="page-filters">
        <div className="filter-group">
          <label>Month:</label>
          <select
            value={monthFilter.month}
            onChange={(e) => setMonthFilter(prev => ({ ...prev, month: parseInt(e.target.value) }))}
          >
            {monthNames.map((month, index) => (
              <option key={index} value={index + 1}>{month}</option>
            ))}
          </select>
        </div>
        <div className="filter-group">
          <label>Year:</label>
          <select
            value={monthFilter.year}
            onChange={(e) => setMonthFilter(prev => ({ ...prev, year: parseInt(e.target.value) }))}
          >
            {[2023, 2024, 2025].map(year => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>
        </div>
        <div className="action-buttons">
          <button 
            className="btn btn-primary"
            onClick={processSalaryForEmployee}
          >
            <FiPlus /> Process Individual Salary
          </button>
          <button 
            className="btn btn-success"
            onClick={bulkProcessSalaries}
            disabled={bulkProcessing}
          >
            <FiCreditCard /> {bulkProcessing ? 'Processing...' : 'Bulk Process All'}
          </button>
        </div>
      </div>

      {/* Monthly Summary */}
      <div className="card">
        <div className="card-header">
          <h3>Monthly Payroll Summary - {monthNames[monthFilter.month - 1]} {monthFilter.year}</h3>
        </div>
        <div className="summary-grid">
          <div className="summary-item">
            <span className="summary-label">Total Records:</span>
            <span className="summary-value">{filteredRecords.length}</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Processed:</span>
            <span className="summary-value text-success">
              {filteredRecords.filter(r => r.status === 'Processed' || r.status === 'Paid').length}
            </span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Pending:</span>
            <span className="summary-value text-warning">
              {filteredRecords.filter(r => r.status === 'Pending').length}
            </span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Total Gross:</span>
            <span className="summary-value">
              {formatCurrency(filteredRecords.reduce((sum, r) => sum + r.grossSalary, 0))}
            </span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Total Deductions:</span>
            <span className="summary-value text-danger">
              {formatCurrency(filteredRecords.reduce((sum, r) => sum + r.deductions, 0))}
            </span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Total Net Pay:</span>
            <span className="summary-value text-success font-weight-bold">
              {formatCurrency(filteredRecords.reduce((sum, r) => sum + r.netSalary, 0))}
            </span>
          </div>
        </div>
      </div>

      {/* Salary Records Table */}
      <div className="card">
        <div className="card-header">
          <h3>Salary Records</h3>
        </div>
        <DataTable data={filteredRecords} columns={columns} itemsPerPage={15} />
      </div>

      {/* Process Salary Modal */}
      <Modal 
        isOpen={showModal && modalType === 'process'} 
        onClose={() => setShowModal(false)}
        title="Process Salary"
        size="large"
      >
        <div className="salary-processing-form">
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
                  components: employee ? {
                    basic: employee.salary.basic,
                    da: employee.salary.da,
                    hra: employee.salary.hra,
                    transport: employee.salary.transport,
                    medical: employee.salary.medical,
                    overtime: 0
                  } : {}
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

          <div className="form-grid">
            <div className="form-group">
              <label>Month</label>
              <select 
                value={form.month}
                onChange={(e) => setForm(prev => ({ ...prev, month: parseInt(e.target.value) }))}
              >
                {monthNames.map((month, index) => (
                  <option key={index} value={index + 1}>{month}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Year</label>
              <select 
                value={form.year}
                onChange={(e) => setForm(prev => ({ ...prev, year: parseInt(e.target.value) }))}
              >
                {[2023, 2024, 2025].map(year => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
            </div>
          </div>

          {form.employeeId && (
            <div className="salary-components">
              <h4>Salary Components</h4>
              
              <div className="component-section">
                <h5>Earnings</h5>
                <div className="form-grid">
                  {salaryComponents
                    .filter(comp => comp.type === 'earning')
                    .map(comp => (
                      <div key={comp.id} className="form-group">
                        <label>{comp.name} (रू)</label>
                        <input 
                          type="number"
                          value={form.components[comp.id] || 0}
                          onChange={(e) => setForm(prev => ({ 
                            ...prev, 
                            components: { 
                              ...prev.components, 
                              [comp.id]: parseFloat(e.target.value) || 0 
                            }
                          }))}
                          min="0"
                        />
                      </div>
                    ))}
                </div>
              </div>

              {/* Salary Summary */}
              <div className="salary-summary">
                <h5>Salary Summary</h5>
                <div className="summary-grid">
                  <div className="summary-item">
                    <span className="summary-label">Gross Salary:</span>
                    <span className="summary-value">
                      {formatCurrency(calculateTotalSalary(form.components).gross)}
                    </span>
                  </div>
                  <div className="summary-item">
                    <span className="summary-label">Total Deductions:</span>
                    <span className="summary-value text-danger">
                      {formatCurrency(calculateTotalSalary(form.components).deductions)}
                    </span>
                  </div>
                  <div className="summary-item">
                    <span className="summary-label">Net Salary:</span>
                    <span className="summary-value text-success font-weight-bold">
                      {formatCurrency(calculateTotalSalary(form.components).net)}
                    </span>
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
          <button className="btn btn-primary" onClick={handleSalaryProcessing}>
            <FiDollarSign /> Process Salary
          </button>
        </div>
      </Modal>

      {/* View Salary Details Modal */}
      {selectedRecord && modalType === 'view' && (
        <Modal 
          isOpen={showModal} 
          onClose={() => setShowModal(false)}
          title="Salary Details"
          size="large"
        >
          <div className="salary-details">
            <div className="detail-header">
              <h3>
                {employees.find(emp => emp.id === selectedRecord.employeeId)?.fullName || 'Unknown Employee'}
              </h3>
              <p>{monthNames[selectedRecord.month - 1]} {selectedRecord.year}</p>
            </div>

            <div className="detail-sections">
              <div className="detail-section">
                <h4><FiDollarSign /> Earnings</h4>
                <div className="detail-grid">
                  <div className="detail-item">
                    <label>Basic Salary:</label>
                    <span>{formatCurrency(selectedRecord.basicSalary)}</span>
                  </div>
                  <div className="detail-item">
                    <label>Dearness Allowance:</label>
                    <span>{formatCurrency(selectedRecord.components.da || 0)}</span>
                  </div>
                  <div className="detail-item">
                    <label>House Rent Allowance:</label>
                    <span>{formatCurrency(selectedRecord.components.hra || 0)}</span>
                  </div>
                  <div className="detail-item">
                    <label>Transport Allowance:</label>
                    <span>{formatCurrency(selectedRecord.components.transport || 0)}</span>
                  </div>
                  <div className="detail-item">
                    <label>Medical Allowance:</label>
                    <span>{formatCurrency(selectedRecord.components.medical || 0)}</span>
                  </div>
                  <div className="detail-item">
                    <label>Overtime Pay:</label>
                    <span>{formatCurrency(selectedRecord.components.overtime || 0)}</span>
                  </div>
                  <div className="detail-item total">
                    <label>Gross Salary:</label>
                    <span className="text-success font-weight-bold">
                      {formatCurrency(selectedRecord.grossSalary)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="detail-section">
                <h4>Deductions</h4>
                <div className="detail-grid">
                  <div className="detail-item">
                    <label>Provident Fund:</label>
                    <span>{formatCurrency(selectedRecord.deductions.pf || 0)}</span>
                  </div>
                  <div className="detail-item">
                    <label>Tax Deducted at Source:</label>
                    <span>{formatCurrency(selectedRecord.deductions.tds || 0)}</span>
                  </div>
                  <div className="detail-item">
                    <label>Insurance Premium:</label>
                    <span>{formatCurrency(selectedRecord.deductions.insurance || 0)}</span>
                  </div>
                  <div className="detail-item">
                    <label>Loan EMI:</label>
                    <span>{formatCurrency(selectedRecord.deductions.loanEmi || 0)}</span>
                  </div>
                  <div className="detail-item total">
                    <label>Total Deductions:</label>
                    <span className="text-danger font-weight-bold">
                      {formatCurrency(selectedRecord.deductions)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="detail-section net-pay">
                <h4>Net Pay</h4>
                <div className="net-amount">
                  <span className="amount">{formatCurrency(selectedRecord.netSalary)}</span>
                  <span className="status">
                    <span className={`badge badge-${
                      selectedRecord.status === 'Paid' ? 'success' : 
                      selectedRecord.status === 'Processed' ? 'warning' : 'info'
                    }`}>
                      {selectedRecord.status}
                    </span>
                  </span>
                </div>
                {selectedRecord.paymentDate && (
                  <p>Paid on: {formatDate(selectedRecord.paymentDate)}</p>
                )}
              </div>
            </div>
          </div>
          
          <div className="modal-actions">
            <button 
              className="btn btn-success"
              onClick={() => generateEmployeePayslip(selectedRecord)}
            >
              <FiDownload /> Generate Payslip
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default SalaryProcessing;
