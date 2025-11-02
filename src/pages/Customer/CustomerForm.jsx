import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import { FiSave, FiX, FiUser } from 'react-icons/fi';
import { customerSchema } from '../../utils/validationSchemas';
import { getCustomerById, addCustomer, updateCustomer } from '../../data/customersData';
import { getBranches } from '../../data/branchesData';
import { generateId } from '../../utils/helpers';
import toast from 'react-hot-toast';

const provinces = [
  'Province No. 1',
  'Madhesh Province',
  'Bagmati Province',
  'Gandaki Province',
  'Lumbini Province',
  'Karnali Province',
  'Sudurpashchim Province'
];

const CustomerForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [branches] = useState(getBranches());
  const [initialValues, setInitialValues] = useState({
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    gender: '',
    phone: '',
    email: '',
    address: '',
    district: '',
    province: '',
    citizenshipNo: '',
    panNo: '',
    accountType: 'Individual Savings',
    occupation: '',
    monthlyIncome: '',
    branchId: '',
    status: 'Active'
  });

  useEffect(() => {
    if (id) {
      const customer = getCustomerById(parseInt(id));
      if (customer) {
        setInitialValues({
          firstName: customer.firstName,
          lastName: customer.lastName,
          dateOfBirth: customer.dateOfBirth.split('T')[0],
          gender: customer.gender,
          phone: customer.phone,
          email: customer.email,
          address: customer.address,
          district: customer.district,
          province: customer.province,
          citizenshipNo: customer.citizenshipNo,
          panNo: customer.panNo || '',
          accountType: customer.accountType,
          occupation: customer.occupation,
          monthlyIncome: customer.monthlyIncome.toString(),
          branchId: customer.branchId.toString(),
          status: customer.status
        });
      } else {
        toast.error('Customer not found');
        navigate('/customers');
      }
    }
  }, [id, navigate]);

  const handleSubmit = (values, { setSubmitting }) => {
    try {
      const customerData = {
        ...values,
        monthlyIncome: parseFloat(values.monthlyIncome),
        branchId: parseInt(values.branchId),
        dateOfBirth: new Date(values.dateOfBirth).toISOString()
      };

      if (id) {
        updateCustomer(parseInt(id), customerData);
        toast.success('Customer updated successfully');
      } else {
        const newCustomer = {
          id: generateId(),
          customerId: `CUS${generateId()}`,
          ...customerData,
          joinDate: new Date().toISOString(),
          totalSavings: 0,
          totalLoans: 0,
          creditScore: 700,
          kycVerified: false
        };
        addCustomer(newCustomer);
        toast.success('Customer created successfully');
      }

      navigate('/customers');
    } catch (error) {
      toast.error('Failed to save customer');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="customer-form">
      <div className="page-header">
        <div>
          <h1>{id ? 'Edit Customer' : 'Add New Customer'}</h1>
          <p>{id ? 'Update customer information' : 'Register a new customer'}</p>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h3>
            <FiUser /> Customer Information
          </h3>
        </div>
        <div className="card-body">
          <Formik
            initialValues={initialValues}
            validationSchema={customerSchema}
            onSubmit={handleSubmit}
            enableReinitialize={true}
          >
            {({ isSubmitting }) => (
              <Form className="form">
                <h4>Personal Information</h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="firstName" className="form-label required">
                      First Name
                    </label>
                    <Field
                      type="text"
                      id="firstName"
                      name="firstName"
                      className="form-control"
                      placeholder="Enter first name"
                    />
                    <ErrorMessage name="firstName" component="div" className="form-error" />
                  </div>

                  <div className="form-group">
                    <label htmlFor="lastName" className="form-label required">
                      Last Name
                    </label>
                    <Field
                      type="text"
                      id="lastName"
                      name="lastName"
                      className="form-control"
                      placeholder="Enter last name"
                    />
                    <ErrorMessage name="lastName" component="div" className="form-error" />
                  </div>

                  <div className="form-group">
                    <label htmlFor="dateOfBirth" className="form-label required">
                      Date of Birth
                    </label>
                    <Field
                      type="date"
                      id="dateOfBirth"
                      name="dateOfBirth"
                      className="form-control"
                    />
                    <ErrorMessage name="dateOfBirth" component="div" className="form-error" />
                  </div>

                  <div className="form-group">
                    <label htmlFor="gender" className="form-label required">
                      Gender
                    </label>
                    <Field as="select" id="gender" name="gender" className="form-control">
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </Field>
                    <ErrorMessage name="gender" component="div" className="form-error" />
                  </div>
                </div>

                <h4 className="mt-4">Contact Information</h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="phone" className="form-label required">
                      Phone Number
                    </label>
                    <Field
                      type="text"
                      id="phone"
                      name="phone"
                      className="form-control"
                      placeholder="e.g., 9841234567"
                    />
                    <ErrorMessage name="phone" component="div" className="form-error" />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email" className="form-label required">
                      Email Address
                    </label>
                    <Field
                      type="email"
                      id="email"
                      name="email"
                      className="form-control"
                      placeholder="e.g., customer@email.com"
                    />
                    <ErrorMessage name="email" component="div" className="form-error" />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="address" className="form-label required">
                    Full Address
                  </label>
                  <Field
                    as="textarea"
                    id="address"
                    name="address"
                    className="form-control"
                    rows="3"
                    placeholder="Enter complete address"
                  />
                  <ErrorMessage name="address" component="div" className="form-error" />
                </div>

                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="district" className="form-label required">
                      District
                    </label>
                    <Field
                      type="text"
                      id="district"
                      name="district"
                      className="form-control"
                      placeholder="e.g., Kaski"
                    />
                    <ErrorMessage name="district" component="div" className="form-error" />
                  </div>

                  <div className="form-group">
                    <label htmlFor="province" className="form-label required">
                      Province
                    </label>
                    <Field as="select" id="province" name="province" className="form-control">
                      <option value="">Select Province</option>
                      {provinces.map((province) => (
                        <option key={province} value={province}>
                          {province}
                        </option>
                      ))}
                    </Field>
                    <ErrorMessage name="province" component="div" className="form-error" />
                  </div>
                </div>

                <h4 className="mt-4">Identification & Account Details</h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="citizenshipNo" className="form-label required">
                      Citizenship Number
                    </label>
                    <Field
                      type="text"
                      id="citizenshipNo"
                      name="citizenshipNo"
                      className="form-control"
                      placeholder="e.g., 12-01-73-12345"
                    />
                    <ErrorMessage name="citizenshipNo" component="div" className="form-error" />
                  </div>

                  <div className="form-group">
                    <label htmlFor="panNo" className="form-label">
                      PAN Number
                    </label>
                    <Field
                      type="text"
                      id="panNo"
                      name="panNo"
                      className="form-control"
                      placeholder="e.g., 123456789"
                    />
                    <ErrorMessage name="panNo" component="div" className="form-error" />
                  </div>

                  <div className="form-group">
                    <label htmlFor="accountType" className="form-label required">
                      Account Type
                    </label>
                    <Field as="select" id="accountType" name="accountType" className="form-control">
                      <option value="Individual Savings">Individual Savings</option>
                      <option value="Joint Account">Joint Account</option>
                      <option value="Business Account">Business Account</option>
                      <option value="Fixed Deposit">Fixed Deposit</option>
                    </Field>
                    <ErrorMessage name="accountType" component="div" className="form-error" />
                  </div>

                  <div className="form-group">
                    <label htmlFor="branchId" className="form-label required">
                      Branch
                    </label>
                    <Field as="select" id="branchId" name="branchId" className="form-control">
                      <option value="">Select Branch</option>
                      {branches.map((branch) => (
                        <option key={branch.id} value={branch.id}>
                          {branch.name}
                        </option>
                      ))}
                    </Field>
                    <ErrorMessage name="branchId" component="div" className="form-error" />
                  </div>
                </div>

                <h4 className="mt-4">Employment & Financial Information</h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="occupation" className="form-label required">
                      Occupation
                    </label>
                    <Field
                      type="text"
                      id="occupation"
                      name="occupation"
                      className="form-control"
                      placeholder="e.g., Business Owner"
                    />
                    <ErrorMessage name="occupation" component="div" className="form-error" />
                  </div>

                  <div className="form-group">
                    <label htmlFor="monthlyIncome" className="form-label required">
                      Monthly Income (Rs.)
                    </label>
                    <Field
                      type="number"
                      id="monthlyIncome"
                      name="monthlyIncome"
                      className="form-control"
                      placeholder="e.g., 50000"
                      min="0"
                    />
                    <ErrorMessage name="monthlyIncome" component="div" className="form-error" />
                  </div>

                  <div className="form-group">
                    <label htmlFor="status" className="form-label required">
                      Status
                    </label>
                    <Field as="select" id="status" name="status" className="form-control">
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                    </Field>
                    <ErrorMessage name="status" component="div" className="form-error" />
                  </div>
                </div>

                <div className="form-actions">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => navigate('/customers')}
                    disabled={isSubmitting}
                  >
                    <FiX /> Cancel
                  </button>
                  <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                    <FiSave /> {isSubmitting ? 'Saving...' : id ? 'Update Customer' : 'Create Customer'}
                  </button>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </div>
  );
};

export default CustomerForm;
