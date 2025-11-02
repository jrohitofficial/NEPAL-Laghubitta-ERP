import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Formik, Form, Field } from 'formik';
import { insuranceSchema } from '../../utils/validationSchemas';
import { getInsuranceById, addInsurance, updateInsurance } from '../../data/insuranceData';
import { getCustomers } from '../../data/customersData';
import { getBranches } from '../../data/branchesData';
import { generateId } from '../../utils/helpers';
import toast from 'react-hot-toast';

const InsuranceForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [initialValues, setInitialValues] = useState({
    policyNumber: '',
    customerId: '',
    branchId: '',
    insuranceType: 'Life Insurance',
    provider: 'Nepal Life Insurance',
    coverageAmount: '',
    premium: '',
    premiumFrequency: 'Annual',
    startDate: new Date().toISOString().split('T')[0],
    endDate: '',
    beneficiaryName: '',
    beneficiaryRelation: '',
    beneficiaryContact: '',
    nomineeName: '',
    nomineeRelation: '',
    nomineeContact: '',
    status: 'Pending'
  });

  const customers = getCustomers();
  const branches = getBranches();

  useEffect(() => {
    if (id) {
      const policy = getInsuranceById(id);
      if (policy) {
        setInitialValues({
          policyNumber: policy.policyNumber,
          customerId: policy.customerId,
          branchId: policy.branchId,
          insuranceType: policy.insuranceType,
          provider: policy.provider,
          coverageAmount: policy.coverageAmount,
          premium: policy.premium,
          premiumFrequency: policy.premiumFrequency,
          startDate: policy.startDate.split('T')[0],
          endDate: policy.endDate.split('T')[0],
          beneficiaryName: policy.beneficiaryName,
          beneficiaryRelation: policy.beneficiaryRelation,
          beneficiaryContact: policy.beneficiaryContact,
          nomineeName: policy.nomineeName,
          nomineeRelation: policy.nomineeRelation,
          nomineeContact: policy.nomineeContact,
          status: policy.status
        });
      } else {
        toast.error('Insurance policy not found');
        navigate('/insurance');
      }
    }
  }, [id, navigate]);

  const insuranceTypes = [
    { value: 'Life Insurance', label: 'Life Insurance', providers: ['Nepal Life Insurance', 'Asian Life Insurance', 'Jeevan Bikas Life Insurance'] },
    { value: 'Health Insurance', label: 'Health Insurance', providers: ['Nepal Insurance', 'Shikhar Insurance', 'Sagarmatha Insurance'] },
    { value: 'Crop Insurance', label: 'Crop Insurance', providers: ['Agriculture Insurance', 'Nepal Insurance', 'Rastriya Beema'] },
    { value: 'Property Insurance', label: 'Property Insurance', providers: ['IME General Insurance', 'Shikhar Insurance', 'Premier Insurance'] },
    { value: 'Vehicle Insurance', label: 'Vehicle Insurance', providers: ['Shikhar Insurance', 'Prime Insurance', 'Prudential Insurance'] }
  ];

  const handleSubmit = (values, { setSubmitting }) => {
    try {
      const policyData = {
        ...values,
        coverageAmount: parseFloat(values.coverageAmount),
        premium: parseFloat(values.premium)
      };

      if (id) {
        updateInsurance(id, policyData);
        toast.success('Insurance policy updated successfully');
      } else {
        const newPolicy = {
          ...policyData,
          id: generateId(),
          policyNumber: values.policyNumber || `NMB-INS-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 10000)).padStart(4, '0')}`,
          customerName: customers.find(c => c.customerId === values.customerId)?.firstName + ' ' + customers.find(c => c.customerId === values.customerId)?.lastName || 'N/A',
          branchName: branches.find(b => b.branchId === values.branchId)?.branchName || 'N/A',
          claims: []
        };
        addInsurance(newPolicy);
        toast.success('Insurance policy created successfully');
      }
      navigate('/insurance');
    } catch (error) {
      toast.error('Failed to save insurance policy');
      console.error(error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="insurance-form">
      <div className="page-header">
        <div>
          <h1>{id ? 'Edit Insurance Policy' : 'New Insurance Policy'}</h1>
          <p>Fill in the policy details below</p>
        </div>
      </div>

      <div className="form-container">
        <Formik
          initialValues={initialValues}
          validationSchema={insuranceSchema}
          onSubmit={handleSubmit}
          enableReinitialize={true}
        >
          {({ errors, touched, isSubmitting, values, setFieldValue }) => (
            <Form>
              {/* Policy Information Section */}
              <div className="card">
                <div className="card-header">
                  <h3>Policy Information</h3>
                </div>
                <div className="card-body">
                  <div className="form-grid">
                    <div className="form-group">
                      <label htmlFor="policyNumber">Policy Number *</label>
                      <Field
                        type="text"
                        id="policyNumber"
                        name="policyNumber"
                        className={errors.policyNumber && touched.policyNumber ? 'error' : ''}
                        placeholder="e.g., NMB-INS-2024-0001"
                      />
                      {errors.policyNumber && touched.policyNumber && (
                        <span className="error-message">{errors.policyNumber}</span>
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
                      <label htmlFor="insuranceType">Insurance Type *</label>
                      <Field
                        as="select"
                        id="insuranceType"
                        name="insuranceType"
                        className={errors.insuranceType && touched.insuranceType ? 'error' : ''}
                      >
                        {insuranceTypes.map(type => (
                          <option key={type.value} value={type.value}>
                            {type.label}
                          </option>
                        ))}
                      </Field>
                      {errors.insuranceType && touched.insuranceType && (
                        <span className="error-message">{errors.insuranceType}</span>
                      )}
                    </div>

                    <div className="form-group">
                      <label htmlFor="provider">Provider *</label>
                      <Field
                        as="select"
                        id="provider"
                        name="provider"
                        className={errors.provider && touched.provider ? 'error' : ''}
                      >
                        {insuranceTypes
                          .find(t => t.value === values.insuranceType)
                          ?.providers.map(provider => (
                            <option key={provider} value={provider}>
                              {provider}
                            </option>
                          ))}
                      </Field>
                      {errors.provider && touched.provider && (
                        <span className="error-message">{errors.provider}</span>
                      )}
                    </div>

                    <div className="form-group">
                      <label htmlFor="coverageAmount">Coverage Amount (रू) *</label>
                      <Field
                        type="number"
                        id="coverageAmount"
                        name="coverageAmount"
                        step="10000"
                        className={errors.coverageAmount && touched.coverageAmount ? 'error' : ''}
                        placeholder="e.g., 1000000"
                      />
                      {errors.coverageAmount && touched.coverageAmount && (
                        <span className="error-message">{errors.coverageAmount}</span>
                      )}
                    </div>

                    <div className="form-group">
                      <label htmlFor="premium">Premium (रू) *</label>
                      <Field
                        type="number"
                        id="premium"
                        name="premium"
                        step="100"
                        className={errors.premium && touched.premium ? 'error' : ''}
                        placeholder="e.g., 15000"
                      />
                      {errors.premium && touched.premium && (
                        <span className="error-message">{errors.premium}</span>
                      )}
                    </div>

                    <div className="form-group">
                      <label htmlFor="premiumFrequency">Premium Frequency *</label>
                      <Field
                        as="select"
                        id="premiumFrequency"
                        name="premiumFrequency"
                        className={errors.premiumFrequency && touched.premiumFrequency ? 'error' : ''}
                      >
                        <option value="Monthly">Monthly</option>
                        <option value="Quarterly">Quarterly</option>
                        <option value="Semi-Annual">Semi-Annual</option>
                        <option value="Annual">Annual</option>
                      </Field>
                      {errors.premiumFrequency && touched.premiumFrequency && (
                        <span className="error-message">{errors.premiumFrequency}</span>
                      )}
                    </div>

                    <div className="form-group">
                      <label htmlFor="startDate">Start Date *</label>
                      <Field
                        type="date"
                        id="startDate"
                        name="startDate"
                        className={errors.startDate && touched.startDate ? 'error' : ''}
                      />
                      {errors.startDate && touched.startDate && (
                        <span className="error-message">{errors.startDate}</span>
                      )}
                    </div>

                    <div className="form-group">
                      <label htmlFor="endDate">End Date *</label>
                      <Field
                        type="date"
                        id="endDate"
                        name="endDate"
                        className={errors.endDate && touched.endDate ? 'error' : ''}
                      />
                      {errors.endDate && touched.endDate && (
                        <span className="error-message">{errors.endDate}</span>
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
                        <option value="Active">Active</option>
                        <option value="Expired">Expired</option>
                        <option value="Cancelled">Cancelled</option>
                      </Field>
                      {errors.status && touched.status && (
                        <span className="error-message">{errors.status}</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Beneficiary Information Section */}
              <div className="card">
                <div className="card-header">
                  <h3>Beneficiary Information</h3>
                </div>
                <div className="card-body">
                  <div className="form-grid">
                    <div className="form-group">
                      <label htmlFor="beneficiaryName">Beneficiary Name *</label>
                      <Field
                        type="text"
                        id="beneficiaryName"
                        name="beneficiaryName"
                        className={errors.beneficiaryName && touched.beneficiaryName ? 'error' : ''}
                        placeholder="Full name"
                      />
                      {errors.beneficiaryName && touched.beneficiaryName && (
                        <span className="error-message">{errors.beneficiaryName}</span>
                      )}
                    </div>

                    <div className="form-group">
                      <label htmlFor="beneficiaryRelation">Relation *</label>
                      <Field
                        type="text"
                        id="beneficiaryRelation"
                        name="beneficiaryRelation"
                        className={errors.beneficiaryRelation && touched.beneficiaryRelation ? 'error' : ''}
                        placeholder="e.g., Spouse, Child"
                      />
                      {errors.beneficiaryRelation && touched.beneficiaryRelation && (
                        <span className="error-message">{errors.beneficiaryRelation}</span>
                      )}
                    </div>

                    <div className="form-group">
                      <label htmlFor="beneficiaryContact">Contact *</label>
                      <Field
                        type="text"
                        id="beneficiaryContact"
                        name="beneficiaryContact"
                        className={errors.beneficiaryContact && touched.beneficiaryContact ? 'error' : ''}
                        placeholder="Phone number"
                      />
                      {errors.beneficiaryContact && touched.beneficiaryContact && (
                        <span className="error-message">{errors.beneficiaryContact}</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Nominee Information Section */}
              <div className="card">
                <div className="card-header">
                  <h3>Nominee Information (Optional)</h3>
                </div>
                <div className="card-body">
                  <div className="form-grid">
                    <div className="form-group">
                      <label htmlFor="nomineeName">Nominee Name</label>
                      <Field
                        type="text"
                        id="nomineeName"
                        name="nomineeName"
                        placeholder="Full name"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="nomineeRelation">Relation</label>
                      <Field
                        type="text"
                        id="nomineeRelation"
                        name="nomineeRelation"
                        placeholder="e.g., Parent, Sibling"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="nomineeContact">Contact</label>
                      <Field
                        type="text"
                        id="nomineeContact"
                        name="nomineeContact"
                        placeholder="Phone number"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Form Actions */}
              <div className="form-actions">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => navigate('/insurance')}
                  disabled={isSubmitting}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Saving...' : (id ? 'Update Policy' : 'Create Policy')}
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default InsuranceForm;
