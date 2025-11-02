import React, { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiEdit2, FiUser, FiPhone, FiMail, FiMapPin, FiCreditCard, FiDollarSign } from 'react-icons/fi';
import { getCustomerById } from '../../data/customersData';
import { getBranchById } from '../../data/branchesData';
import { formatCurrency, formatDate, calculateAge } from '../../utils/helpers';
import ExportButtons from '../../components/common/ExportButtons';
import toast from 'react-hot-toast';

const CustomerView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const viewRef = useRef();
  const [customer, setCustomer] = useState(null);
  const [branch, setBranch] = useState(null);

  useEffect(() => {
    const customerData = getCustomerById(parseInt(id));
    if (customerData) {
      setCustomer(customerData);
      const branchData = getBranchById(customerData.branchId);
      setBranch(branchData);
    } else {
      toast.error('Customer not found');
      navigate('/customers');
    }
  }, [id, navigate]);

  if (!customer) {
    return <div className="loading">Loading customer details...</div>;
  }

  const exportData = [{
    'Customer ID': customer.customerId,
    'Full Name': `${customer.firstName} ${customer.lastName}`,
    'Date of Birth': formatDate(customer.dateOfBirth),
    'Age': calculateAge(customer.dateOfBirth),
    'Gender': customer.gender,
    'Phone': customer.phone,
    'Email': customer.email,
    'Address': customer.address,
    'District': customer.district,
    'Province': customer.province,
    'Citizenship No': customer.citizenshipNo,
    'PAN No': customer.panNo,
    'Account Type': customer.accountType,
    'Occupation': customer.occupation,
    'Monthly Income': formatCurrency(customer.monthlyIncome),
    'Branch': branch?.name || 'N/A',
    'Join Date': formatDate(customer.joinDate),
    'Total Savings': formatCurrency(customer.totalSavings),
    'Total Loans': formatCurrency(customer.totalLoans),
    'Credit Score': customer.creditScore,
    'KYC Verified': customer.kycVerified ? 'Yes' : 'No',
    'Status': customer.status
  }];

  const exportColumns = [
    { header: 'Customer ID', dataKey: 'Customer ID' },
    { header: 'Full Name', dataKey: 'Full Name' },
    { header: 'Phone', dataKey: 'Phone' },
    { header: 'Email', dataKey: 'Email' },
    { header: 'Account Type', dataKey: 'Account Type' },
    { header: 'Total Savings', dataKey: 'Total Savings' },
    { header: 'Total Loans', dataKey: 'Total Loans' },
    { header: 'Status', dataKey: 'Status' }
  ];

  return (
    <div className="customer-view" ref={viewRef}>
      <div className="page-header">
        <div>
          <h1>{customer.firstName} {customer.lastName}</h1>
          <p>Customer ID: {customer.customerId}</p>
        </div>
        <div className="header-actions no-print">
          <button
            className="btn btn-warning"
            onClick={() => navigate(`/customers/edit/${customer.id}`)}
          >
            <FiEdit2 /> Edit Customer
          </button>
        </div>
      </div>

      <div className="no-print mb-3">
        <ExportButtons
          data={exportData}
          columns={exportColumns}
          filename={`customer-${customer.customerId}`}
          title={`${customer.firstName} ${customer.lastName} Details`}
          elementRef={viewRef}
        />
      </div>

      <div className="details-grid">
        <div className="card">
          <div className="card-header">
            <h3>
              <FiUser /> Personal Information
            </h3>
          </div>
          <div className="card-body">
            <div className="info-grid">
              <div className="info-item">
                <label>First Name</label>
                <div className="info-value">{customer.firstName}</div>
              </div>
              <div className="info-item">
                <label>Last Name</label>
                <div className="info-value">{customer.lastName}</div>
              </div>
              <div className="info-item">
                <label>Date of Birth</label>
                <div className="info-value">{formatDate(customer.dateOfBirth)}</div>
              </div>
              <div className="info-item">
                <label>Age</label>
                <div className="info-value">{calculateAge(customer.dateOfBirth)} years</div>
              </div>
              <div className="info-item">
                <label>Gender</label>
                <div className="info-value">{customer.gender}</div>
              </div>
              <div className="info-item">
                <label>Status</label>
                <div className="info-value">
                  <span className={`badge badge-${customer.status === 'Active' ? 'success' : 'danger'}`}>
                    {customer.status}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h3>
              <FiPhone /> Contact Information
            </h3>
          </div>
          <div className="card-body">
            <div className="info-grid">
              <div className="info-item">
                <label>
                  <FiPhone /> Phone
                </label>
                <div className="info-value">{customer.phone}</div>
              </div>
              <div className="info-item">
                <label>
                  <FiMail /> Email
                </label>
                <div className="info-value">{customer.email}</div>
              </div>
              <div className="info-item full-width">
                <label>
                  <FiMapPin /> Address
                </label>
                <div className="info-value">{customer.address}</div>
              </div>
              <div className="info-item">
                <label>District</label>
                <div className="info-value">{customer.district}</div>
              </div>
              <div className="info-item">
                <label>Province</label>
                <div className="info-value">{customer.province}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h3>
              <FiCreditCard /> Identification & Account
            </h3>
          </div>
          <div className="card-body">
            <div className="info-grid">
              <div className="info-item">
                <label>Customer ID</label>
                <div className="info-value">{customer.customerId}</div>
              </div>
              <div className="info-item">
                <label>Citizenship No</label>
                <div className="info-value">{customer.citizenshipNo}</div>
              </div>
              <div className="info-item">
                <label>PAN Number</label>
                <div className="info-value">{customer.panNo || 'N/A'}</div>
              </div>
              <div className="info-item">
                <label>Account Type</label>
                <div className="info-value">{customer.accountType}</div>
              </div>
              <div className="info-item">
                <label>Branch</label>
                <div className="info-value">{branch?.name || 'N/A'}</div>
              </div>
              <div className="info-item">
                <label>Join Date</label>
                <div className="info-value">{formatDate(customer.joinDate)}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h3>
              <FiDollarSign /> Financial Information
            </h3>
          </div>
          <div className="card-body">
            <div className="info-grid">
              <div className="info-item">
                <label>Occupation</label>
                <div className="info-value">{customer.occupation}</div>
              </div>
              <div className="info-item">
                <label>Monthly Income</label>
                <div className="info-value">{formatCurrency(customer.monthlyIncome)}</div>
              </div>
              <div className="info-item">
                <label>Credit Score</label>
                <div className="info-value">
                  <span className={`badge ${customer.creditScore >= 700 ? 'badge-success' : customer.creditScore >= 600 ? 'badge-warning' : 'badge-danger'}`}>
                    {customer.creditScore}
                  </span>
                </div>
              </div>
              <div className="info-item">
                <label>KYC Verified</label>
                <div className="info-value">
                  <span className={`badge badge-${customer.kycVerified ? 'success' : 'warning'}`}>
                    {customer.kycVerified ? 'Verified' : 'Pending'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h3>Financial Summary</h3>
        </div>
        <div className="card-body">
          <div className="metrics-grid">
            <div className="metric-card">
              <div className="metric-label">Total Savings</div>
              <div className="metric-value">{formatCurrency(customer.totalSavings)}</div>
            </div>
            <div className="metric-card">
              <div className="metric-label">Total Loans</div>
              <div className="metric-value">{formatCurrency(customer.totalLoans)}</div>
            </div>
            <div className="metric-card">
              <div className="metric-label">Net Position</div>
              <div className="metric-value">
                {formatCurrency(customer.totalSavings - customer.totalLoans)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerView;
