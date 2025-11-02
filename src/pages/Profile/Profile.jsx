import React, { useState } from 'react';
import { Formik, Form, Field } from 'formik';
import { FiUser, FiMail, FiPhone, FiMapPin, FiLock, FiCamera, FiActivity } from 'react-icons/fi';
import { profileSchema, changePasswordSchema } from '../../utils/validationSchemas';
import toast from 'react-hot-toast';
import './Profile.css';

const Profile = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [userInfo, setUserInfo] = useState({
    name: localStorage.getItem('userName') || 'Admin User',
    email: 'admin@calquix.com',
    phone: '+977 9841234567',
    address: 'Kathmandu, Nepal',
    role: localStorage.getItem('userRole') || 'System Administrator',
    department: 'IT & Operations',
    joinDate: '2023-01-15'
  });

  const recentActivity = [
    { action: 'Logged in to system', timestamp: '2024-10-30 09:15 AM', ip: '192.168.1.100' },
    { action: 'Created new loan application', timestamp: '2024-10-29 03:30 PM', ip: '192.168.1.100' },
    { action: 'Updated customer record', timestamp: '2024-10-29 11:45 AM', ip: '192.168.1.100' },
    { action: 'Generated monthly report', timestamp: '2024-10-28 04:20 PM', ip: '192.168.1.100' },
    { action: 'Approved loan disbursement', timestamp: '2024-10-28 10:30 AM', ip: '192.168.1.100' }
  ];

  const handleProfileUpdate = (values, { setSubmitting }) => {
    setTimeout(() => {
      setUserInfo({ ...userInfo, ...values });
      localStorage.setItem('userName', values.name);
      toast.success('Profile updated successfully');
      setSubmitting(false);
    }, 1000);
  };

  const handlePasswordChange = (values, { setSubmitting, resetForm }) => {
    setTimeout(() => {
      toast.success('Password changed successfully');
      resetForm();
      setSubmitting(false);
    }, 1000);
  };

  return (
    <div className="profile-page">
      <div className="page-header">
        <h1>My Profile</h1>
        <p>Manage your account information and preferences</p>
      </div>

      <div className="profile-layout">
        {/* Profile Card */}
        <div className="profile-card card">
          <div className="profile-avatar">
            <div className="avatar-placeholder">
              <FiUser size={48} />
            </div>
            <button className="avatar-upload-btn" title="Upload photo">
              <FiCamera size={16} />
            </button>
          </div>
          <h2>{userInfo.name}</h2>
          <p className="role">{userInfo.role}</p>
          <div className="profile-stats">
            <div className="stat-item">
              <span className="stat-value">152</span>
              <span className="stat-label">Actions</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">89</span>
              <span className="stat-label">Approvals</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">24</span>
              <span className="stat-label">Reports</span>
            </div>
          </div>
        </div>

        {/* Profile Content */}
        <div className="profile-content">
          {/* Tabs */}
          <div className="tabs">
            <button
              className={`tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
              onClick={() => setActiveTab('profile')}
            >
              <FiUser /> Profile Information
            </button>
            <button
              className={`tab-btn ${activeTab === 'password' ? 'active' : ''}`}
              onClick={() => setActiveTab('password')}
            >
              <FiLock /> Change Password
            </button>
            <button
              className={`tab-btn ${activeTab === 'activity' ? 'active' : ''}`}
              onClick={() => setActiveTab('activity')}
            >
              <FiActivity /> Recent Activity
            </button>
          </div>

          {/* Profile Information Tab */}
          {activeTab === 'profile' && (
            <div className="card tab-content">
              <div className="card-header">
                <h3>Profile Information</h3>
              </div>
              <div className="card-body">
                <Formik
                  initialValues={userInfo}
                  validationSchema={profileSchema}
                  onSubmit={handleProfileUpdate}
                  enableReinitialize
                >
                  {({ errors, touched, isSubmitting }) => (
                    <Form>
                      <div className="form-grid">
                        <div className="form-group">
                          <label htmlFor="name"><FiUser /> Full Name *</label>
                          <Field
                            type="text"
                            id="name"
                            name="name"
                            className={errors.name && touched.name ? 'error' : ''}
                          />
                          {errors.name && touched.name && (
                            <span className="error-message">{errors.name}</span>
                          )}
                        </div>

                        <div className="form-group">
                          <label htmlFor="email"><FiMail /> Email *</label>
                          <Field
                            type="email"
                            id="email"
                            name="email"
                            className={errors.email && touched.email ? 'error' : ''}
                          />
                          {errors.email && touched.email && (
                            <span className="error-message">{errors.email}</span>
                          )}
                        </div>

                        <div className="form-group">
                          <label htmlFor="phone"><FiPhone /> Phone *</label>
                          <Field
                            type="text"
                            id="phone"
                            name="phone"
                            className={errors.phone && touched.phone ? 'error' : ''}
                          />
                          {errors.phone && touched.phone && (
                            <span className="error-message">{errors.phone}</span>
                          )}
                        </div>

                        <div className="form-group">
                          <label htmlFor="department">Department</label>
                          <Field
                            type="text"
                            id="department"
                            name="department"
                            disabled
                          />
                        </div>

                        <div className="form-group full-width">
                          <label htmlFor="address"><FiMapPin /> Address</label>
                          <Field
                            as="textarea"
                            id="address"
                            name="address"
                            rows="3"
                            className={errors.address && touched.address ? 'error' : ''}
                          />
                          {errors.address && touched.address && (
                            <span className="error-message">{errors.address}</span>
                          )}
                        </div>
                      </div>

                      <div className="form-actions">
                        <button
                          type="submit"
                          className="btn btn-primary"
                          disabled={isSubmitting}
                        >
                          {isSubmitting ? 'Updating...' : 'Update Profile'}
                        </button>
                      </div>
                    </Form>
                  )}
                </Formik>
              </div>
            </div>
          )}

          {/* Change Password Tab */}
          {activeTab === 'password' && (
            <div className="card tab-content">
              <div className="card-header">
                <h3>Change Password</h3>
              </div>
              <div className="card-body">
                <Formik
                  initialValues={{
                    currentPassword: '',
                    newPassword: '',
                    confirmPassword: ''
                  }}
                  validationSchema={changePasswordSchema}
                  onSubmit={handlePasswordChange}
                >
                  {({ errors, touched, isSubmitting }) => (
                    <Form>
                      <div className="form-grid">
                        <div className="form-group full-width">
                          <label htmlFor="currentPassword"><FiLock /> Current Password *</label>
                          <Field
                            type="password"
                            id="currentPassword"
                            name="currentPassword"
                            className={errors.currentPassword && touched.currentPassword ? 'error' : ''}
                          />
                          {errors.currentPassword && touched.currentPassword && (
                            <span className="error-message">{errors.currentPassword}</span>
                          )}
                        </div>

                        <div className="form-group">
                          <label htmlFor="newPassword"><FiLock /> New Password *</label>
                          <Field
                            type="password"
                            id="newPassword"
                            name="newPassword"
                            className={errors.newPassword && touched.newPassword ? 'error' : ''}
                          />
                          {errors.newPassword && touched.newPassword && (
                            <span className="error-message">{errors.newPassword}</span>
                          )}
                        </div>

                        <div className="form-group">
                          <label htmlFor="confirmPassword"><FiLock /> Confirm Password *</label>
                          <Field
                            type="password"
                            id="confirmPassword"
                            name="confirmPassword"
                            className={errors.confirmPassword && touched.confirmPassword ? 'error' : ''}
                          />
                          {errors.confirmPassword && touched.confirmPassword && (
                            <span className="error-message">{errors.confirmPassword}</span>
                          )}
                        </div>
                      </div>

                      <div className="password-requirements">
                        <h4>Password Requirements:</h4>
                        <ul>
                          <li>Minimum 8 characters</li>
                          <li>At least one uppercase letter</li>
                          <li>At least one lowercase letter</li>
                          <li>At least one number</li>
                          <li>At least one special character</li>
                        </ul>
                      </div>

                      <div className="form-actions">
                        <button
                          type="submit"
                          className="btn btn-primary"
                          disabled={isSubmitting}
                        >
                          {isSubmitting ? 'Changing...' : 'Change Password'}
                        </button>
                      </div>
                    </Form>
                  )}
                </Formik>
              </div>
            </div>
          )}

          {/* Recent Activity Tab */}
          {activeTab === 'activity' && (
            <div className="card tab-content">
              <div className="card-header">
                <h3>Recent Activity</h3>
              </div>
              <div className="card-body">
                <div className="activity-list">
                  {recentActivity.map((activity, index) => (
                    <div key={index} className="activity-item">
                      <div className="activity-icon">
                        <FiActivity />
                      </div>
                      <div className="activity-details">
                        <p className="activity-action">{activity.action}</p>
                        <p className="activity-meta">
                          {activity.timestamp} • IP: {activity.ip}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
