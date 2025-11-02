import React, { useState } from 'react';
import { useFormik } from 'formik';
import { loginSchema } from '../../utils/validationSchemas';
import toast from 'react-hot-toast';
import { FiUser, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import './Login.css';

const Login = ({ onLogin }) => {
  const [showPassword, setShowPassword] = useState(false);

  const formik = useFormik({
    initialValues: {
      username: 'admin',
      password: 'admin123'
    },
    validationSchema: loginSchema,
    onSubmit: (values) => {
      // Simple authentication simulation
      if (values.username === 'admin' && values.password === 'admin123') {
        const user = {
          name: 'Anand Pandey',
          role: 'System Administrator',
          email: 'admin@nmbmicrofinance.com'
        };
        localStorage.setItem('user', JSON.stringify(user));
        toast.success('Login successful!');
        onLogin();
      } else {
        toast.error('Invalid username or password');
      }
    }
  });

  return (
    <div className="login-container">
      <div className="login-left">
        <div className="login-branding">
          <div className="login-logo">
            <div className="logo-icon-large">CQ</div>
            <h1>Calquix</h1>
            <p>Powered By BisKIRAN</p>
            <p className="client-name" style={{ marginTop: '0.5rem', fontSize: '1rem', color: '#666' }}>ERP System for NMB Microfinance</p>
          </div>
          <div className="login-features">
            <div className="feature-item">
              <div className="feature-icon">✓</div>
              <div>
                <h3>Complete Management</h3>
                <p>Manage branches, customers, savings, loans, and insurance</p>
              </div>
            </div>
            <div className="feature-item">
              <div className="feature-icon">✓</div>
              <div>
                <h3>Real-time Analytics</h3>
                <p>Track performance with comprehensive dashboards and reports</p>
              </div>
            </div>
            <div className="feature-item">
              <div className="feature-icon">✓</div>
              <div>
                <h3>NRB Compliant</h3>
                <p>Meets Nepal Rastra Bank regulations and compliance standards</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="login-right">
        <div className="login-card">
          <div className="login-header">
            <h2>Welcome Back</h2>
            <p>Sign in to access your account</p>
          </div>

          <form onSubmit={formik.handleSubmit}>
            <div className="form-group">
              <label className="form-label" htmlFor="username">
                Username
              </label>
              <div className="input-with-icon">
                <FiUser className="input-icon" />
                <input
                  id="username"
                  name="username"
                  type="text"
                  className={`form-control ${
                    formik.touched.username && formik.errors.username ? 'error' : ''
                  }`}
                  placeholder="Enter your username"
                  {...formik.getFieldProps('username')}
                />
              </div>
              {formik.touched.username && formik.errors.username && (
                <span className="form-error">{formik.errors.username}</span>
              )}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="password">
                Password
              </label>
              <div className="input-with-icon">
                <FiLock className="input-icon" />
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  className={`form-control ${
                    formik.touched.password && formik.errors.password ? 'error' : ''
                  }`}
                  placeholder="Enter your password"
                  {...formik.getFieldProps('password')}
                />
                <button
                  type="button"
                  className="input-icon-right"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
              {formik.touched.password && formik.errors.password && (
                <span className="form-error">{formik.errors.password}</span>
              )}
            </div>

            <div className="form-group">
              <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
                Sign In
              </button>
            </div>

            <div className="login-demo-credentials">
              <p><strong>Demo Credentials:</strong></p>
              <p>Username: <code>admin</code> | Password: <code>admin123</code></p>
            </div>
          </form>

          <div className="login-footer">
            <p>© 2025 NMB Laghubitta Bittiya Sanstha Limited</p>
            <p>Zenex Plaza, Street 3, New Road, Pokhara, Kaski</p>
            <p>Phone: 061-400427 | Email: info@nmbmicrofinance.com</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
