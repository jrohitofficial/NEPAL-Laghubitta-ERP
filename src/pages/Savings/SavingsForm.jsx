import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Formik, Form, Field } from 'formik';
import { savingsSchema } from '../../utils/validationSchemas';
import { getSavingsById, addSavings, updateSavings } from '../../data/savingsData';
import { getCustomers } from '../../data/customersData';
import { getBranches } from '../../data/branchesData';
import { generateId } from '../../utils/helpers';
import toast from 'react-hot-toast';

const SavingsForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [initialValues, setInitialValues] = useState({
    accountNumber: '',
    customerId: '',
    branchId: '',
    accountType: 'Regular Savings',
    balance: '',
    interestRate: '',
    openDate: new Date().toISOString().split('T')[0],
    maturityDate: '',
    nomineeInfo: '',
    status: 'Active'
  });

  const customers = getCustomers();
  const branches = getBranches();

  useEffect(() => {
    if (id) {
      const saving = getSavingsById(parseInt(id));
      if (saving) {
        setInitialValues({
          ...saving,
          openDate: saving.openDate.split('T')[0],
          maturityDate: saving.maturityDate ? saving.maturityDate.split('T')[0] : ''
        });
      } else {
        toast.error('Savings account not found');
        navigate('/savings');
      }
    }
  }, [id, navigate]);

  const accountTypes = [
    { value: 'Regular Savings', label: 'Regular Savings', rate: 4.5 },
    { value: 'Fixed Deposit', label: 'Fixed Deposit', rate: 8.0 },
    { value: 'Recurring Deposit', label: 'Recurring Deposit', rate: 6.5 },
    { value: 'High Yield Savings', label: 'High Yield Savings', rate: 5.5 },
    { value: 'Child Savings', label: 'Child Savings', rate: 7.0 }
  ];

  const handleSubmit = (values, { setSubmitting }) => {
    try {
      if (id) {
        updateSavings(parseInt(id), values);
        toast.success('Savings account updated successfully');
      } else {
        const newSaving = {
          ...values,
          id: generateId(),
          totalDeposits: parseFloat(values.balance) || 0,
          totalWithdrawals: 0,
          interestEarned: 0,
          lastTransactionDate: new Date().toISOString()
        };
        addSavings(newSaving);
        toast.success('Savings account created successfully');
      }
      navigate('/savings');
    } catch (error) {
      toast.error('Failed to save savings account');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="savings-form">
      <div className="page-header">
        <div>
          <h1>{id ? 'Edit Savings Account' : 'New Savings Account'}</h1>
          <p>Fill in the account details below</p>
        </div>
      </div>

      <div className="form-container">
        <Formik
          initialValues={initialValues}
          validationSchema={savingsSchema}
          onSubmit={handleSubmit}
          enableReinitialize={true}
        >
          {({ errors, touched, isSubmitting, values, setFieldValue }) => (
            <Form>
              {/* Account Information Section */}
              <div className="card">
                <div className="card-header">
                  <h3>Account Information</h3>
                </div>
                <div className="card-body">
                  <div className="form-grid">
                    <div className="form-group">
                      <label htmlFor="accountNumber">Account Number *</label>
                      <Field
                        type="text"
                        id="accountNumber"
                        name="accountNumber"
                        className={errors.accountNumber && touched.accountNumber ? 'error' : ''}
                        placeholder="e.g., SA001"
                      />
                      {errors.accountNumber && touched.accountNumber && (
                        <span className="error-message">{errors.accountNumber}</span>
                      )}
                    </div>

                    <div className="form-group">
                      <label htmlFor="customerId">Customer *</label>
                      <Field
                        as="select"
                        id="customerId"
                        name="customerId"
                        className={errors.customerId && touched.customerId ? 'error' : ''}
                      >
                        <option value="">Select Customer</option>
                        {customers.map(customer => (
                          <option key={customer.customerId} value={customer.customerId}>
                            {customer.firstName} {customer.lastName} ({customer.customerId})
                          </option>
                        ))}
                      </Field>
                      {errors.customerId && touched.customerId && (
                        <span className="error-message">{errors.customerId}</span>
                      )}
                    </div>

                    <div className="form-group">
                      <label htmlFor="branchId">Branch *</label>
                      <Field
                        as="select"
                        id="branchId"
                        name="branchId"
                        className={errors.branchId && touched.branchId ? 'error' : ''}
                      >
                        <option value="">Select Branch</option>
                        {branches.map(branch => (
                          <option key={branch.branchId} value={branch.branchId}>
                            {branch.branchName}
                          </option>
                        ))}
                      </Field>
                      {errors.branchId && touched.branchId && (
                        <span className="error-message">{errors.branchId}</span>
                      )}
                    </div>

                    <div className="form-group">
                      <label htmlFor="accountType">Account Type *</label>
                      <Field
                        as="select"
                        id="accountType"
                        name="accountType"
                        className={errors.accountType && touched.accountType ? 'error' : ''}
                        onChange={(e) => {
                          const selectedType = accountTypes.find(t => t.value === e.target.value);
                          setFieldValue('accountType', e.target.value);
                          setFieldValue('interestRate', selectedType?.rate || '');
                        }}
                      >
                        {accountTypes.map(type => (
                          <option key={type.value} value={type.value}>
                            {type.label} ({type.rate}% p.a.)
                          </option>
                        ))}
                      </Field>
                      {errors.accountType && touched.accountType && (
                        <span className="error-message">{errors.accountType}</span>
                      )}
                    </div>

                    <div className="form-group">
                      <label htmlFor="interestRate">Interest Rate (%) *</label>
                      <Field
                        type="number"
                        id="interestRate"
                        name="interestRate"
                        step="0.01"
                        className={errors.interestRate && touched.interestRate ? 'error' : ''}
                        readOnly
                      />
                      {errors.interestRate && touched.interestRate && (
                        <span className="error-message">{errors.interestRate}</span>
                      )}
                    </div>

                    <div className="form-group">
                      <label htmlFor="balance">Initial Balance *</label>
                      <Field
                        type="number"
                        id="balance"
                        name="balance"
                        step="0.01"
                        className={errors.balance && touched.balance ? 'error' : ''}
                        placeholder="e.g., 10000"
                      />
                      {errors.balance && touched.balance && (
                        <span className="error-message">{errors.balance}</span>
                      )}
                    </div>

                    <div className="form-group">
                      <label htmlFor="openDate">Open Date *</label>
                      <Field
                        type="date"
                        id="openDate"
                        name="openDate"
                        className={errors.openDate && touched.openDate ? 'error' : ''}
                      />
                      {errors.openDate && touched.openDate && (
                        <span className="error-message">{errors.openDate}</span>
                      )}
                    </div>

                    {(values.accountType === 'Fixed Deposit' || values.accountType === 'Recurring Deposit') && (
                      <div className="form-group">
                        <label htmlFor="maturityDate">Maturity Date</label>
                        <Field
                          type="date"
                          id="maturityDate"
                          name="maturityDate"
                          className={errors.maturityDate && touched.maturityDate ? 'error' : ''}
                        />
                        {errors.maturityDate && touched.maturityDate && (
                          <span className="error-message">{errors.maturityDate}</span>
                        )}
                      </div>
                    )}

                    <div className="form-group">
                      <label htmlFor="status">Status *</label>
                      <Field
                        as="select"
                        id="status"
                        name="status"
                        className={errors.status && touched.status ? 'error' : ''}
                      >
                        <option value="Active">Active</option>
                        <option value="Closed">Closed</option>
                        <option value="Matured">Matured</option>
                      </Field>
                      {errors.status && touched.status && (
                        <span className="error-message">{errors.status}</span>
                      )}
                    </div>

                    <div className="form-group full-width">
                      <label htmlFor="nomineeInfo">Nominee Information</label>
                      <Field
                        as="textarea"
                        id="nomineeInfo"
                        name="nomineeInfo"
                        rows="3"
                        placeholder="Enter nominee name, relationship, and contact details"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Interest Calculation Info */}
              {values.accountType && values.interestRate && values.balance && (
                <div className="card">
                  <div className="card-header">
                    <h3>Interest Calculation</h3>
                  </div>
                  <div className="card-body">
                    <div className="info-grid">
                      <div className="info-item">
                        <label>Account Type</label>
                        <span>{values.accountType}</span>
                      </div>
                      <div className="info-item">
                        <label>Interest Rate</label>
                        <span>{values.interestRate}% per annum</span>
                      </div>
                      <div className="info-item">
                        <label>Principal Amount</label>
                        <span>रू {parseFloat(values.balance || 0).toLocaleString()}</span>
                      </div>
                      <div className="info-item">
                        <label>Estimated Annual Interest</label>
                        <span>रू {((values.balance * values.interestRate) / 100).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Form Actions */}
              <div className="form-actions">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => navigate('/savings')}
                  disabled={isSubmitting}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Saving...' : (id ? 'Update Account' : 'Create Account')}
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default SavingsForm;
