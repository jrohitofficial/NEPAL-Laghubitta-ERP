import React, { useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiEdit2, FiArrowLeft, FiUser, FiMapPin, FiCalendar, FiDollarSign, FiTrendingUp } from 'react-icons/fi';
import ExportButtons from '../../components/common/ExportButtons';
import { getSavingsById } from '../../data/savingsData';
import { getCustomerById } from '../../data/customersData';
import { getBranchById } from '../../data/branchesData';
import { formatCurrency, formatDate } from '../../utils/helpers';

const SavingsView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const pageRef = useRef();
  
  const saving = getSavingsById(parseInt(id));
  const customer = saving ? getCustomerById(saving.customerId) : null;
  const branch = saving ? getBranchById(saving.branchId) : null;

  if (!saving) {
    return (
      <div className="error-container">
        <h2>Savings Account Not Found</h2>
        <p>The requested savings account could not be found.</p>
        <button className="btn btn-primary" onClick={() => navigate('/savings')}>
          Back to Savings List
        </button>
      </div>
    );
  }

  const exportData = [{
    'Account Number': saving.accountNumber,
    'Customer Name': customer ? `${customer.firstName} ${customer.lastName}` : 'N/A',
    'Account Type': saving.accountType,
    'Balance': formatCurrency(saving.balance),
    'Interest Rate': `${saving.interestRate}%`,
    'Open Date': formatDate(saving.openDate),
    'Maturity Date': saving.maturityDate ? formatDate(saving.maturityDate) : 'N/A',
    'Total Deposits': formatCurrency(saving.totalDeposits),
    'Total Withdrawals': formatCurrency(saving.totalWithdrawals),
    'Interest Earned': formatCurrency(saving.interestEarned),
    'Branch': branch ? branch.branchName : 'N/A',
    'Status': saving.status
  }];

  const exportColumns = [
    { header: 'Account Number', dataKey: 'Account Number' },
    { header: 'Customer Name', dataKey: 'Customer Name' },
    { header: 'Account Type', dataKey: 'Account Type' },
    { header: 'Balance', dataKey: 'Balance' },
    { header: 'Status', dataKey: 'Status' }
  ];

  return (
    <div className="savings-view" ref={pageRef}>
      <div className="page-header">
        <div>
          <button className="btn-back no-print" onClick={() => navigate('/savings')}>
            <FiArrowLeft /> Back
          </button>
          <h1>Savings Account Details</h1>
          <p>Account Number: {saving.accountNumber}</p>
        </div>
        <div className="header-actions no-print">
          <ExportButtons
            data={exportData}
            columns={exportColumns}
            filename={`savings-account-${saving.accountNumber}`}
            title={`Savings Account ${saving.accountNumber} - NMB Microfinance`}
            elementRef={pageRef}
          />
          <button className="btn btn-primary" onClick={() => navigate(`/savings/edit/${id}`)}>
            <FiEdit2 /> Edit Account
          </button>
        </div>
      </div>

      <div className="view-grid">
        {/* Account Information */}
        <div className="card">
          <div className="card-header">
            <h3><FiDollarSign /> Account Information</h3>
          </div>
          <div className="card-body">
            <div className="info-grid">
              <div className="info-item">
                <label>Account Number</label>
                <span>{saving.accountNumber}</span>
              </div>
              <div className="info-item">
                <label>Account Type</label>
                <span>{saving.accountType}</span>
              </div>
              <div className="info-item">
                <label>Current Balance</label>
                <span className="amount">{formatCurrency(saving.balance)}</span>
              </div>
              <div className="info-item">
                <label>Interest Rate</label>
                <span>{saving.interestRate}% per annum</span>
              </div>
              <div className="info-item">
                <label>Open Date</label>
                <span>{formatDate(saving.openDate)}</span>
              </div>
              {saving.maturityDate && (
                <div className="info-item">
                  <label>Maturity Date</label>
                  <span>{formatDate(saving.maturityDate)}</span>
                </div>
              )}
              <div className="info-item">
                <label>Last Transaction</label>
                <span>{formatDate(saving.lastTransactionDate)}</span>
              </div>
              <div className="info-item">
                <label>Status</label>
                <span className={`badge badge-${saving.status === 'Active' ? 'success' : saving.status === 'Matured' ? 'info' : 'danger'}`}>
                  {saving.status}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Customer Information */}
        {customer && (
          <div className="card">
            <div className="card-header">
              <h3><FiUser /> Customer Information</h3>
            </div>
            <div className="card-body">
              <div className="info-grid">
                <div className="info-item">
                  <label>Customer ID</label>
                  <span>{customer.customerId}</span>
                </div>
                <div className="info-item">
                  <label>Customer Name</label>
                  <span>{customer.firstName} {customer.lastName}</span>
                </div>
                <div className="info-item">
                  <label>Phone</label>
                  <span>{customer.phone}</span>
                </div>
                <div className="info-item">
                  <label>Email</label>
                  <span>{customer.email}</span>
                </div>
                <div className="info-item">
                  <label>Account Type</label>
                  <span>{customer.accountType}</span>
                </div>
                <div className="info-item">
                  <label>KYC Verified</label>
                  <span className={`badge badge-${customer.kycVerified ? 'success' : 'warning'}`}>
                    {customer.kycVerified ? 'Verified' : 'Pending'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Branch Information */}
        {branch && (
          <div className="card">
            <div className="card-header">
              <h3><FiMapPin /> Branch Information</h3>
            </div>
            <div className="card-body">
              <div className="info-grid">
                <div className="info-item">
                  <label>Branch Name</label>
                  <span>{branch.branchName}</span>
                </div>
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
              </div>
            </div>
          </div>
        )}

        {/* Financial Summary */}
        <div className="card">
          <div className="card-header">
            <h3><FiTrendingUp /> Financial Summary</h3>
          </div>
          <div className="card-body">
            <div className="info-grid">
              <div className="info-item">
                <label>Total Deposits</label>
                <span className="amount positive">{formatCurrency(saving.totalDeposits)}</span>
              </div>
              <div className="info-item">
                <label>Total Withdrawals</label>
                <span className="amount negative">{formatCurrency(saving.totalWithdrawals)}</span>
              </div>
              <div className="info-item">
                <label>Interest Earned</label>
                <span className="amount positive">{formatCurrency(saving.interestEarned)}</span>
              </div>
              <div className="info-item">
                <label>Net Position</label>
                <span className="amount">
                  {formatCurrency(saving.totalDeposits - saving.totalWithdrawals + saving.interestEarned)}
                </span>
              </div>
              <div className="info-item">
                <label>Estimated Annual Interest</label>
                <span className="amount positive">
                  {formatCurrency((saving.balance * saving.interestRate) / 100)}
                </span>
              </div>
              <div className="info-item">
                <label>Estimated Monthly Interest</label>
                <span className="amount positive">
                  {formatCurrency((saving.balance * saving.interestRate) / 100 / 12)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Nominee Information */}
        {saving.nomineeInfo && (
          <div className="card full-width">
            <div className="card-header">
              <h3><FiUser /> Nominee Information</h3>
            </div>
            <div className="card-body">
              <p>{saving.nomineeInfo}</p>
            </div>
          </div>
        )}

        {/* Transaction History */}
        <div className="card full-width">
          <div className="card-header">
            <h3><FiCalendar /> Recent Transactions</h3>
          </div>
          <div className="card-body">
            <div className="table-responsive">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Type</th>
                    <th>Amount</th>
                    <th>Balance</th>
                    <th>Remarks</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>{formatDate(saving.openDate)}</td>
                    <td><span className="badge badge-success">Opening Deposit</span></td>
                    <td className="amount positive">{formatCurrency(saving.balance)}</td>
                    <td className="amount">{formatCurrency(saving.balance)}</td>
                    <td>Account Opened</td>
                  </tr>
                  {saving.totalDeposits > saving.balance && (
                    <tr>
                      <td>{formatDate(saving.lastTransactionDate)}</td>
                      <td><span className="badge badge-success">Deposit</span></td>
                      <td className="amount positive">{formatCurrency(saving.totalDeposits - saving.balance)}</td>
                      <td className="amount">{formatCurrency(saving.balance)}</td>
                      <td>Regular Deposit</td>
                    </tr>
                  )}
                  {saving.totalWithdrawals > 0 && (
                    <tr>
                      <td>{formatDate(saving.lastTransactionDate)}</td>
                      <td><span className="badge badge-danger">Withdrawal</span></td>
                      <td className="amount negative">{formatCurrency(saving.totalWithdrawals)}</td>
                      <td className="amount">{formatCurrency(saving.balance)}</td>
                      <td>Cash Withdrawal</td>
                    </tr>
                  )}
                  {saving.interestEarned > 0 && (
                    <tr>
                      <td>{formatDate(saving.lastTransactionDate)}</td>
                      <td><span className="badge badge-info">Interest Credit</span></td>
                      <td className="amount positive">{formatCurrency(saving.interestEarned)}</td>
                      <td className="amount">{formatCurrency(saving.balance)}</td>
                      <td>Interest Credited</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SavingsView;
