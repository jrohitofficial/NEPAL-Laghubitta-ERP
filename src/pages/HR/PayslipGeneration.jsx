import React, { useState, useRef, useMemo } from 'react';
import { FiFileText, FiDownload, FiCalendar, FiUser, FiDollarSign, FiPrinter, FiMail, FiEye } from 'react-icons/fi';
import DataTable from '../../components/common/DataTable';
import ExportButtons from '../../components/common/ExportButtons';
import Modal from '../../components/common/Modal';
import { 
  getSalaryRecords, 
  getEmployees,
  generatePayslip,
  getPayslipAnalytics
} from '../../data/hrData';
import { formatCurrency, formatDate } from '../../utils/formatters';
import toast from 'react-hot-toast';

const PayslipGeneration = () => {
  const pageRef = useRef();
  const [salaryRecords] = useState(getSalaryRecords());
  const [employees] = useState(getEmployees());
  const [showModal, setShowModal] = useState(false);
  const [selectedPayslip, setSelectedPayslip] = useState(null);
  const [monthFilter, setMonthFilter] = useState({
    month: new Date().getMonth() + 1,
    year: new Date().getFullYear()
  });

  const analytics = getPayslipAnalytics();

  // Filter records by month/year and only processed/paid salaries
  const eligibleRecords = salaryRecords.filter(record => {
    const recordMonth = new Date(record.paymentDate || new Date()).getMonth() + 1;
    const recordYear = new Date(record.paymentDate || new Date()).getFullYear();
    return recordMonth === monthFilter.month && 
           recordYear === monthFilter.year && 
           (record.status === 'Processed' || record.status === 'Paid');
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
      key: 'grossSalary', 
      label: 'Gross Salary', 
      render: (value) => formatCurrency(value)
    },
    { 
      key: 'deductions', 
      label: 'Total Deductions', 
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
        <span className={`badge badge-${value === 'Paid' ? 'success' : 'warning'}`}>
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
            onClick={() => previewPayslip(row)}
            title="Preview Payslip"
          >
            <FiEye />
          </button>
          <button
            className="btn btn-sm btn-success"
            onClick={() => downloadPayslip(row)}
            title="Download Payslip"
          >
            <FiDownload />
          </button>
        </div>
      )
    }
  ]), [employees]);

  const exportData = eligibleRecords.map(record => {
    const employee = employees.find(emp => emp.id === record.employeeId);
    
    return {
      'Employee Name': employee?.fullName || 'Unknown',
      'Employee ID': employee?.employeeId || 'Unknown',
      'Department': employee?.department || '-',
      'Position': employee?.position || '-',
      'Month': String(record.month).padStart(2, '0'),
      'Year': record.year,
      'Basic Salary': formatCurrency(record.basicSalary),
      'Allowances': formatCurrency(record.allowances),
      'Gross Salary': formatCurrency(record.grossSalary),
      'PF Deduction': formatCurrency(record.deductions.pf || 0),
      'TDS': formatCurrency(record.deductions.tds || 0),
      'Other Deductions': formatCurrency(record.deductions.other || 0),
      'Total Deductions': formatCurrency(record.deductions),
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
    { header: 'Allowances', dataKey: 'Allowances' },
    { header: 'Gross Salary', dataKey: 'Gross Salary' },
    { header: 'PF Deduction', dataKey: 'PF Deduction' },
    { header: 'TDS', dataKey: 'TDS' },
    { header: 'Other Deductions', dataKey: 'Other Deductions' },
    { header: 'Total Deductions', dataKey: 'Total Deductions' },
    { header: 'Net Salary', dataKey: 'Net Salary' },
    { header: 'Status', dataKey: 'Status' },
    { header: 'Payment Date', dataKey: 'Payment Date' }
  ];

  const previewPayslip = (record) => {
    const employee = employees.find(emp => emp.id === record.employeeId);
    if (!employee) {
      toast.error('Employee not found');
      return;
    }

    const payslip = generatePayslip(record, employee);
    setSelectedPayslip(payslip);
    setShowModal(true);
  };

  const downloadPayslip = (record) => {
    const employee = employees.find(emp => emp.id === record.employeeId);
    if (!employee) {
      toast.error('Employee not found');
      return;
    }

    const payslip = generatePayslip(record, employee);
    
    // In a real application, you would generate and download a PDF
    // For now, we'll show a success message
    toast.success(`Payslip downloaded for ${employee.fullName}`);
    
    // Simulate PDF generation
    console.log('Generated Payslip for Download:', payslip);
  };

  const bulkDownloadPayslips = () => {
    if (eligibleRecords.length === 0) {
      toast.error('No payslips available for download');
      return;
    }

    // Simulate bulk download
    toast.success(`Downloading ${eligibleRecords.length} payslips...`);
    
    eligibleRecords.forEach(record => {
      const employee = employees.find(emp => emp.id === record.employeeId);
      if (employee) {
        const payslip = generatePayslip(record, employee);
        console.log(`Bulk Generated Payslip for ${employee.fullName}:`, payslip);
      }
    });
  };

  const emailPayslips = () => {
    if (eligibleRecords.length === 0) {
      toast.error('No payslips available to email');
      return;
    }

    toast.success(`Emailing payslips to ${eligibleRecords.length} employees...`);
  };

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  return (
    <div className="page" ref={pageRef}>
      <div className="page-header">
        <div>
          <h1>Payslip Generation</h1>
          <p>Generate, preview, and distribute employee payslips</p>
        </div>
        <ExportButtons 
          data={exportData} 
          columns={exportColumns} 
          filename={`payslips-${monthFilter.month}-${monthFilter.year}`} 
          title="Payslip Data"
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
            <h3>{eligibleRecords.length}</h3>
            <p>Payslips Available</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon success">
            <FiDollarSign />
          </div>
          <div className="stat-content">
            <h3>{formatCurrency(eligibleRecords.reduce((sum, r) => sum + r.netSalary, 0))}</h3>
            <p>Total Net Payroll</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon warning">
            <FiCalendar />
          </div>
          <div className="stat-content">
            <h3>{analytics.totalGenerated}</h3>
            <p>Total Generated</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon info">
            <FiUser />
          </div>
          <div className="stat-content">
            <h3>{formatCurrency(Math.round(eligibleRecords.reduce((sum, r) => sum + r.netSalary, 0) / eligibleRecords.length || 0))}</h3>
            <p>Average Net Pay</p>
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
            className="btn btn-success"
            onClick={bulkDownloadPayslips}
            disabled={eligibleRecords.length === 0}
          >
            <FiDownload /> Bulk Download
          </button>
          <button 
            className="btn btn-info"
            onClick={emailPayslips}
            disabled={eligibleRecords.length === 0}
          >
            <FiMail /> Email All
          </button>
        </div>
      </div>

      {/* Monthly Summary */}
      <div className="card">
        <div className="card-header">
          <h3>Payslip Summary - {monthNames[monthFilter.month - 1]} {monthFilter.year}</h3>
        </div>
        <div className="summary-grid">
          <div className="summary-item">
            <span className="summary-label">Available Payslips:</span>
            <span className="summary-value">{eligibleRecords.length}</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Total Gross Salary:</span>
            <span className="summary-value">
              {formatCurrency(eligibleRecords.reduce((sum, r) => sum + r.grossSalary, 0))}
            </span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Total Deductions:</span>
            <span className="summary-value text-danger">
              {formatCurrency(eligibleRecords.reduce((sum, r) => sum + r.deductions, 0))}
            </span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Total Net Salary:</span>
            <span className="summary-value text-success font-weight-bold">
              {formatCurrency(eligibleRecords.reduce((sum, r) => sum + r.netSalary, 0))}
            </span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Processed:</span>
            <span className="summary-value text-success">
              {eligibleRecords.filter(r => r.status === 'Processed').length}
            </span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Paid:</span>
            <span className="summary-value text-primary">
              {eligibleRecords.filter(r => r.status === 'Paid').length}
            </span>
          </div>
        </div>
      </div>

      {/* Payslips Table */}
      <div className="card">
        <div className="card-header">
          <h3>Available Payslips</h3>
          {eligibleRecords.length === 0 && (
            <p className="text-muted">No processed salary records found for {monthNames[monthFilter.month - 1]} {monthFilter.year}</p>
          )}
        </div>
        <DataTable data={eligibleRecords} columns={columns} itemsPerPage={15} />
      </div>

      {/* Payslip Preview Modal */}
      {selectedPayslip && (
        <Modal 
          isOpen={showModal} 
          onClose={() => setShowModal(false)}
          title="Payslip Preview"
          size="large"
        >
          <div className="payslip-preview">
            {/* Company Header */}
            <div className="payslip-header">
              <div className="company-info">
                <h2>Calquix Powered By BisKIRAN</h2>
                <p>Client: NMB Microfinance</p>
                <p>Email: info@nmb.com.np | Phone: +977-01-4567890</p>
              </div>
              <div className="payslip-title">
                <h3>SALARY SLIP</h3>
                <p>Pay Period: {monthNames[selectedPayslip.month - 1]} {selectedPayslip.year}</p>
              </div>
            </div>

            {/* Employee Information */}
            <div className="payslip-employee-info">
              <div className="employee-section">
                <h4>Employee Details</h4>
                <div className="info-grid">
                  <div className="info-item">
                    <label>Employee Name:</label>
                    <span>{selectedPayslip.employeeName}</span>
                  </div>
                  <div className="info-item">
                    <label>Employee ID:</label>
                    <span>{selectedPayslip.employeeId}</span>
                  </div>
                  <div className="info-item">
                    <label>Department:</label>
                    <span>{selectedPayslip.department}</span>
                  </div>
                  <div className="info-item">
                    <label>Position:</label>
                    <span>{selectedPayslip.position}</span>
                  </div>
                  <div className="info-item">
                    <label>Bank Account:</label>
                    <span>{selectedPayslip.bankAccount}</span>
                  </div>
                  <div className="info-item">
                    <label>Payment Date:</label>
                    <span>{selectedPayslip.paymentDate ? formatDate(selectedPayslip.paymentDate) : '-'}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Salary Details */}
            <div className="payslip-salary-details">
              <div className="salary-breakdown">
                <div className="earnings-section">
                  <h4>Earnings</h4>
                  <div className="breakdown-table">
                    <div className="breakdown-row">
                      <span>Basic Salary</span>
                      <span>{formatCurrency(selectedPayslip.earnings.basic)}</span>
                    </div>
                    <div className="breakdown-row">
                      <span>Dearness Allowance</span>
                      <span>{formatCurrency(selectedPayslip.earnings.da)}</span>
                    </div>
                    <div className="breakdown-row">
                      <span>House Rent Allowance</span>
                      <span>{formatCurrency(selectedPayslip.earnings.hra)}</span>
                    </div>
                    <div className="breakdown-row">
                      <span>Transport Allowance</span>
                      <span>{formatCurrency(selectedPayslip.earnings.transport)}</span>
                    </div>
                    <div className="breakdown-row">
                      <span>Medical Allowance</span>
                      <span>{formatCurrency(selectedPayslip.earnings.medical)}</span>
                    </div>
                    <div className="breakdown-row">
                      <span>Overtime Pay</span>
                      <span>{formatCurrency(selectedPayslip.earnings.overtime)}</span>
                    </div>
                    <div className="breakdown-row total">
                      <span><strong>Gross Salary</strong></span>
                      <span><strong>{formatCurrency(selectedPayslip.grossSalary)}</strong></span>
                    </div>
                  </div>
                </div>

                <div className="deductions-section">
                  <h4>Deductions</h4>
                  <div className="breakdown-table">
                    <div className="breakdown-row">
                      <span>Provident Fund</span>
                      <span>{formatCurrency(selectedPayslip.deductions.pf)}</span>
                    </div>
                    <div className="breakdown-row">
                      <span>Tax Deducted at Source</span>
                      <span>{formatCurrency(selectedPayslip.deductions.tds)}</span>
                    </div>
                    <div className="breakdown-row">
                      <span>Insurance Premium</span>
                      <span>{formatCurrency(selectedPayslip.deductions.insurance)}</span>
                    </div>
                    <div className="breakdown-row">
                      <span>Loan EMI</span>
                      <span>{formatCurrency(selectedPayslip.deductions.loanEmi)}</span>
                    </div>
                    <div className="breakdown-row">
                      <span>Other Deductions</span>
                      <span>{formatCurrency(selectedPayslip.deductions.other)}</span>
                    </div>
                    <div className="breakdown-row total">
                      <span><strong>Total Deductions</strong></span>
                      <span><strong>{formatCurrency(selectedPayslip.totalDeductions)}</strong></span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Net Pay */}
              <div className="net-pay-section">
                <div className="net-pay">
                  <h3>Net Pay: {formatCurrency(selectedPayslip.netSalary)}</h3>
                  <p>Amount in Words: {selectedPayslip.amountInWords}</p>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="payslip-footer">
              <div className="footer-note">
                <p><strong>Note:</strong> This is a computer-generated payslip and does not require a signature.</p>
                <p>Generated on: {formatDate(new Date())}</p>
              </div>
              <div className="disclaimer">
                <p><em>This payslip is confidential and for the exclusive use of the employee.</em></p>
              </div>
            </div>
          </div>
          
          <div className="modal-actions">
            <button 
              className="btn btn-secondary" 
              onClick={() => setShowModal(false)}
            >
              Close
            </button>
            <button 
              className="btn btn-info"
              onClick={() => window.print()}
            >
              <FiPrinter /> Print
            </button>
            <button 
              className="btn btn-success"
              onClick={() => {
                downloadPayslip(salaryRecords.find(r => 
                  r.employeeId === selectedPayslip.employeeId && 
                  r.month === selectedPayslip.month && 
                  r.year === selectedPayslip.year
                ));
              }}
            >
              <FiDownload /> Download PDF
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default PayslipGeneration;
