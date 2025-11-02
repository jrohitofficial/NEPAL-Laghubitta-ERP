import React, { useState } from 'react';
import { FiSettings, FiBell, FiShield, FiDatabase, FiGlobe, FiClock, FiCalendar, FiDollarSign } from 'react-icons/fi';
import toast from 'react-hot-toast';
import './Settings.css';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('general');
  
  const [generalSettings, setGeneralSettings] = useState({
    companyName: 'Calquix - NMB Microfinance',
    fiscalYearStart: '2078-04-01',
    currency: 'NPR',
    timezone: 'Asia/Kathmandu',
    dateFormat: 'YYYY-MM-DD',
    language: 'English'
  });

  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    loanApprovalEmail: true,
    customerRegistrationEmail: false,
    smsNotifications: true,
    loanDueSMS: true,
    paymentReceiptSMS: true,
    inAppNotifications: true,
    systemAlerts: true
  });

  const [securitySettings, setSecuritySettings] = useState({
    sessionTimeout: '30',
    passwordExpiry: '90',
    twoFactorAuth: false,
    apiAccess: true,
    loginAttempts: '5'
  });

  const [backupSettings, setBackupSettings] = useState({
    autoBackup: true,
    backupFrequency: 'daily',
    backupTime: '02:00',
    retentionDays: '30'
  });

  const handleSaveSettings = (section) => {
    toast.success(`${section} settings saved successfully`);
  };

  return (
    <div className="settings-page">
      <div className="page-header">
        <h1>System Settings</h1>
        <p>Configure system preferences and security options</p>
      </div>

      <div className="settings-layout">
        {/* Settings Tabs */}
        <div className="settings-sidebar">
          <button
            className={`settings-tab ${activeTab === 'general' ? 'active' : ''}`}
            onClick={() => setActiveTab('general')}
          >
            <FiSettings /> General Settings
          </button>
          <button
            className={`settings-tab ${activeTab === 'notifications' ? 'active' : ''}`}
            onClick={() => setActiveTab('notifications')}
          >
            <FiBell /> Notifications
          </button>
          <button
            className={`settings-tab ${activeTab === 'security' ? 'active' : ''}`}
            onClick={() => setActiveTab('security')}
          >
            <FiShield /> Security
          </button>
          <button
            className={`settings-tab ${activeTab === 'backup' ? 'active' : ''}`}
            onClick={() => setActiveTab('backup')}
          >
            <FiDatabase /> Backup & Restore
          </button>
        </div>

        {/* Settings Content */}
        <div className="settings-content">
          {/* General Settings */}
          {activeTab === 'general' && (
            <div className="card">
              <div className="card-header">
                <h3><FiSettings /> General Settings</h3>
              </div>
              <div className="card-body">
                <div className="form-grid">
                  <div className="form-group full-width">
                    <label>Company Name</label>
                    <input
                      type="text"
                      value={generalSettings.companyName}
                      onChange={(e) => setGeneralSettings({...generalSettings, companyName: e.target.value})}
                    />
                  </div>

                  <div className="form-group">
                    <label><FiCalendar /> Fiscal Year Start (Nepali)</label>
                    <input
                      type="date"
                      value={generalSettings.fiscalYearStart}
                      onChange={(e) => setGeneralSettings({...generalSettings, fiscalYearStart: e.target.value})}
                    />
                    <small className="text-muted">Format: YYYY-MM-DD (e.g., 2078-04-01 for Baisakh 1)</small>
                  </div>

                  <div className="form-group">
                    <label><FiDollarSign /> Currency</label>
                    <select
                      value={generalSettings.currency}
                      onChange={(e) => setGeneralSettings({...generalSettings, currency: e.target.value})}
                    >
                      <option value="NPR">NPR (Nepalese Rupee - रू)</option>
                      <option value="USD">USD ($)</option>
                      <option value="INR">INR (₹)</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label><FiClock /> Timezone</label>
                    <select
                      value={generalSettings.timezone}
                      onChange={(e) => setGeneralSettings({...generalSettings, timezone: e.target.value})}
                    >
                      <option value="Asia/Kathmandu">Asia/Kathmandu (NPT)</option>
                      <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
                      <option value="UTC">UTC</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Date Format</label>
                    <select
                      value={generalSettings.dateFormat}
                      onChange={(e) => setGeneralSettings({...generalSettings, dateFormat: e.target.value})}
                    >
                      <option value="YYYY-MM-DD">YYYY-MM-DD (2024-10-30)</option>
                      <option value="DD/MM/YYYY">DD/MM/YYYY (30/10/2024)</option>
                      <option value="MM/DD/YYYY">MM/DD/YYYY (10/30/2024)</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label><FiGlobe /> Language</label>
                    <select
                      value={generalSettings.language}
                      onChange={(e) => setGeneralSettings({...generalSettings, language: e.target.value})}
                    >
                      <option value="English">English</option>
                      <option value="Nepali">नेपाली (Nepali)</option>
                    </select>
                  </div>
                </div>

                <div className="form-actions">
                  <button className="btn btn-primary" onClick={() => handleSaveSettings('General')}>
                    Save Changes
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Notification Settings */}
          {activeTab === 'notifications' && (
            <div className="card">
              <div className="card-header">
                <h3><FiBell /> Notification Preferences</h3>
              </div>
              <div className="card-body">
                <div className="settings-section">
                  <h4>Email Notifications</h4>
                  <div className="toggle-group">
                    <div className="toggle-item">
                      <label>
                        <input
                          type="checkbox"
                          checked={notificationSettings.emailNotifications}
                          onChange={(e) => setNotificationSettings({...notificationSettings, emailNotifications: e.target.checked})}
                        />
                        Enable Email Notifications
                      </label>
                    </div>
                    <div className="toggle-item sub-item">
                      <label>
                        <input
                          type="checkbox"
                          checked={notificationSettings.loanApprovalEmail}
                          onChange={(e) => setNotificationSettings({...notificationSettings, loanApprovalEmail: e.target.checked})}
                          disabled={!notificationSettings.emailNotifications}
                        />
                        Loan Approval Notifications
                      </label>
                    </div>
                    <div className="toggle-item sub-item">
                      <label>
                        <input
                          type="checkbox"
                          checked={notificationSettings.customerRegistrationEmail}
                          onChange={(e) => setNotificationSettings({...notificationSettings, customerRegistrationEmail: e.target.checked})}
                          disabled={!notificationSettings.emailNotifications}
                        />
                        Customer Registration Notifications
                      </label>
                    </div>
                  </div>
                </div>

                <div className="settings-section">
                  <h4>SMS Notifications</h4>
                  <div className="toggle-group">
                    <div className="toggle-item">
                      <label>
                        <input
                          type="checkbox"
                          checked={notificationSettings.smsNotifications}
                          onChange={(e) => setNotificationSettings({...notificationSettings, smsNotifications: e.target.checked})}
                        />
                        Enable SMS Notifications
                      </label>
                    </div>
                    <div className="toggle-item sub-item">
                      <label>
                        <input
                          type="checkbox"
                          checked={notificationSettings.loanDueSMS}
                          onChange={(e) => setNotificationSettings({...notificationSettings, loanDueSMS: e.target.checked})}
                          disabled={!notificationSettings.smsNotifications}
                        />
                        Loan Due Reminders
                      </label>
                    </div>
                    <div className="toggle-item sub-item">
                      <label>
                        <input
                          type="checkbox"
                          checked={notificationSettings.paymentReceiptSMS}
                          onChange={(e) => setNotificationSettings({...notificationSettings, paymentReceiptSMS: e.target.checked})}
                          disabled={!notificationSettings.smsNotifications}
                        />
                        Payment Receipt Confirmations
                      </label>
                    </div>
                  </div>
                </div>

                <div className="settings-section">
                  <h4>In-App Notifications</h4>
                  <div className="toggle-group">
                    <div className="toggle-item">
                      <label>
                        <input
                          type="checkbox"
                          checked={notificationSettings.inAppNotifications}
                          onChange={(e) => setNotificationSettings({...notificationSettings, inAppNotifications: e.target.checked})}
                        />
                        Enable In-App Notifications
                      </label>
                    </div>
                    <div className="toggle-item sub-item">
                      <label>
                        <input
                          type="checkbox"
                          checked={notificationSettings.systemAlerts}
                          onChange={(e) => setNotificationSettings({...notificationSettings, systemAlerts: e.target.checked})}
                          disabled={!notificationSettings.inAppNotifications}
                        />
                        System Alerts and Warnings
                      </label>
                    </div>
                  </div>
                </div>

                <div className="form-actions">
                  <button className="btn btn-primary" onClick={() => handleSaveSettings('Notification')}>
                    Save Preferences
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Security Settings */}
          {activeTab === 'security' && (
            <div className="card">
              <div className="card-header">
                <h3><FiShield /> Security Settings</h3>
              </div>
              <div className="card-body">
                <div className="form-grid">
                  <div className="form-group">
                    <label>Session Timeout (minutes)</label>
                    <input
                      type="number"
                      value={securitySettings.sessionTimeout}
                      onChange={(e) => setSecuritySettings({...securitySettings, sessionTimeout: e.target.value})}
                      min="5"
                      max="120"
                    />
                    <small className="text-muted">Auto logout after inactivity</small>
                  </div>

                  <div className="form-group">
                    <label>Password Expiry (days)</label>
                    <input
                      type="number"
                      value={securitySettings.passwordExpiry}
                      onChange={(e) => setSecuritySettings({...securitySettings, passwordExpiry: e.target.value})}
                      min="30"
                      max="365"
                    />
                    <small className="text-muted">Force password change after this period</small>
                  </div>

                  <div className="form-group">
                    <label>Max Login Attempts</label>
                    <input
                      type="number"
                      value={securitySettings.loginAttempts}
                      onChange={(e) => setSecuritySettings({...securitySettings, loginAttempts: e.target.value})}
                      min="3"
                      max="10"
                    />
                    <small className="text-muted">Lock account after failed attempts</small>
                  </div>
                </div>

                <div className="settings-section">
                  <h4>Additional Security</h4>
                  <div className="toggle-group">
                    <div className="toggle-item">
                      <label>
                        <input
                          type="checkbox"
                          checked={securitySettings.twoFactorAuth}
                          onChange={(e) => setSecuritySettings({...securitySettings, twoFactorAuth: e.target.checked})}
                        />
                        Enable Two-Factor Authentication (2FA)
                      </label>
                      <small className="text-muted">Require OTP verification for login</small>
                    </div>
                    <div className="toggle-item">
                      <label>
                        <input
                          type="checkbox"
                          checked={securitySettings.apiAccess}
                          onChange={(e) => setSecuritySettings({...securitySettings, apiAccess: e.target.checked})}
                        />
                        Enable API Access
                      </label>
                      <small className="text-muted">Allow third-party integrations</small>
                    </div>
                  </div>
                </div>

                <div className="form-actions">
                  <button className="btn btn-primary" onClick={() => handleSaveSettings('Security')}>
                    Save Security Settings
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Backup Settings */}
          {activeTab === 'backup' && (
            <div className="card">
              <div className="card-header">
                <h3><FiDatabase /> Backup & Restore</h3>
              </div>
              <div className="card-body">
                <div className="settings-section">
                  <h4>Backup Configuration</h4>
                  <div className="toggle-group">
                    <div className="toggle-item">
                      <label>
                        <input
                          type="checkbox"
                          checked={backupSettings.autoBackup}
                          onChange={(e) => setBackupSettings({...backupSettings, autoBackup: e.target.checked})}
                        />
                        Enable Automatic Backup
                      </label>
                    </div>
                  </div>
                </div>

                <div className="form-grid">
                  <div className="form-group">
                    <label>Backup Frequency</label>
                    <select
                      value={backupSettings.backupFrequency}
                      onChange={(e) => setBackupSettings({...backupSettings, backupFrequency: e.target.value})}
                      disabled={!backupSettings.autoBackup}
                    >
                      <option value="daily">Daily</option>
                      <option value="weekly">Weekly</option>
                      <option value="monthly">Monthly</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Backup Time</label>
                    <input
                      type="time"
                      value={backupSettings.backupTime}
                      onChange={(e) => setBackupSettings({...backupSettings, backupTime: e.target.value})}
                      disabled={!backupSettings.autoBackup}
                    />
                  </div>

                  <div className="form-group">
                    <label>Retention Period (days)</label>
                    <input
                      type="number"
                      value={backupSettings.retentionDays}
                      onChange={(e) => setBackupSettings({...backupSettings, retentionDays: e.target.value})}
                      min="7"
                      max="365"
                      disabled={!backupSettings.autoBackup}
                    />
                    <small className="text-muted">Keep backups for this many days</small>
                  </div>
                </div>

                <div className="backup-actions">
                  <button className="btn btn-primary" onClick={() => toast.success('Manual backup initiated')}>
                    <FiDatabase /> Create Backup Now
                  </button>
                  <button className="btn btn-secondary" onClick={() => toast.info('Restore functionality coming soon')}>
                    Restore from Backup
                  </button>
                </div>

                <div className="form-actions">
                  <button className="btn btn-primary" onClick={() => handleSaveSettings('Backup')}>
                    Save Backup Settings
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Settings;
