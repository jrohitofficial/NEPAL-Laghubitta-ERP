import React, { useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiEdit2, FiArrowLeft, FiUser, FiMapPin, FiDollarSign, FiCalendar, FiShield, FiFileText } from 'react-icons/fi';
import ExportButtons from '../../components/common/ExportButtons';
import { getLoanById } from '../../data/loansData';
import { getCustomerById } from '../../data/customersData';
import { getBranchById } from '../../data/branchesData';
import { formatCurrency, formatDate } from '../../utils/helpers';

const LoansView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const pageRef = useRef();
  
  const loan = getLoanById(id);
  const customer = loan ? getCustomerById(loan.customerId) : null;
  const branch = loan ? getBranchById(loan.branchId) : null;

  if (!loan) {
    return (
      <div className="error-container">
        <h2>Loan Not Found</h2>
        <p>The requested loan could not be found.</p>
        <button className="btn btn-primary" onClick={() => navigate('/loans')}>
          Back to Loans List
        </button>
      </div>
    );
  }

  const exportData = [{
    'Loan Number': loan.loanNumber,
    'Customer Name': customer ? `${customer.firstName} ${customer.lastName}` : loan.customerName,
    'Loan Type': loan.loanType,
    'Loan Amount': formatCurrency(loan.loanAmount),
    'Interest Rate': `${loan.interestRate}%`,
    'Tenure': `${loan.tenure} months`,
    'Monthly EMI': formatCurrency(loan.monthlyEMI),
    'Application Date': formatDate(loan.applicationDate),
    'Disbursement Date': formatDate(loan.disbursementDate),
    'Outstanding Balance': formatCurrency(loan.principalOutstanding),
    'Branch': branch ? branch.branchName : loan.branchName,
    'Status': loan.status
  }];

  const exportColumns = [
    { header: 'Loan Number', dataKey: 'Loan Number' },
    { header: 'Customer Name', dataKey: 'Customer Name' },
    { header: 'Loan Type', dataKey: 'Loan Type' },
    { header: 'Loan Amount', dataKey: 'Loan Amount' },
    { header: 'Status', dataKey: 'Status' }
  ];

  // Generate payment schedule
  const generatePaymentSchedule = () => {
    const schedule = [];
    const principal = parseFloat(loan.loanAmount);
    const monthlyRate = parseFloat(loan.interestRate) / 12 / 100;
    const tenure = parseInt(loan.tenure);
    const emi = parseFloat(loan.monthlyEMI);
    
    let balance = principal;
    const startDate = new Date(loan.disbursementDate);
    
    for (let i = 1; i <= Math.min(tenure, 12); i++) {
      const interest = balance * monthlyRate;
      const principalPaid = emi - interest;
      balance -= principalPaid;
      
      const paymentDate = new Date(startDate);
      paymentDate.setMonth(paymentDate.getMonth() + i);
      
      schedule.push({
        emiNo: i,
        date: paymentDate,
        emi: emi,
        principal: principalPaid,
        interest: interest,
        balance: Math.max(0, balance),
        status: i <= loan.emiPaid ? 'Paid' : 'Pending'
      });
    }
    
    return schedule;
  };

  const paymentSchedule = generatePaymentSchedule();

  return (
    <div className="loan-view" ref={pageRef}>
      <div className="page-header">
        <div>
          <button className="btn-back no-print" onClick={() => navigate('/loans')}>
            <FiArrowLeft /> Back
          </button>
          <h1>Loan Details</h1>
          <p>Loan Number: {loan.loanNumber}</p>
        </div>
        <div className="header-actions no-print">
          <ExportButtons
            data={exportData}
            columns={exportColumns}
            filename={`loan-${loan.loanNumber}`}
            title={`Loan ${loan.loanNumber} - NMB Microfinance`}
            elementRef={pageRef}
          />
          <button className="btn btn-primary" onClick={() => navigate(`/loans/edit/${id}`)}>
            <FiEdit2 /> Edit Loan
          </button>
        </div>
      </div>

      <div className="view-grid">
        {/* Loan Information */}
        <div className="card">
          <div className="card-header">
            <h3><FiDollarSign /> Loan Information</h3>
          </div>
          <div className="card-body">
            <div className="info-grid">
              <div className="info-item">
                <label>Loan Number</label>
                <span>{loan.loanNumber}</span>
              </div>
              <div className="info-item">
                <label>Loan Type</label>
                <span>{loan.loanType}</span>
              </div>
              <div className="info-item">
                <label>Loan Amount</label>
                <span className="amount">{formatCurrency(loan.loanAmount)}</span>
              </div>
              <div className="info-item">
                <label>Interest Rate</label>
                <span>{loan.interestRate}% per annum</span>
              </div>
              <div className="info-item">
                <label>Tenure</label>
                <span>{loan.tenure} months ({(loan.tenure / 12).toFixed(1)} years)</span>
              </div>
              <div className="info-item">
                <label>Monthly EMI</label>
                <span className="amount">{formatCurrency(loan.monthlyEMI)}</span>
              </div>
              <div className="info-item">
                <label>Application Date</label>
                <span>{formatDate(loan.applicationDate)}</span>
              </div>
              <div className="info-item">
                <label>Disbursement Date</label>
                <span>{formatDate(loan.disbursementDate)}</span>
              </div>
              <div className="info-item">
                <label>Status</label>
                <span className={`badge badge-${
                  loan.status === 'Active' || loan.status === 'Completed' ? 'success' : 
                  loan.status === 'Approved' ? 'info' :
                  loan.status === 'Pending' || loan.status === 'Under Review' ? 'warning' :
                  'danger'
                }`}>
                  {loan.status}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Customer Information */}
        {(customer || loan.customerName) && (
          <div className="card">
            <div className="card-header">
              <h3><FiUser /> Customer Information</h3>
            </div>
            <div className="card-body">
              <div className="info-grid">
                <div className="info-item">
                  <label>Customer ID</label>
                  <span>{loan.customerId}</span>
                </div>
                <div className="info-item">
                  <label>Customer Name</label>
                  <span>{customer ? `${customer.firstName} ${customer.lastName}` : loan.customerName}</span>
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
                  </>
                )}
                <div className="info-item">
                  <label>Credit Score</label>
                  <span className={`badge badge-${loan.creditScore >= 700 ? 'success' : loan.creditScore >= 600 ? 'warning' : 'danger'}`}>
                    {loan.creditScore}
                  </span>
                </div>
                {customer && (
                  <div className="info-item">
                    <label>KYC Verified</label>
                    <span className={`badge badge-${customer.kycVerified ? 'success' : 'warning'}`}>
                      {customer.kycVerified ? 'Verified' : 'Pending'}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Branch Information */}
        {(branch || loan.branchName) && (
          <div className="card">
            <div className="card-header">
              <h3><FiMapPin /> Branch Information</h3>
            </div>
            <div className="card-body">
              <div className="info-grid">
                <div className="info-item">
                  <label>Branch Name</label>
                  <span>{branch ? branch.branchName : loan.branchName}</span>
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

        {/* Repayment Status */}
        <div className="card">
          <div className="card-header">
            <h3><FiCalendar /> Repayment Status</h3>
          </div>
          <div className="card-body">
            <div className="info-grid">
              <div className="info-item">
                <label>Principal Outstanding</label>
                <span className="amount negative">{formatCurrency(loan.principalOutstanding)}</span>
              </div>
              <div className="info-item">
                <label>Principal Paid</label>
                <span className="amount positive">{formatCurrency(loan.principalPaid)}</span>
              </div>
              <div className="info-item">
                <label>Interest Paid</label>
                <span className="amount">{formatCurrency(loan.interestPaid)}</span>
              </div>
              <div className="info-item">
                <label>Total Payable</label>
                <span className="amount">{formatCurrency(loan.totalPayable)}</span>
              </div>
              <div className="info-item">
                <label>EMI Paid</label>
                <span className="amount positive">{loan.emiPaid} of {loan.tenure}</span>
              </div>
              <div className="info-item">
                <label>EMI Remaining</label>
                <span>{loan.emiRemaining}</span>
              </div>
              <div className="info-item">
                <label>Next EMI Date</label>
                <span>{loan.nextEmiDate ? formatDate(loan.nextEmiDate) : 'N/A'}</span>
              </div>
              <div className="info-item">
                <label>Last Payment Date</label>
                <span>{loan.lastPaymentDate ? formatDate(loan.lastPaymentDate) : 'No payments yet'}</span>
              </div>
              <div className="info-item">
                <label>Repayment Progress</label>
                <span>{loan.tenure > 0 ? ((loan.emiPaid / loan.tenure) * 100).toFixed(1) : 0}%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Collateral & Guarantor Information */}
        <div className="card">
          <div className="card-header">
            <h3><FiShield /> Collateral & Guarantor</h3>
          </div>
          <div className="card-body">
            <div className="info-grid">
              <div className="info-item">
                <label>Collateral</label>
                <span>{loan.collateral}</span>
              </div>
              <div className="info-item">
                <label>Guarantor Name</label>
                <span>{loan.guarantorName}</span>
              </div>
              <div className="info-item">
                <label>Guarantor Contact</label>
                <span>{loan.guarantorPhone}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Purpose */}
        <div className="card full-width">
          <div className="card-header">
            <h3><FiFileText /> Loan Purpose</h3>
          </div>
          <div className="card-body">
            <p>{loan.purpose}</p>
          </div>
        </div>

        {/* Payment Schedule */}
        <div className="card full-width">
          <div className="card-header">
            <h3><FiCalendar /> Payment Schedule (First 12 EMIs)</h3>
          </div>
          <div className="card-body">
            <div className="table-responsive">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>EMI No.</th>
                    <th>Date</th>
                    <th>EMI Amount</th>
                    <th>Principal</th>
                    <th>Interest</th>
                    <th>Balance</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {paymentSchedule.map((payment) => (
                    <tr key={payment.emiNo}>
                      <td>{payment.emiNo}</td>
                      <td>{formatDate(payment.date)}</td>
                      <td className="amount">{formatCurrency(payment.emi)}</td>
                      <td className="amount">{formatCurrency(payment.principal)}</td>
                      <td className="amount">{formatCurrency(payment.interest)}</td>
                      <td className="amount">{formatCurrency(payment.balance)}</td>
                      <td>
                        <span className={`badge badge-${payment.status === 'Paid' ? 'success' : 'warning'}`}>
                          {payment.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {loan.tenure > 12 && (
              <p className="text-muted" style={{ marginTop: '1rem', textAlign: 'center' }}>
                Showing first 12 of {loan.tenure} EMIs
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoansView;
