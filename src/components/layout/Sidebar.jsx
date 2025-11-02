import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  FiHome,
  FiMapPin,
  FiUsers,
  FiDollarSign,
  FiCreditCard,
  FiShield,
  FiFileText,
  FiCheckSquare,
  FiSettings,
  FiBookOpen,
  FiChevronDown,
  FiChevronRight,
  FiTrendingUp,
  FiShare2,
  FiHardDrive,
  FiUserCheck,
  FiBarChart,
  FiAlertTriangle,
  FiLock,
  FiSmartphone,
  FiHeart,
  FiFolder,
  FiTarget,
  FiMessageSquare,
  FiDatabase,
  FiCpu
} from 'react-icons/fi';
import './Sidebar.css';

const Sidebar = ({ isOpen }) => {
  const [expandedMenus, setExpandedMenus] = useState({});

  const toggleMenu = (menuKey) => {
    setExpandedMenus(prev => ({
      ...prev,
      [menuKey]: !prev[menuKey]
    }));
  };

  const menuItems = [
    { path: '/dashboard', icon: FiHome, label: 'Dashboard' },
    { path: '/branches', icon: FiMapPin, label: 'Branches' },
    { path: '/customers', icon: FiUsers, label: 'Customers' },
    { path: '/savings', icon: FiDollarSign, label: 'Savings' },
    { path: '/loans', icon: FiCreditCard, label: 'Loans' },
    { path: '/insurance', icon: FiShield, label: 'Insurance' },
    { path: '/reports', icon: FiFileText, label: 'Reports' },
    {
      key: 'accounting',
      icon: FiBookOpen,
      label: 'Accounting & Finance',
      submenu: [
        { path: '/accounting/chart-of-accounts', label: 'Chart of Accounts' },
        { path: '/accounting/journals', label: 'Journal Entries' },
        { path: '/accounting/trial-balance', label: 'Trial Balance' },
        { path: '/accounting/profit-loss', label: 'Profit & Loss' },
        { path: '/accounting/balance-sheet', label: 'Balance Sheet' },
        { path: '/accounting/cashbook', label: 'Cashbook' },
        { path: '/accounting/reconciliation', label: 'Reconciliation' }
      ]
    },
    {
      key: 'teller',
      icon: FiTrendingUp,
      label: 'Teller Operations',
      submenu: [
        { path: '/teller/deposit-withdraw', label: 'Deposit / Withdraw' },
        { path: '/teller/fund-transfer', label: 'Fund Transfer' },
        { path: '/teller/vouchers', label: 'Voucher Management' },
        { path: '/teller/daily-closing', label: 'Daily Closing' },
        { path: '/teller/eod-processing', label: 'EOD Processing' }
      ]
    },
    {
      key: 'shares',
      icon: FiShare2,
      label: 'Share Management',
      submenu: [
        { path: '/shares/register', label: 'Member Share Register' },
        { path: '/shares/purchase-redemption', label: 'Purchase & Redemption' },
        { path: '/shares/dividend', label: 'Dividend Calculation' },
        { path: '/shares/bonus', label: 'Bonus Share Allocation' },
        { path: '/shares/certificates', label: 'Share Certificates' }
      ]
    },
    {
      key: 'assets',
      icon: FiHardDrive,
      label: 'Fixed Assets',
      submenu: [
        { path: '/assets/register', label: 'Asset Register' },
        { path: '/assets/depreciation', label: 'Depreciation Schedule' },
        { path: '/assets/allocation', label: 'Allocation & Disposal' },
        { path: '/assets/maintenance', label: 'Maintenance Tracking' }
      ]
    },
    {
      key: 'hr',
      icon: FiUserCheck,
      label: 'HR & Payroll',
      submenu: [
        { path: '/hr/employees', label: 'Employee Profile' },
        { path: '/hr/attendance', label: 'Attendance & Leave' },
        { path: '/hr/payroll', label: 'Salary Processing' },
        { path: '/hr/provident-fund', label: 'Provident Fund' },
        { path: '/hr/tax-deduction', label: 'Tax Deduction' },
        { path: '/hr/payslips', label: 'Payslip Generation' }
      ]
    },
    {
      key: 'mis',
      icon: FiBarChart,
      label: 'MIS Analytics',
      submenu: [
        { path: '/mis/performance', label: 'Performance Analytics' },
        { path: '/mis/branch-reports', label: 'Branch Comparative' },
        { path: '/mis/portfolio-risk', label: 'Portfolio at Risk' },
        { path: '/mis/loan-aging', label: 'Loan Aging Analysis' },
        { path: '/mis/kpi-dashboard', label: 'KPI Dashboards' }
      ]
    },
    {
      key: 'documents',
      icon: FiFolder,
      label: 'Document & KYC',
      submenu: [
        { path: '/document/management', label: 'Document Management' },
        { path: '/document/kyc-verification', label: 'KYC Verification' },
        { path: '/document/templates', label: 'Document Templates' },
        { path: '/document/reports', label: 'Document Reports' }
      ]
    },
    {
      key: 'projects',
      icon: FiTarget,
      label: 'Project & Budget',
      submenu: [
        { path: '/project/planning', label: 'Project Planning' },
        { path: '/project/budget-management', label: 'Budget Management' },
        { path: '/project/resource-allocation', label: 'Resource Allocation' }
      ]
    },
    {
      key: 'nrb-compliance',
      icon: FiCheckSquare,
      label: 'NRB Compliance Tools',
      submenu: [
        { path: '/nrb/reports', label: 'NRB Reports' },
        { path: '/nrb/compliance-monitoring', label: 'Compliance Monitoring' },
        { path: '/nrb/document-verification', label: 'Document Verification' }
      ]
    },
    {
      key: 'communication',
      icon: FiMessageSquare,
      label: 'Communication Center',
      submenu: [
        { path: '/communication/internal-messaging', label: 'Internal Messaging' },
        { path: '/communication/sms-email-scheduler', label: 'SMS/Email Scheduler' },
        { path: '/communication/automated-reminders', label: 'Automated Reminders' }
      ]
    },
    {
      key: 'maintenance',
      icon: FiDatabase,
      label: 'Backup & Maintenance',
      submenu: [
        { path: '/maintenance/database-backup', label: 'Database Backup' },
        { path: '/maintenance/version-control', label: 'Version Control' },
        { path: '/maintenance/system-health', label: 'System Health Monitor' }
      ]
    },
    { path: '/compliance', icon: FiAlertTriangle, label: 'General Compliance' },
    { path: '/settings', icon: FiSettings, label: 'Settings' }
  ];

  return (
    <aside className={`sidebar ${isOpen ? 'open' : 'closed'} no-print`}>
      <div className="sidebar-header">
        <div className="sidebar-logo">
          {isOpen ? (
            <div className="logo-full">
              <div className="logo-icon">CQ</div>
              <div className="logo-text">
                <span className="logo-title">Calquix</span>
                <span className="logo-subtitle">Powered By BisKIRAN</span>
              </div>
            </div>
          ) : (
            <div className="logo-compact">CQ</div>
          )}
        </div>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          if (item.submenu) {
            const isExpanded = expandedMenus[item.key];
            return (
              <div key={item.key} className="sidebar-dropdown">
                <div
                  className="sidebar-item dropdown-header"
                  onClick={() => toggleMenu(item.key)}
                  title={!isOpen ? item.label : ''}
                >
                  <item.icon className="sidebar-icon" />
                  {isOpen && (
                    <>
                      <span className="sidebar-label">{item.label}</span>
                      {isExpanded ? (
                        <FiChevronDown className="dropdown-arrow" />
                      ) : (
                        <FiChevronRight className="dropdown-arrow" />
                      )}
                    </>
                  )}
                </div>
                {isOpen && isExpanded && (
                  <div className="sidebar-submenu">
                    {item.submenu.map((subItem) => (
                      <NavLink
                        key={subItem.path}
                        to={subItem.path}
                        className={({ isActive }) =>
                          `sidebar-subitem ${isActive ? 'active' : ''}`
                        }
                      >
                        <span className="sidebar-sublabel">{subItem.label}</span>
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            );
          }

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `sidebar-item ${isActive ? 'active' : ''}`
              }
              title={!isOpen ? item.label : ''}
            >
              <item.icon className="sidebar-icon" />
              {isOpen && <span className="sidebar-label">{item.label}</span>}
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-company-info">
          {isOpen ? (
            <>
              <p className="company-name">NMB Laghubitta</p>
              <p className="company-address">Pokhara, Nepal</p>
            </>
          ) : (
            <div className="company-icon">©</div>
          )}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
