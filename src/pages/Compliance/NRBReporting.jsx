import React, { useState, useRef } from 'react';
import { FiDownload, FiUpload, FiCheckCircle, FiAlertCircle, FiCalendar } from 'react-icons/fi';
import ExportButtons from '../../components/common/ExportButtons';
import { getComplianceData } from '../../data/complianceData';
import { formatDate } from '../../utils/helpers';
import toast from 'react-hot-toast';
import './NRBReporting.css';

const NRBReporting = () => {
  const pageRef = useRef();
  const complianceData = getComplianceData();
  const [selectedYear, setSelectedYear] = useState('2024');
  const [selectedReportType, setSelectedReportType] = useState('all');

  const reportTypes = [
    { id: 'quarterly', name: 'Quarterly Returns', frequency: 'Quarterly' },
    { id: 'monthly', name: 'Monthly Statements', frequency: 'Monthly' },
    { id: 'annual', name: 'Annual Report', frequency: 'Yearly' },
    { id: 'aml', name: 'AML/CFT Report', frequency: 'Quarterly' },
    { id: 'kyc', name: 'KYC Compliance Report', frequency: 'Monthly' },
    { id: 'capital', name: 'Capital Adequacy Report', frequency: 'Quarterly' },
    { id: 'npl', name: 'NPL (Non-Performing Loan) Report', frequency: 'Monthly' },
    { id: 'liquidity', name: 'Liquidity Report', frequency: 'Monthly' }
  ];

  const filteredReports = selectedReportType === 'all' 
    ? complianceData.nrbReports 
    : complianceData.nrbReports.filter(r => r.reportType.toLowerCase().includes(selectedReportType));

  const handleGenerateReport = (reportId) => {
    toast.success('Report generated successfully');
  };

  const handleSubmitReport = (reportId) => {
    toast.success('Report submitted to NRB');
  };

  const exportData = filteredReports.map(report => ({
    'Report Type': report.reportType,
    'Fiscal Year': report.fiscalYear,
    'Reporting Period': report.reportingPeriod,
    'Due Date': formatDate(report.dueDate),
    'Submission Date': report.submissionDate ? formatDate(report.submissionDate) : 'Not submitted',
    'Status': report.status
  }));

  const exportColumns = [
    { header: 'Report Type', dataKey: 'Report Type' },
    { header: 'Period', dataKey: 'Reporting Period' },
    { header: 'Due Date', dataKey: 'Due Date' },
    { header: 'Status', dataKey: 'Status' }
  ];

  return (
    <div className="nrb-reporting" ref={pageRef}>
      <div className="page-header">
        <div>
          <h1>Nepal Rastra Bank (NRB) Reporting</h1>
          <p>Manage regulatory reporting and submissions to Nepal Rastra Bank</p>
        </div>
        <ExportButtons
          data={exportData}
          columns={exportColumns}
          filename="nrb-reports"
          title="NRB Reports - NMB Microfinance"
          elementRef={pageRef}
        />
      </div>

      {/* Filters */}
      <div className="filters-section card">
        <div className="form-grid">
          <div className="form-group">
            <label><FiCalendar /> Fiscal Year</label>
            <select value={selectedYear} onChange={(e) => setSelectedYear(e.target.value)}>
              <option value="2024">2078/079 (2024)</option>
              <option value="2023">2077/078 (2023)</option>
              <option value="2022">2076/077 (2022)</option>
            </select>
          </div>
          <div className="form-group">
            <label>Report Type</label>
            <select value={selectedReportType} onChange={(e) => setSelectedReportType(e.target.value)}>
              <option value="all">All Reports</option>
              <option value="quarterly">Quarterly Returns</option>
              <option value="monthly">Monthly Statements</option>
              <option value="annual">Annual Report</option>
              <option value="aml">AML/CFT</option>
              <option value="kyc">KYC Compliance</option>
            </select>
          </div>
        </div>
      </div>

      {/* Report Types */}
      <div className="report-types-grid">
        {reportTypes.map(type => (
          <div key={type.id} className="report-type-card card">
            <h3>{type.name}</h3>
            <p className="frequency">{type.frequency}</p>
            <div className="report-actions">
              <button className="btn btn-sm btn-primary" onClick={() => handleGenerateReport(type.id)}>
                <FiDownload /> Generate
              </button>
              <button className="btn btn-sm btn-secondary">
                <FiUpload /> Upload
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Submissions List */}
      <div className="card">
        <div className="card-header">
          <h3>Recent Submissions</h3>
        </div>
        <div className="card-body">
          <div className="table-responsive">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Report Type</th>
                  <th>Fiscal Year</th>
                  <th>Period</th>
                  <th>Due Date</th>
                  <th>Submission Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredReports.map((report, index) => {
                  const isOverdue = !report.submissionDate && new Date(report.dueDate) < new Date();
                  return (
                    <tr key={index}>
                      <td>{report.reportType}</td>
                      <td>{report.fiscalYear}</td>
                      <td>{report.reportingPeriod}</td>
                      <td>{formatDate(report.dueDate)}</td>
                      <td>
                        {report.submissionDate ? (
                          <span className="text-success">
                            <FiCheckCircle style={{ marginRight: '0.25rem' }} />
                            {formatDate(report.submissionDate)}
                          </span>
                        ) : (
                          <span className={isOverdue ? 'text-danger' : 'text-muted'}>
                            {isOverdue && <FiAlertCircle style={{ marginRight: '0.25rem' }} />}
                            Not submitted
                          </span>
                        )}
                      </td>
                      <td>
                        <span className={`badge badge-${
                          report.status === 'Submitted' ? 'success' :
                          report.status === 'Pending' ? 'warning' :
                          report.status === 'Draft' ? 'info' :
                          'danger'
                        }`}>
                          {report.status}
                        </span>
                      </td>
                      <td>
                        <div className="action-buttons">
                          <button 
                            className="btn btn-sm btn-primary"
                            onClick={() => handleGenerateReport(report.reportId)}
                          >
                            <FiDownload /> Generate
                          </button>
                          {!report.submissionDate && (
                            <button 
                              className="btn btn-sm btn-success"
                              onClick={() => handleSubmitReport(report.reportId)}
                            >
                              <FiUpload /> Submit
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Submission Guidelines */}
      <div className="card">
        <div className="card-header">
          <h3>NRB Submission Guidelines</h3>
        </div>
        <div className="card-body">
          <div className="guidelines-grid">
            <div className="guideline-item">
              <h4>Quarterly Returns</h4>
              <p>Submit within 15 days after quarter end. Include financial statements, loan portfolio analysis, and risk metrics.</p>
            </div>
            <div className="guideline-item">
              <h4>Monthly Statements</h4>
              <p>Submit by 10th of following month. Include balance sheet, income statement, and key operational metrics.</p>
            </div>
            <div className="guideline-item">
              <h4>Annual Report</h4>
              <p>Submit within 3 months of fiscal year end. Complete audited financial statements and management report required.</p>
            </div>
            <div className="guideline-item">
              <h4>AML/CFT Report</h4>
              <p>Quarterly submission required. Report suspicious transactions and compliance with anti-money laundering regulations.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NRBReporting;
