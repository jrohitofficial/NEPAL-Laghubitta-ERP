import React, { useState, useRef, useMemo } from 'react';
import { FiGift, FiPercent, FiDollarSign, FiUsers, FiCalendar, FiCpu } from 'react-icons/fi';
import DataTable from '../../components/common/DataTable';
import ExportButtons from '../../components/common/ExportButtons';
import Modal from '../../components/common/Modal';
import { getBonusAllocations, calculateBonusShares, processBonusAllocation } from '../../data/shareData';
import { formatCurrency, formatDate, formatPercentage } from '../../utils/formatters';
import toast from 'react-hot-toast';

const BonusAllocation = () => {
  const pageRef = useRef();
  const [bonusRecords, setBonusRecords] = useState(getBonusAllocations());
  const [showCalculationModal, setShowCalculationModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [calculationResult, setCalculationResult] = useState(null);
  const [form, setForm] = useState({
    fiscalYear: '2080/081',
    bonusRatio: '1:5', // 1 bonus share for every 5 held shares
    sourceAccount: 'Share Premium Reserve',
    allocationDate: new Date().toISOString().split('T')[0],
    minimumHoldingPeriod: '365', // days
    minimumShares: '10'
  });

  const currentYearAllocations = bonusRecords
    .filter(b => b.fiscalYear === '2080/081')
    .reduce((sum, b) => sum + b.bonusShares, 0);
    
  const totalMembersBonus = bonusRecords
    .filter(b => b.fiscalYear === '2080/081')
    .length;

  const totalBonusValue = bonusRecords
    .filter(b => b.fiscalYear === '2080/081')
    .reduce((sum, b) => sum + b.bonusValue, 0);

  const columns = useMemo(() => ([
    { key: 'memberId', label: 'Member ID', sortable: true },
    { key: 'memberName', label: 'Member Name', sortable: true },
    { key: 'fiscalYear', label: 'Fiscal Year', sortable: true },
    { key: 'eligibleShares', label: 'Eligible Shares', sortable: true },
    { key: 'bonusRatio', label: 'Bonus Ratio' },
    { key: 'bonusShares', label: 'Bonus Shares', sortable: true },
    { key: 'bonusValue', label: 'Bonus Value', render: (value) => formatCurrency(value) },
    { key: 'allocationDate', label: 'Allocation Date', render: (value) => formatDate(value) },
    { key: 'status', label: 'Status', render: (value) => (
      <span className={`badge badge-${
        value === 'Allocated' ? 'success' : 
        value === 'Pending' ? 'warning' : 'info'
      }`}>
        {value}
      </span>
    )},
    { key: 'certificateIssued', label: 'Certificate', render: (value) => (
      <span className={`badge badge-${value ? 'success' : 'warning'}`}>
        {value ? 'Issued' : 'Pending'}
      </span>
    )}
  ]), []);

  const exportData = bonusRecords.map(b => ({
    'Member ID': b.memberId,
    'Member Name': b.memberName,
    'Fiscal Year': b.fiscalYear,
    'Eligible Shares': b.eligibleShares,
    'Holding Period (Days)': b.holdingPeriod,
    'Bonus Ratio': b.bonusRatio,
    'Bonus Shares': b.bonusShares,
    'Bonus Value': formatCurrency(b.bonusValue),
    'Allocation Date': formatDate(b.allocationDate),
    'Source Account': b.sourceAccount,
    'Status': b.status,
    'Certificate Issued': b.certificateIssued ? 'Yes' : 'No',
    'Certificate Numbers': b.certificateNumbers?.join(', ') || 'N/A'
  }));

  const exportColumns = [
    { header: 'Member ID', dataKey: 'Member ID' },
    { header: 'Member Name', dataKey: 'Member Name' },
    { header: 'Fiscal Year', dataKey: 'Fiscal Year' },
    { header: 'Eligible Shares', dataKey: 'Eligible Shares' },
    { header: 'Holding Period (Days)', dataKey: 'Holding Period (Days)' },
    { header: 'Bonus Ratio', dataKey: 'Bonus Ratio' },
    { header: 'Bonus Shares', dataKey: 'Bonus Shares' },
    { header: 'Bonus Value', dataKey: 'Bonus Value' },
    { header: 'Allocation Date', dataKey: 'Allocation Date' },
    { header: 'Source Account', dataKey: 'Source Account' },
    { header: 'Status', dataKey: 'Status' },
    { header: 'Certificate Issued', dataKey: 'Certificate Issued' },
    { header: 'Certificate Numbers', dataKey: 'Certificate Numbers' }
  ];

  const handleCalculateBonus = () => {
    if (!form.bonusRatio || !form.allocationDate) {
      toast.error('Please fill bonus ratio and allocation date');
      return;
    }

    const result = calculateBonusShares({
      fiscalYear: form.fiscalYear,
      bonusRatio: form.bonusRatio,
      sourceAccount: form.sourceAccount,
      allocationDate: form.allocationDate,
      minimumHoldingPeriod: parseInt(form.minimumHoldingPeriod),
      minimumShares: parseInt(form.minimumShares)
    });

    setCalculationResult(result);
    toast.success('Bonus calculation completed successfully');
  };

  const handleProcessAllocation = () => {
    if (!calculationResult) {
      toast.error('No calculation result available');
      return;
    }

    calculationResult.memberAllocations.forEach(allocation => {
      processBonusAllocation(allocation.memberId, allocation);
    });

    setBonusRecords(getBonusAllocations());
    setCalculationResult(null);
    setShowCalculationModal(false);
    toast.success('Bonus share allocation processed successfully');
  };

  const viewDetails = (record) => {
    setSelectedRecord(record);
    setShowDetailsModal(true);
  };

  const getBonusSharesFromRatio = (ratio, eligibleShares) => {
    const [bonus, held] = ratio.split(':').map(Number);
    return Math.floor(eligibleShares / held) * bonus;
  };

  return (
    <div className="page" ref={pageRef}>
      <div className="page-header">
        <div>
          <h1>Bonus Share Allocation</h1>
          <p>Calculate and allocate bonus shares to eligible members</p>
        </div>
        <ExportButtons 
          data={exportData} 
          columns={exportColumns} 
          filename="bonus-share-allocation" 
          title="Bonus Share Allocation Records"
          elementRef={pageRef} 
        />
      </div>

      {/* Analytics Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon primary">
            <FiGift />
          </div>
          <div className="stat-content">
            <h3>{currentYearAllocations.toLocaleString()}</h3>
            <p>Total Bonus Shares (2080/081)</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon success">
            <FiUsers />
          </div>
          <div className="stat-content">
            <h3>{totalMembersBonus}</h3>
            <p>Members Receiving Bonus</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon info">
            <FiDollarSign />
          </div>
          <div className="stat-content">
            <h3>{formatCurrency(totalBonusValue)}</h3>
            <p>Total Bonus Value</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon warning">
            <FiPercent />
          </div>
          <div className="stat-content">
            <h3>1:5</h3>
            <p>Current Bonus Ratio</p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="page-actions">
        <button 
          className="btn btn-primary"
          onClick={() => setShowCalculationModal(true)}
        >
          <FiCpu /> Calculate Bonus Allocation
        </button>
      </div>

      {/* Bonus Records Table */}
      <div className="card">
        <div className="card-header">
          <h3>Bonus Share Allocation Records</h3>
        </div>
        <DataTable 
          data={bonusRecords} 
          columns={columns} 
          itemsPerPage={15}
          onRowClick={viewDetails}
        />
      </div>

      {/* Bonus Calculation Modal */}
      <Modal 
        isOpen={showCalculationModal} 
        onClose={() => {
          setShowCalculationModal(false);
          setCalculationResult(null);
        }}
        title="Calculate Bonus Share Allocation"
        size="large"
      >
        {!calculationResult ? (
          <div className="bonus-calculation-form">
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
                <label>Bonus Ratio <span className="required">*</span></label>
                <select 
                  value={form.bonusRatio}
                  onChange={(e) => setForm(prev => ({ ...prev, bonusRatio: e.target.value }))}
                >
                  <option value="1:10">1:10 (1 bonus for every 10 shares)</option>
                  <option value="1:5">1:5 (1 bonus for every 5 shares)</option>
                  <option value="1:4">1:4 (1 bonus for every 4 shares)</option>
                  <option value="1:3">1:3 (1 bonus for every 3 shares)</option>
                  <option value="1:2">1:2 (1 bonus for every 2 shares)</option>
                  <option value="1:1">1:1 (1 bonus for every 1 share)</option>
                </select>
              </div>
              
              <div className="form-group">
                <label>Source Account</label>
                <select 
                  value={form.sourceAccount}
                  onChange={(e) => setForm(prev => ({ ...prev, sourceAccount: e.target.value }))}
                >
                  <option value="Share Premium Reserve">Share Premium Reserve</option>
                  <option value="General Reserve">General Reserve</option>
                  <option value="Retained Earnings">Retained Earnings</option>
                  <option value="Capital Reserve">Capital Reserve</option>
                </select>
              </div>
              
              <div className="form-group">
                <label>Allocation Date <span className="required">*</span></label>
                <input 
                  type="date"
                  value={form.allocationDate}
                  onChange={(e) => setForm(prev => ({ ...prev, allocationDate: e.target.value }))}
                />
              </div>
              
              <div className="form-group">
                <label>Minimum Holding Period (Days)</label>
                <input 
                  type="number"
                  value={form.minimumHoldingPeriod}
                  onChange={(e) => setForm(prev => ({ ...prev, minimumHoldingPeriod: e.target.value }))}
                  min="0"
                  max="1095"
                />
              </div>
              
              <div className="form-group">
                <label>Minimum Shares for Eligibility</label>
                <input 
                  type="number"
                  value={form.minimumShares}
                  onChange={(e) => setForm(prev => ({ ...prev, minimumShares: e.target.value }))}
                  min="1"
                />
              </div>
            </div>

            <div className="bonus-info">
              <h4>Bonus Allocation Information</h4>
              <div className="info-grid">
                <div className="info-item">
                  <span>Bonus Ratio:</span>
                  <span>{form.bonusRatio}</span>
                </div>
                <div className="info-item">
                  <span>Example:</span>
                  <span>
                    {form.bonusRatio && (() => {
                      const [bonus, held] = form.bonusRatio.split(':').map(Number);
                      return `${held * 10} shares → ${bonus * 10} bonus shares`;
                    })()}
                  </span>
                </div>
                <div className="info-item">
                  <span>Share Value per Unit:</span>
                  <span>रू 100</span>
                </div>
                <div className="info-item">
                  <span>Minimum Eligibility:</span>
                  <span>{form.minimumShares} shares, {form.minimumHoldingPeriod} days holding</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="calculation-result">
            <h4>Bonus Allocation Calculation Summary</h4>
            
            <div className="summary-cards">
              <div className="summary-card">
                <div className="summary-icon primary">
                  <FiGift />
                </div>
                <div className="summary-content">
                  <h3>{calculationResult.totalBonusShares.toLocaleString()}</h3>
                  <p>Total Bonus Shares</p>
                </div>
              </div>
              
              <div className="summary-card">
                <div className="summary-icon success">
                  <FiUsers />
                </div>
                <div className="summary-content">
                  <h3>{calculationResult.eligibleMembers}</h3>
                  <p>Eligible Members</p>
                </div>
              </div>
              
              <div className="summary-card">
                <div className="summary-icon info">
                  <FiDollarSign />
                </div>
                <div className="summary-content">
                  <h3>{formatCurrency(calculationResult.totalBonusValue)}</h3>
                  <p>Total Bonus Value</p>
                </div>
              </div>
            </div>

            <div className="member-allocations">
              <h5>Member-wise Bonus Allocation</h5>
              <div className="allocation-table">
                <table>
                  <thead>
                    <tr>
                      <th>Member</th>
                      <th>Eligible Shares</th>
                      <th>Holding Period</th>
                      <th>Bonus Shares</th>
                      <th>Bonus Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    {calculationResult.memberAllocations.slice(0, 10).map((member, index) => (
                      <tr key={index}>
                        <td>{member.memberName}</td>
                        <td>{member.eligibleShares}</td>
                        <td>{member.holdingPeriod} days</td>
                        <td><strong>{member.bonusShares}</strong></td>
                        <td>{formatCurrency(member.bonusValue)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {calculationResult.memberAllocations.length > 10 && (
                  <p className="table-note">
                    Showing first 10 records. Total {calculationResult.memberAllocations.length} members eligible.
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
            <button className="btn btn-primary" onClick={handleCalculateBonus}>
              <FiCpu /> Calculate Bonus
            </button>
          ) : (
            <button className="btn btn-success" onClick={handleProcessAllocation}>
              <FiGift /> Process Allocation
            </button>
          )}
        </div>
      </Modal>

      {/* Bonus Details Modal */}
      {selectedRecord && (
        <Modal 
          isOpen={showDetailsModal} 
          onClose={() => setShowDetailsModal(false)}
          title="Bonus Allocation Details"
        >
          <div className="bonus-details">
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
                <label>Holding Period:</label>
                <span>{selectedRecord.holdingPeriod} days</span>
              </div>
              <div className="detail-item">
                <label>Bonus Ratio:</label>
                <span>{selectedRecord.bonusRatio}</span>
              </div>
              <div className="detail-item">
                <label>Bonus Shares:</label>
                <span><strong>{selectedRecord.bonusShares}</strong></span>
              </div>
              <div className="detail-item">
                <label>Bonus Value:</label>
                <span>{formatCurrency(selectedRecord.bonusValue)}</span>
              </div>
              <div className="detail-item">
                <label>Allocation Date:</label>
                <span>{formatDate(selectedRecord.allocationDate)}</span>
              </div>
              <div className="detail-item">
                <label>Source Account:</label>
                <span>{selectedRecord.sourceAccount}</span>
              </div>
              <div className="detail-item">
                <label>Status:</label>
                <span className={`badge badge-${
                  selectedRecord.status === 'Allocated' ? 'success' : 
                  selectedRecord.status === 'Pending' ? 'warning' : 'info'
                }`}>
                  {selectedRecord.status}
                </span>
              </div>
              <div className="detail-item">
                <label>Certificate Issued:</label>
                <span className={`badge badge-${selectedRecord.certificateIssued ? 'success' : 'warning'}`}>
                  {selectedRecord.certificateIssued ? 'Yes' : 'No'}
                </span>
              </div>
              {selectedRecord.certificateNumbers && selectedRecord.certificateNumbers.length > 0 && (
                <div className="detail-item col-span-2">
                  <label>Certificate Numbers:</label>
                  <span>{selectedRecord.certificateNumbers.join(', ')}</span>
                </div>
              )}
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default BonusAllocation;
