import React, { useState, useRef, useMemo } from 'react';
import { FiPercent, FiDollarSign, FiCalendar, FiTrendingUp, FiCpu, FiDownload } from 'react-icons/fi';
import DataTable from '../../components/common/DataTable';
import ExportButtons from '../../components/common/ExportButtons';
import Modal from '../../components/common/Modal';
import { getDividendRecords, calculateDividend, processDividendPayment } from '../../data/shareData';
import { formatCurrency, formatDate, formatPercentage } from '../../utils/formatters';
import toast from 'react-hot-toast';

const DividendCalculation = () => {
  const pageRef = useRef();
  const [dividendRecords, setDividendRecords] = useState(getDividendRecords());
  const [showCalculationModal, setShowCalculationModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [calculationResult, setCalculationResult] = useState(null);
  const [form, setForm] = useState({
    fiscalYear: '2080/081',
    dividendRate: '',
    totalProfit: '',
    reservePercentage: '20',
    minimumReserve: '500000',
    calculateDate: new Date().toISOString().split('T')[0]
  });

  const currentYearDividends = dividendRecords
    .filter(d => d.fiscalYear === '2080/081')
    .reduce((sum, d) => sum + d.totalDividend, 0);
    
  const totalMembersDividend = dividendRecords
    .filter(d => d.fiscalYear === '2080/081')
    .length;

  const averageDividend = totalMembersDividend > 0 ? currentYearDividends / totalMembersDividend : 0;

  const columns = useMemo(() => ([
    { key: 'memberId', label: 'Member ID', sortable: true },
    { key: 'memberName', label: 'Member Name', sortable: true },
    { key: 'fiscalYear', label: 'Fiscal Year', sortable: true },
    { key: 'eligibleShares', label: 'Eligible Shares', sortable: true },
    { key: 'dividendRate', label: 'Dividend Rate', render: (value) => formatPercentage(value) },
    { key: 'dividendAmount', label: 'Dividend Amount', render: (value) => formatCurrency(value) },
    { key: 'taxAmount', label: 'Tax (5%)', render: (value) => formatCurrency(value) },
    { key: 'netDividend', label: 'Net Dividend', render: (value) => formatCurrency(value) },
    { key: 'paymentStatus', label: 'Status', render: (value) => (
      <span className={`badge badge-${
        value === 'Paid' ? 'success' : 
        value === 'Pending' ? 'warning' : 'info'
      }`}>
        {value}
      </span>
    )},
    { key: 'paymentDate', label: 'Payment Date', render: (value) => value ? formatDate(value) : 'N/A' }
  ]), []);

  const exportData = dividendRecords.map(d => ({
    'Member ID': d.memberId,
    'Member Name': d.memberName,
    'Fiscal Year': d.fiscalYear,
    'Eligible Shares': d.eligibleShares,
    'Share Value': formatCurrency(d.shareValue),
    'Dividend Rate (%)': d.dividendRate,
    'Dividend Amount': formatCurrency(d.dividendAmount),
    'Tax Amount (5%)': formatCurrency(d.taxAmount),
    'Net Dividend': formatCurrency(d.netDividend),
    'Payment Status': d.paymentStatus,
    'Payment Date': d.paymentDate ? formatDate(d.paymentDate) : 'N/A',
    'Payment Method': d.paymentMethod || 'N/A'
  }));

  const exportColumns = [
    { header: 'Member ID', dataKey: 'Member ID' },
    { header: 'Member Name', dataKey: 'Member Name' },
    { header: 'Fiscal Year', dataKey: 'Fiscal Year' },
    { header: 'Eligible Shares', dataKey: 'Eligible Shares' },
    { header: 'Share Value', dataKey: 'Share Value' },
    { header: 'Dividend Rate (%)', dataKey: 'Dividend Rate (%)' },
    { header: 'Dividend Amount', dataKey: 'Dividend Amount' },
    { header: 'Tax Amount (5%)', dataKey: 'Tax Amount (5%)' },
    { header: 'Net Dividend', dataKey: 'Net Dividend' },
    { header: 'Payment Status', dataKey: 'Payment Status' },
    { header: 'Payment Date', dataKey: 'Payment Date' },
    { header: 'Payment Method', dataKey: 'Payment Method' }
  ];

  const handleCalculateDividend = () => {
    if (!form.dividendRate || !form.totalProfit) {
      toast.error('Please fill dividend rate and total profit');
      return;
    }

    const result = calculateDividend({
      fiscalYear: form.fiscalYear,
      dividendRate: parseFloat(form.dividendRate),
      totalProfit: parseFloat(form.totalProfit),
      reservePercentage: parseFloat(form.reservePercentage),
      minimumReserve: parseFloat(form.minimumReserve),
      calculateDate: form.calculateDate
    });

    setCalculationResult(result);
    toast.success('Dividend calculation completed successfully');
  };

  const handleProcessPayments = () => {
    if (!calculationResult) {
      toast.error('No calculation result available');
      return;
    }

    calculationResult.memberDividends.forEach(dividend => {
      processDividendPayment(dividend.memberId, dividend.fiscalYear, {
        paymentMethod: 'Bank Transfer',
        paymentDate: new Date().toISOString(),
        remarks: 'Automated dividend payment'
      });
    });

    setDividendRecords(getDividendRecords());
    setCalculationResult(null);
    setShowCalculationModal(false);
    toast.success('Dividend payments processed successfully');
  };

  const viewDetails = (record) => {
    setSelectedRecord(record);
    setShowDetailsModal(true);
  };

  return (
    <div className="page" ref={pageRef}>
      <div className="page-header">
        <div>
          <h1>Dividend Calculation & Distribution</h1>
          <p>Calculate and distribute dividends to eligible members</p>
        </div>
        <ExportButtons 
          data={exportData} 
          columns={exportColumns} 
          filename="dividend-calculation" 
          title="Dividend Calculation & Distribution"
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
            <h3>{formatCurrency(currentYearDividends)}</h3>
            <p>Total Dividends (2080/081)</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon success">
            <FiTrendingUp />
          </div>
          <div className="stat-content">
            <h3>{totalMembersDividend}</h3>
            <p>Members Receiving Dividend</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon info">
            <FiPercent />
          </div>
          <div className="stat-content">
            <h3>{formatCurrency(averageDividend)}</h3>
            <p>Average Dividend per Member</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon warning">
            <FiCalendar />
          </div>
          <div className="stat-content">
            <h3>15%</h3>
            <p>Current Dividend Rate</p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="page-actions">
        <button 
          className="btn btn-primary"
          onClick={() => setShowCalculationModal(true)}
        >
          <FiCpu /> Calculate Dividend
        </button>
      </div>

      {/* Dividend Records Table */}
      <div className="card">
        <div className="card-header">
          <h3>Dividend Distribution Records</h3>
        </div>
        <DataTable 
          data={dividendRecords} 
          columns={columns} 
          itemsPerPage={15}
          onRowClick={viewDetails}
        />
      </div>

      {/* Dividend Calculation Modal */}
      <Modal 
        isOpen={showCalculationModal} 
        onClose={() => {
          setShowCalculationModal(false);
          setCalculationResult(null);
        }}
        title="Calculate Dividend Distribution"
        size="large"
      >
        {!calculationResult ? (
          <div className="dividend-calculation-form">
            <div className="form-grid">
              <div className="form-group">
                <label>Fiscal Year <span className="required">*</span></label>
                <select 
                  value={form.fiscalYear}
                  onChange={(e) => setForm(prev => ({ ...prev, fiscalYear: e.target.value }))}
                >
                  <option value="2080/081">2080/081</option>
                  <option value="2079/080">2079/080</option>
                  <option value="2078/079">2078/079</option>
                </select>
              </div>
              
              <div className="form-group">
                <label>Dividend Rate (%) <span className="required">*</span></label>
                <input 
                  type="number"
                  value={form.dividendRate}
                  onChange={(e) => setForm(prev => ({ ...prev, dividendRate: e.target.value }))}
                  placeholder="Enter dividend rate"
                  step="0.1"
                  min="0"
                  max="25"
                />
              </div>
              
              <div className="form-group">
                <label>Total Net Profit (रू) <span className="required">*</span></label>
                <input 
                  type="number"
                  value={form.totalProfit}
                  onChange={(e) => setForm(prev => ({ ...prev, totalProfit: e.target.value }))}
                  placeholder="Enter total net profit"
                  min="0"
                />
              </div>
              
              <div className="form-group">
                <label>Reserve Percentage (%)</label>
                <input 
                  type="number"
                  value={form.reservePercentage}
                  onChange={(e) => setForm(prev => ({ ...prev, reservePercentage: e.target.value }))}
                  min="0"
                  max="50"
                />
              </div>
              
              <div className="form-group">
                <label>Minimum Reserve (रू)</label>
                <input 
                  type="number"
                  value={form.minimumReserve}
                  onChange={(e) => setForm(prev => ({ ...prev, minimumReserve: e.target.value }))}
                  min="0"
                />
              </div>
              
              <div className="form-group">
                <label>Calculation Date</label>
                <input 
                  type="date"
                  value={form.calculateDate}
                  onChange={(e) => setForm(prev => ({ ...prev, calculateDate: e.target.value }))}
                />
              </div>
            </div>

            <div className="calculation-info">
              <h4>Calculation Information</h4>
              <div className="info-grid">
                <div className="info-item">
                  <span>Profit Available for Distribution:</span>
                  <span>{form.totalProfit ? formatCurrency(
                    form.totalProfit * (1 - (form.reservePercentage / 100))
                  ) : 'रू 0'}</span>
                </div>
                <div className="info-item">
                  <span>Reserve Amount:</span>
                  <span>{form.totalProfit ? formatCurrency(
                    Math.max(
                      form.totalProfit * (form.reservePercentage / 100),
                      form.minimumReserve
                    )
                  ) : 'रू 0'}</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="calculation-result">
            <h4>Dividend Calculation Summary</h4>
            
            <div className="summary-cards">
              <div className="summary-card">
                <div className="summary-icon success">
                  <FiDollarSign />
                </div>
                <div className="summary-content">
                  <h3>{formatCurrency(calculationResult.totalDividend)}</h3>
                  <p>Total Dividend Distribution</p>
                </div>
              </div>
              
              <div className="summary-card">
                <div className="summary-icon info">
                  <FiTrendingUp />
                </div>
                <div className="summary-content">
                  <h3>{calculationResult.eligibleMembers}</h3>
                  <p>Eligible Members</p>
                </div>
              </div>
              
              <div className="summary-card">
                <div className="summary-icon warning">
                  <FiPercent />
                </div>
                <div className="summary-content">
                  <h3>{formatPercentage(calculationResult.dividendRate)}</h3>
                  <p>Dividend Rate Applied</p>
                </div>
              </div>
            </div>

            <div className="member-dividends">
              <h5>Member-wise Dividend Breakdown</h5>
              <div className="dividend-table">
                <table>
                  <thead>
                    <tr>
                      <th>Member</th>
                      <th>Shares</th>
                      <th>Gross Dividend</th>
                      <th>Tax (5%)</th>
                      <th>Net Dividend</th>
                    </tr>
                  </thead>
                  <tbody>
                    {calculationResult.memberDividends.slice(0, 10).map((member, index) => (
                      <tr key={index}>
                        <td>{member.memberName}</td>
                        <td>{member.eligibleShares}</td>
                        <td>{formatCurrency(member.dividendAmount)}</td>
                        <td>{formatCurrency(member.taxAmount)}</td>
                        <td><strong>{formatCurrency(member.netDividend)}</strong></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {calculationResult.memberDividends.length > 10 && (
                  <p className="table-note">
                    Showing first 10 records. Total {calculationResult.memberDividends.length} members eligible.
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
        
        <div className="modal-actions">
          <button 
            className="btn btn-secondary" 
            onClick={() => {
              setShowCalculationModal(false);
              setCalculationResult(null);
            }}
          >
            Cancel
          </button>
          
          {!calculationResult ? (
            <button className="btn btn-primary" onClick={handleCalculateDividend}>
              <FiCpu /> Calculate Dividend
            </button>
          ) : (
            <button className="btn btn-success" onClick={handleProcessPayments}>
              <FiDownload /> Process Payments
            </button>
          )}
        </div>
      </Modal>

      {/* Dividend Details Modal */}
      {selectedRecord && (
        <Modal 
          isOpen={showDetailsModal} 
          onClose={() => setShowDetailsModal(false)}
          title="Dividend Details"
        >
          <div className="dividend-details">
            <div className="detail-grid">
              <div className="detail-item">
                <label>Member ID:</label>
                <span>{selectedRecord.memberId}</span>
              </div>
              <div className="detail-item">
                <label>Member Name:</label>
                <span>{selectedRecord.memberName}</span>
              </div>
              <div className="detail-item">
                <label>Fiscal Year:</label>
                <span>{selectedRecord.fiscalYear}</span>
              </div>
              <div className="detail-item">
                <label>Eligible Shares:</label>
                <span>{selectedRecord.eligibleShares}</span>
              </div>
              <div className="detail-item">
                <label>Share Value:</label>
                <span>{formatCurrency(selectedRecord.shareValue)}</span>
              </div>
              <div className="detail-item">
                <label>Dividend Rate:</label>
                <span>{formatPercentage(selectedRecord.dividendRate)}</span>
              </div>
              <div className="detail-item">
                <label>Gross Dividend:</label>
                <span>{formatCurrency(selectedRecord.dividendAmount)}</span>
              </div>
              <div className="detail-item">
                <label>Tax Amount (5%):</label>
                <span>{formatCurrency(selectedRecord.taxAmount)}</span>
              </div>
              <div className="detail-item">
                <label>Net Dividend:</label>
                <span><strong>{formatCurrency(selectedRecord.netDividend)}</strong></span>
              </div>
              <div className="detail-item">
                <label>Payment Status:</label>
                <span className={`badge badge-${
                  selectedRecord.paymentStatus === 'Paid' ? 'success' : 
                  selectedRecord.paymentStatus === 'Pending' ? 'warning' : 'info'
                }`}>
                  {selectedRecord.paymentStatus}
                </span>
              </div>
              <div className="detail-item">
                <label>Payment Date:</label>
                <span>{selectedRecord.paymentDate ? formatDate(selectedRecord.paymentDate) : 'N/A'}</span>
              </div>
              <div className="detail-item">
                <label>Payment Method:</label>
                <span>{selectedRecord.paymentMethod || 'N/A'}</span>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default DividendCalculation;
