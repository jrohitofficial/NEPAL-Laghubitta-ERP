import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import { FiSave, FiX, FiMapPin } from 'react-icons/fi';
import { branchSchema } from '../../utils/validationSchemas';
import { getBranchById, addBranch, updateBranch } from '../../data/branchesData';
import { generateId } from '../../utils/helpers';
import toast from 'react-hot-toast';
import './BranchForm.css';

const provinces = [
  'Province No. 1',
  'Madhesh Province',
  'Bagmati Province',
  'Gandaki Province',
  'Lumbini Province',
  'Karnali Province',
  'Sudurpashchim Province'
];

const BranchForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [initialValues, setInitialValues] = useState({
    code: '',
    name: '',
    address: '',
    district: '',
    province: '',
    phone: '',
    email: '',
    manager: '',
    establishedDate: '',
    employees: '',
    status: 'Active'
  });

  useEffect(() => {
    if (id) {
      const branch = getBranchById(parseInt(id));
      if (branch) {
        setInitialValues({
          code: branch.code,
          name: branch.name,
          address: branch.address,
          district: branch.district,
          province: branch.province,
          phone: branch.phone,
          email: branch.email,
          manager: branch.manager,
          establishedDate: branch.establishedDate.split('T')[0],
          employees: branch.employees.toString(),
          status: branch.status
        });
      } else {
        toast.error('Branch not found');
        navigate('/branches');
      }
    }
  }, [id, navigate]);

  const handleSubmit = (values, { setSubmitting }) => {
    try {
      const branchData = {
        ...values,
        employees: parseInt(values.employees),
        establishedDate: new Date(values.establishedDate).toISOString()
      };

      if (id) {
        updateBranch(parseInt(id), branchData);
        toast.success('Branch updated successfully');
      } else {
        const newBranch = {
          id: generateId(),
          ...branchData,
          totalCustomers: 0,
          totalSavings: 0,
          totalLoans: 0
        };
        addBranch(newBranch);
        toast.success('Branch created successfully');
      }

      navigate('/branches');
    } catch (error) {
      toast.error('Failed to save branch');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="branch-form">
      <div className="page-header">
        <div>
          <h1>{id ? 'Edit Branch' : 'Add New Branch'}</h1>
          <p>{id ? 'Update branch information' : 'Create a new branch location'}</p>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h3>
            <FiMapPin /> Branch Information
          </h3>
        </div>
        <div className="card-body">
          <Formik
            initialValues={initialValues}
            validationSchema={branchSchema}
            onSubmit={handleSubmit}
            enableReinitialize={true}
          >
            {({ isSubmitting }) => (
              <Form className="form">
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="code" className="form-label required">
                      Branch Code
                    </label>
                    <Field
                      type="text"
                      id="code"
                      name="code"
                      className="form-control"
                      placeholder="e.g., PKR001"
                    />
                    <ErrorMessage name="code" component="div" className="form-error" />
                  </div>

                  <div className="form-group">
                    <label htmlFor="name" className="form-label required">
                      Branch Name
                    </label>
                    <Field
                      type="text"
                      id="name"
                      name="name"
                      className="form-control"
                      placeholder="e.g., Pokhara Main Branch"
                    />
                    <ErrorMessage name="name" component="div" className="form-error" />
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
                    placeholder="Enter complete branch address"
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
                      placeholder="e.g., 061-400427"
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
                      placeholder="e.g., pokhara@nmbmicrofinance.com"
                    />
                    <ErrorMessage name="email" component="div" className="form-error" />
                  </div>
                </div>

                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="manager" className="form-label required">
                      Branch Manager
                    </label>
                    <Field
                      type="text"
                      id="manager"
                      name="manager"
                      className="form-control"
                      placeholder="Manager's full name"
                    />
                    <ErrorMessage name="manager" component="div" className="form-error" />
                  </div>

                  <div className="form-group">
                    <label htmlFor="establishedDate" className="form-label required">
                      Established Date
                    </label>
                    <Field
                      type="date"
                      id="establishedDate"
                      name="establishedDate"
                      className="form-control"
                    />
                    <ErrorMessage name="establishedDate" component="div" className="form-error" />
                  </div>
                </div>

                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="employees" className="form-label required">
                      Number of Employees
                    </label>
                    <Field
                      type="number"
                      id="employees"
                      name="employees"
                      className="form-control"
                      placeholder="e.g., 15"
                      min="1"
                    />
                    <ErrorMessage name="employees" component="div" className="form-error" />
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
                    onClick={() => navigate('/branches')}
                    disabled={isSubmitting}
                  >
                    <FiX /> Cancel
                  </button>
                  <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                    <FiSave /> {isSubmitting ? 'Saving...' : id ? 'Update Branch' : 'Create Branch'}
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

export default BranchForm;
