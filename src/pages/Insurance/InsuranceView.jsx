import React, { useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiEdit2, FiArrowLeft, FiUser, FiMapPin, FiShield, FiDollarSign, FiCalendar, FiAlertCircle } from 'react-icons/fi';
import ExportButtons from '../../components/common/ExportButtons';
import { getInsuranceById } from '../../data/insuranceData';
import { getCustomerById } from '../../data/customersData';
import { getBranchById } from '../../data/branchesData';
import { formatCurrency, formatDate } from '../../utils/helpers';

const InsuranceView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const pageRef = useRef();
  
  const policy = getInsuranceById(id);
  const customer = policy ? getCustomerById(policy.customerId) : null;
  const branch = policy ? getBranchById(policy.branchId) : null;

  if (!policy) {
    return (
      <div className="error-container">
        <h2>Insurance Policy Not Found</h2>
        <p>The requested insurance policy could not be found.</p>
        <button className="btn btn-primary" onClick={() => navigate('/insurance')}>
          Back to Insurance List
        </button>
      </div>
    );
  }

  const exportData = [{
    'Policy Number': policy.policyNumber,
    'Customer Name': customer ? `${customer.firstName} ${customer.lastName}` : policy.customerName,
    'Insurance Type': policy.insuranceType,
    'Provider': policy.provider,
    'Coverage Amount': formatCurrency(policy.coverageAmount),
    'Premium': formatCurrency(policy.premium),
    'Premium Frequency': policy.premiumFrequency,
    'Start Date': formatDate(policy.startDate),
    'End Date': formatDate(policy.endDate),
    'Branch': branch ? branch.branchName : policy.branchName,
    'Status': policy.status
  }];

  const exportColumns = [
    { header: 'Policy Number', dataKey: 'Policy Number' },
    { header: 'Customer Name', dataKey: 'Customer Name' },
    { header: 'Insurance Type', dataKey: 'Insurance Type' },
    { header: 'Coverage Amount', dataKey: 'Coverage Amount' },
    { header: 'Status', dataKey: 'Status' }
  ];

  return (
    <div className="insurance-view" ref={pageRef}>
      <div className="page-header">
        <div>
          <button className="btn-back no-print" onClick={() => navigate('/insurance')}>
            <FiArrowLeft /> Back
          </button>
          <h1>Insurance Policy Details</h1>
          <p>Policy Number: {policy.policyNumber}</p>
        </div>
        <div className="header-actions no-print">
          <ExportButtons
            data={exportData}
            columns={exportColumns}
            filename={`insurance-${policy.policyNumber}`}
            title={`Insurance Policy ${policy.policyNumber} - NMB Microfinance`}
            elementRef={pageRef}
          />
          <button className="btn btn-primary" onClick={() => navigate(`/insurance/edit/${id}`)}>
            <FiEdit2 /> Edit Policy
          </button>
        </div>
      </div>

      <div className="view-grid">
        {/* Policy Information */}
        <div className="card">
          <div className="card-header">
            <h3><FiShield /> Policy Information</h3>
          </div>
          <div className="card-body">
            <div className="info-grid">
              <div className="info-item">
                <label>Policy Number</label>
                <span>{policy.policyNumber}</span>
              </div>
              <div className="info-item">
                <label>Insurance Type</label>
                <span>{policy.insuranceType}</span>
              </div>
              <div className="info-item">
                <label>Provider</label>
                <span>{policy.provider}</span>
              </div>
              <div className="info-item">
                <label>Coverage Amount</label>
                <span className="amount">{formatCurrency(policy.coverageAmount)}</span>
              </div>
              <div className="info-item">
                <label>Premium</label>
                <span className="amount">{formatCurrency(policy.premium)}</span>
              </div>
              <div className="info-item">
                <label>Premium Frequency</label>
                <span>{policy.premiumFrequency}</span>
              </div>
              <div className="info-item">
                <label>Start Date</label>
                <span>{formatDate(policy.startDate)}</span>
              </div>
              <div className="info-item">
                <label>End Date</label>
                <span>{formatDate(policy.endDate)}</span>
              </div>
              <div className="info-item">
                <label>Status</label>
                <span className={`badge badge-${
                  policy.status === 'Active' ? 'success' : 
                  policy.status === 'Pending' ? 'warning' :
                  policy.status === 'Expired' ? 'danger' :
                  'secondary'
                }`}>
                  {policy.status}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Customer Information */}
        {(customer || policy.customerName) && (
          <div className="card">
            <div className="card-header">
              <h3><FiUser /> Customer Information</h3>
            </div>
            <div className="card-body">
              <div className="info-grid">
                <div className="info-item">
                  <label>Customer ID</label>
                  <span>{policy.customerId}</span>
                </div>
                <div className="info-item">
                  <label>Customer Name</label>
                  <span>{customer ? `${customer.firstName} ${customer.lastName}` : policy.customerName}</span>
                </div>
                {customer && (
                  <>
                    <div className="info-item">
                      <label>Phone</label>
                      <span>{customer.phone}</span>
                    </div>
                    <div className="info-item">
                      <label>Email</label>
                      <span>{customer.email}</span>
                    </div>
                    <div className="info-item">
                      <label>Address</label>
                      <span>{customer.address}</span>
                    </div>
                    <div className="info-item">
                      <label>KYC Verified</label>
                      <span className={`badge badge-${customer.kycVerified ? 'success' : 'warning'}`}>
                        {customer.kycVerified ? 'Verified' : 'Pending'}
                      </span>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Branch Information */}
        {(branch || policy.branchName) && (
          <div className="card">
            <div className="card-header">
              <h3><FiMapPin /> Branch Information</h3>
            </div>
            <div className="card-body">
              <div className="info-grid">
                <div className="info-item">
                  <label>Branch Name</label>
                  <span>{branch ? branch.branchName : policy.branchName}</span>
                </div>
                {branch && (
                  <>
                    <div className="info-item">
                      <label>Branch Code</label>
                      <span>{branch.branchCode}</span>
                    </div>
                    <div className="info-item">
                      <label>Manager</label>
                      <span>{branch.manager}</span>
                    </div>
                    <div className="info-item">
                      <label>Contact</label>
                      <span>{branch.contact}</span>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Beneficiary Information */}
        <div className="card">
          <div className="card-header">
            <h3><FiUser /> Beneficiary Information</h3>
          </div>
          <div className="card-body">
            <div className="info-grid">
              <div className="info-item">
                <label>Beneficiary Name</label>
                <span>{policy.beneficiaryName}</span>
              </div>
              <div className="info-item">
                <label>Relation</label>
                <span>{policy.beneficiaryRelation}</span>
              </div>
              <div className="info-item">
                <label>Contact</label>
                <span>{policy.beneficiaryContact}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Nominee Information */}
        {policy.nomineeName && (
          <div className="card">
            <div className="card-header">
              <h3><FiUser /> Nominee Information</h3>
            </div>
            <div className="card-body">
              <div className="info-grid">
                <div className="info-item">
                  <label>Nominee Name</label>
                  <span>{policy.nomineeName}</span>
                </div>
                <div className="info-item">
                  <label>Relation</label>
                  <span>{policy.nomineeRelation}</span>
                </div>
                <div className="info-item">
                  <label>Contact</label>
                  <span>{policy.nomineeContact}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Premium Summary */}
        <div className="card">
          <div className="card-header">
            <h3><FiDollarSign /> Premium Summary</h3>
          </div>
          <div className="card-body">
            <div className="info-grid">
              <div className="info-item">
                <label>Premium Amount</label>
                <span className="amount">{formatCurrency(policy.premium)}</span>
              </div>
              <div className="info-item">
                <label>Frequency</label>
                <span>{policy.premiumFrequency}</span>
              </div>
              <div className="info-item">
                <label>Annual Premium</label>
                <span className="amount">
                  {formatCurrency(
                    policy.premiumFrequency === 'Monthly' ? policy.premium * 12 :
                    policy.premiumFrequency === 'Quarterly' ? policy.premium * 4 :
                    policy.premiumFrequency === 'Semi-Annual' ? policy.premium * 2 :
                    policy.premium
                  )}
                </span>
              </div>
              <div className="info-item">
                <label>Coverage Duration</label>
                <span>
                  {Math.ceil((new Date(policy.endDate) - new Date(policy.startDate)) / (1000 * 60 * 60 * 24 * 365))} years
                </span>
              </div>
              <div className="info-item">
                <label>Total Premium (Est.)</label>
                <span className="amount">
                  {formatCurrency(
                    (policy.premiumFrequency === 'Monthly' ? policy.premium * 12 :
                    policy.premiumFrequency === 'Quarterly' ? policy.premium * 4 :
                    policy.premiumFrequency === 'Semi-Annual' ? policy.premium * 2 :
                    policy.premium) * 
                    Math.ceil((new Date(policy.endDate) - new Date(policy.startDate)) / (1000 * 60 * 60 * 24 * 365))
                  )}
                </span>
              </div>
              <div className="info-item">
                <label>Coverage Ratio</label>
                <span>
                  {(
                    policy.coverageAmount / 
                    ((policy.premiumFrequency === 'Monthly' ? policy.premium * 12 :
                    policy.premiumFrequency === 'Quarterly' ? policy.premium * 4 :
                    policy.premiumFrequency === 'Semi-Annual' ? policy.premium * 2 :
                    policy.premium) * 
                    Math.ceil((new Date(policy.endDate) - new Date(policy.startDate)) / (1000 * 60 * 60 * 24 * 365)))
                  ).toFixed(2)}x
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Claims History */}
        <div className="card full-width">
          <div className="card-header">
            <h3><FiAlertCircle /> Claims History</h3>
          </div>
          <div className="card-body">
            {policy.claims && policy.claims.length > 0 ? (
              <div className="table-responsive">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Claim ID</th>
                      <th>Date</th>
                      <th>Claim Amount</th>
                      <th>Reason</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {policy.claims.map((claim, index) => (
                      <tr key={index}>
                        <td>{claim.claimId}</td>
                        <td>{formatDate(claim.date)}</td>
                        <td className="amount">{formatCurrency(claim.amount)}</td>
                        <td>{claim.reason}</td>
                        <td>
                          <span className={`badge badge-${
                            claim.status === 'Approved' ? 'success' :
                            claim.status === 'Pending' ? 'warning' :
                            'danger'
                          }`}>
                            {claim.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-muted" style={{ textAlign: 'center', padding: '2rem' }}>
                No claims filed yet
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InsuranceView;
