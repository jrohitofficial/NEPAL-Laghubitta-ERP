import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Formik, Form, Field } from 'formik';
import { loanSchema } from '../../utils/validationSchemas';
import { getLoanById, addLoan, updateLoan } from '../../data/loansData';
import { getCustomers } from '../../data/customersData';
import { getBranches } from '../../data/branchesData';
import { generateId } from '../../utils/helpers';
import toast from 'react-hot-toast';

const LoansForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [initialValues, setInitialValues] = useState({
    loanNumber: '',
    customerId: '',
    branchId: '',
    loanType: 'Personal Loan',
    loanAmount: '',
    interestRate: '18.0',
    tenure: '12',
    disbursementDate: new Date().toISOString().split('T')[0],
    collateral: '',
    guarantorName: '',
    guarantorPhone: '',
    purpose: '',
    status: 'Pending'
  });

  const [emiCalculation, setEmiCalculation] = useState(null);
  const customers = getCustomers();
  const branches = getBranches();

  useEffect(() => {
    if (id) {
      const loan = getLoanById(id);
      if (loan) {
        setInitialValues({
          loanNumber: loan.loanNumber,
          customerId: loan.customerId,
          branchId: loan.branchId,
          loanType: loan.loanType,
          loanAmount: loan.loanAmount,
          interestRate: loan.interestRate,
          tenure: loan.tenure,
          disbursementDate: loan.disbursementDate.split('T')[0],
          collateral: loan.collateral,
          guarantorName: loan.guarantorName,
          guarantorPhone: loan.guarantorPhone,
          purpose: loan.purpose,
          status: loan.status
        });
      } else {
        toast.error('Loan not found');
        navigate('/loans');
      }
    }
  }, [id, navigate]);

  const loanTypes = [
    { value: 'Personal Loan', label: 'Personal Loan', rate: 18.0, maxTenure: 12 },
    { value: 'Business Loan', label: 'Business Loan', rate: 15.0, maxTenure: 36 },
    { value: 'Agriculture Loan', label: 'Agriculture Loan', rate: 12.0, maxTenure: 24 },
    { value: 'Home Loan', label: 'Home Loan', rate: 13.0, maxTenure: 60 },
    { value: 'Vehicle Loan', label: 'Vehicle Loan', rate: 14.5, maxTenure: 48 },
    { value: 'Education Loan', label: 'Education Loan', rate: 10.5, maxTenure: 48 }
  ];

  const calculateEMI = (principal, rate, tenure) => {
    const P = parseFloat(principal);
    const R = parseFloat(rate) / 12 / 100;
    const N = parseInt(tenure);
    
    if (P && R && N) {
      const emi = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);
      const totalAmount = emi * N;
      const totalInterest = totalAmount - P;
      
      setEmiCalculation({
        emi: emi.toFixed(2),
        totalAmount: totalAmount.toFixed(2),
        totalInterest: totalInterest.toFixed(2)
      });
    } else {
      setEmiCalculation(null);
    }
  };

  const handleSubmit = (values, { setSubmitting }) => {
    try {
      const loanData = {
        ...values,
        loanAmount: parseFloat(values.loanAmount),
        interestRate: parseFloat(values.interestRate),
        tenure: parseInt(values.tenure),
        monthlyEMI: emiCalculation ? parseFloat(emiCalculation.emi) : 0,
        applicationDate: new Date().toISOString()
      };

      if (id) {
        updateLoan(id, loanData);
        toast.success('Loan updated successfully');
      } else {
        const newLoan = {
          ...loanData,
          id: generateId(),
          loanNumber: values.loanNumber || `NMB-LOAN-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 10000)).padStart(4, '0')}`,
          principalPaid: 0,
          interestPaid: 0,
          principalOutstanding: parseFloat(values.loanAmount),
          totalPayable: emiCalculation ? parseFloat(emiCalculation.totalAmount) : 0,
          emiPaid: 0,
          emiRemaining: parseInt(values.tenure),
          lastPaymentDate: null,
          nextEmiDate: null,
          creditScore: 700,
          customerName: customers.find(c => c.customerId === values.customerId)?.firstName + ' ' + customers.find(c => c.customerId === values.customerId)?.lastName || 'N/A',
          branchName: branches.find(b => b.branchId === values.branchId)?.branchName || 'N/A'
        };
        addLoan(newLoan);
        toast.success('Loan application submitted successfully');
      }
      navigate('/loans');
    } catch (error) {
      toast.error('Failed to save loan');
      console.error(error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="loan-form">
      <div className="page-header">
        <div>
          <h1>{id ? 'Edit Loan Application' : 'New Loan Application'}</h1>
          <p>Fill in the loan details below</p>
        </div>
      </div>

      <div className="form-container">
        <Formik
          initialValues={initialValues}
          validationSchema={loanSchema}
          onSubmit={handleSubmit}
          enableReinitialize={true}
        >
          {({ errors, touched, isSubmitting, values, setFieldValue }) => {
            useEffect(() => {
              if (values.loanAmount && values.interestRate && values.tenure) {
                calculateEMI(values.loanAmount, values.interestRate, values.tenure);
              }
            }, [values.loanAmount, values.interestRate, values.tenure]);

            return (
              <Form>
                {/* Loan Information Section */}
                <div className="card">
                  <div className="card-header">
                    <h3>Loan Information</h3>
                  </div>
                  <div className="card-body">
                    <div className="form-grid">
                      <div className="form-group">
                        <label htmlFor="loanNumber">Loan Number *</label>
                        <Field
                          type="text"
                          id="loanNumber"
                          name="loanNumber"
                          className={errors.loanNumber && touched.loanNumber ? 'error' : ''}
                          placeholder="e.g., NMB-LOAN-2024-0001"
                        />
                        {errors.loanNumber && touched.loanNumber && (
                          <span className="error-message">{errors.loanNumber}</span>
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
                        <label htmlFor="loanType">Loan Type *</label>
                        <Field
                          as="select"
                          id="loanType"
                          name="loanType"
                          className={errors.loanType && touched.loanType ? 'error' : ''}
                          onChange={(e) => {
                            const selectedType = loanTypes.find(t => t.value === e.target.value);
                            setFieldValue('loanType', e.target.value);
                            setFieldValue('interestRate', selectedType?.rate || '');
                          }}
                        >
                          {loanTypes.map(type => (
                            <option key={type.value} value={type.value}>
                              {type.label} ({type.rate}% p.a.)
                            </option>
                          ))}
                        </Field>
                        {errors.loanType && touched.loanType && (
                          <span className="error-message">{errors.loanType}</span>
                        )}
                      </div>

                      <div className="form-group">
                        <label htmlFor="loanAmount">Loan Amount (रू) *</label>
                        <Field
                          type="number"
                          id="loanAmount"
                          name="loanAmount"
                          step="1000"
                          className={errors.loanAmount && touched.loanAmount ? 'error' : ''}
                          placeholder="e.g., 500000"
                        />
                        {errors.loanAmount && touched.loanAmount && (
                          <span className="error-message">{errors.loanAmount}</span>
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
                        />
                        {errors.interestRate && touched.interestRate && (
                          <span className="error-message">{errors.interestRate}</span>
                        )}
                      </div>

                      <div className="form-group">
                        <label htmlFor="tenure">Tenure (Months) *</label>
                        <Field
                          type="number"
                          id="tenure"
                          name="tenure"
                          className={errors.tenure && touched.tenure ? 'error' : ''}
                          placeholder="e.g., 36"
                        />
                        {errors.tenure && touched.tenure && (
                          <span className="error-message">{errors.tenure}</span>
                        )}
                      </div>

                      <div className="form-group">
                        <label htmlFor="disbursementDate">Disbursement Date *</label>
                        <Field
                          type="date"
                          id="disbursementDate"
                          name="disbursementDate"
                          className={errors.disbursementDate && touched.disbursementDate ? 'error' : ''}
                        />
                        {errors.disbursementDate && touched.disbursementDate && (
                          <span className="error-message">{errors.disbursementDate}</span>
                        )}
                      </div>

                      <div className="form-group">
                        <label htmlFor="status">Status *</label>
                        <Field
                          as="select"
                          id="status"
                          name="status"
                          className={errors.status && touched.status ? 'error' : ''}
                        >
                          <option value="Pending">Pending</option>
                          <option value="Under Review">Under Review</option>
                          <option value="Approved">Approved</option>
                          <option value="Disbursed">Disbursed</option>
                          <option value="Active">Active</option>
                          <option value="Closed">Closed</option>
                          <option value="Rejected">Rejected</option>
                        </Field>
                        {errors.status && touched.status && (
                          <span className="error-message">{errors.status}</span>
                        )}
                      </div>

                      <div className="form-group full-width">
                        <label htmlFor="purpose">Purpose *</label>
                        <Field
                          as="textarea"
                          id="purpose"
                          name="purpose"
                          rows="3"
                          className={errors.purpose && touched.purpose ? 'error' : ''}
                          placeholder="Describe the purpose of the loan"
                        />
                        {errors.purpose && touched.purpose && (
                          <span className="error-message">{errors.purpose}</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Collateral & Guarantor Section */}
                <div className="card">
                  <div className="card-header">
                    <h3>Collateral & Guarantor Information</h3>
                  </div>
                  <div className="card-body">
                    <div className="form-grid">
                      <div className="form-group">
                        <label htmlFor="collateral">Collateral *</label>
                        <Field
                          type="text"
                          id="collateral"
                          name="collateral"
                          className={errors.collateral && touched.collateral ? 'error' : ''}
                          placeholder="e.g., Land, Vehicle, Gold"
                        />
                        {errors.collateral && touched.collateral && (
                          <span className="error-message">{errors.collateral}</span>
                        )}
                      </div>

                      <div className="form-group">
                        <label htmlFor="guarantorName">Guarantor Name *</label>
                        <Field
                          type="text"
                          id="guarantorName"
                          name="guarantorName"
                          className={errors.guarantorName && touched.guarantorName ? 'error' : ''}
                          placeholder="Full name"
                        />
                        {errors.guarantorName && touched.guarantorName && (
                          <span className="error-message">{errors.guarantorName}</span>
                        )}
                      </div>

                      <div className="form-group">
                        <label htmlFor="guarantorPhone">Guarantor Contact *</label>
                        <Field
                          type="text"
                          id="guarantorPhone"
                          name="guarantorPhone"
                          className={errors.guarantorPhone && touched.guarantorPhone ? 'error' : ''}
                          placeholder="Phone number"
                        />
                        {errors.guarantorPhone && touched.guarantorPhone && (
                          <span className="error-message">{errors.guarantorPhone}</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* EMI Calculation */}
                {emiCalculation && (
                  <div className="card">
                    <div className="card-header">
                      <h3>EMI Calculation</h3>
                    </div>
                    <div className="card-body">
                      <div className="info-grid">
                        <div className="info-item">
                          <label>Monthly EMI</label>
                          <span className="amount">रू {parseFloat(emiCalculation.emi).toLocaleString()}</span>
                        </div>
                        <div className="info-item">
                          <label>Total Interest</label>
                          <span className="amount">रू {parseFloat(emiCalculation.totalInterest).toLocaleString()}</span>
                        </div>
                        <div className="info-item">
                          <label>Total Amount Payable</label>
                          <span className="amount">रू {parseFloat(emiCalculation.totalAmount).toLocaleString()}</span>
                        </div>
                        <div className="info-item">
                          <label>Loan Tenure</label>
                          <span>{values.tenure} months ({(values.tenure / 12).toFixed(1)} years)</span>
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
                    onClick={() => navigate('/loans')}
                    disabled={isSubmitting}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Saving...' : (id ? 'Update Loan' : 'Submit Application')}
                  </button>
                </div>
              </Form>
            );
          }}
        </Formik>
      </div>
    </div>
  );
};

export default LoansForm;
