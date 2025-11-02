import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Layout from './components/layout/Layout';
import Login from './pages/Auth/Login';
import Dashboard from './pages/Dashboard/Dashboard';
import BranchList from './pages/Branch/BranchList';
import BranchForm from './pages/Branch/BranchForm';
import BranchView from './pages/Branch/BranchView';
import CustomerList from './pages/Customer/CustomerList';
import CustomerForm from './pages/Customer/CustomerForm';
import CustomerView from './pages/Customer/CustomerView';
import SavingsList from './pages/Savings/SavingsList';
import SavingsForm from './pages/Savings/SavingsForm';
import SavingsView from './pages/Savings/SavingsView';
import LoansList from './pages/Loans/LoansList';
import LoanForm from './pages/Loans/LoanForm';
import LoanView from './pages/Loans/LoanView';
import InsuranceList from './pages/Insurance/InsuranceList';
import InsuranceForm from './pages/Insurance/InsuranceForm';
import InsuranceView from './pages/Insurance/InsuranceView';
import Reports from './pages/Reports/Reports';
import ComplianceList from './pages/Compliance/ComplianceList';
import AuditTrail from './pages/Compliance/AuditTrail';
import NRBReporting from './pages/Compliance/NRBReporting';
import Profile from './pages/Profile/Profile';
import Settings from './pages/Settings/Settings';
import ChartOfAccounts from './pages/Accounting/ChartOfAccounts';
import JournalEntries from './pages/Accounting/JournalEntries';
import TrialBalance from './pages/Accounting/TrialBalance';
import ProfitLoss from './pages/Accounting/ProfitLoss';
import BalanceSheet from './pages/Accounting/BalanceSheet';
import Cashbook from './pages/Accounting/Cashbook';
import Reconciliation from './pages/Accounting/Reconciliation';
import DepositWithdraw from './pages/Teller/DepositWithdraw';
import FundTransfer from './pages/Teller/FundTransfer';
import VoucherManagement from './pages/Teller/VoucherManagement';
import DailyClosing from './pages/Teller/DailyClosing';
import EODProcessing from './pages/Teller/EODProcessing';
import ShareRegister from './pages/Shares/ShareRegister';
import PurchaseRedemption from './pages/Shares/PurchaseRedemption';
import DividendCalculation from './pages/Shares/DividendCalculation';
import BonusAllocation from './pages/Shares/BonusAllocation';
import ShareCertificates from './pages/Shares/ShareCertificates';
import AssetRegister from './pages/Assets/AssetRegister';
import DepreciationSchedule from './pages/Assets/DepreciationSchedule';
import AllocationDisposal from './pages/Assets/AllocationDisposal';
import MaintenanceTracking from './pages/Assets/MaintenanceTracking';
import EmployeeProfile from './pages/HR/EmployeeProfile';
import AttendanceManagement from './pages/HR/AttendanceManagement';
import SalaryProcessing from './pages/HR/SalaryProcessing';
import PFGratuityManagement from './pages/HR/PFGratuityManagement';
import TDSCalculation from './pages/HR/TDSCalculation';
import PayslipGeneration from './pages/HR/PayslipGeneration';

// MIS Analytics Pages
import PerformanceAnalytics from './pages/MIS/PerformanceAnalytics';
import BranchReports from './pages/MIS/BranchReports';
import PARAnalysis from './pages/MIS/PARAnalysis';
import LoanAgingReports from './pages/MIS/LoanAgingReports';
import KPIDashboard from './pages/MIS/KPIDashboard';

// Audit & Risk Pages
import InternalAudit from './pages/Audit/InternalAudit';
import RiskAssessment from './pages/Audit/RiskAssessment';
import ComplianceMonitoring from './pages/Audit/ComplianceMonitoring';
import AuditReports from './pages/Audit/AuditReports';

// User Management pages
import UserAccounts from './pages/UserManagement/UserAccounts';
import RolePermissions from './pages/UserManagement/RolePermissions';
import AccessControl from './pages/UserManagement/AccessControl';
import ActivityLogs from './pages/UserManagement/ActivityLogs';

// Digital Channels imports
import OnlineBanking from './pages/DigitalChannels/OnlineBanking';
import MobileBanking from './pages/DigitalChannels/MobileBanking';
import ATMManagement from './pages/DigitalChannels/ATMManagement';
import ChannelReports from './pages/DigitalChannels/ChannelReports';

// CRM imports
import CustomerProfiles from './pages/CRM/CustomerProfiles';
import LeadManagement from './pages/CRM/LeadManagement';
import CampaignManagement from './pages/CRM/CampaignManagement';
import CustomerAnalytics from './pages/CRM/CustomerAnalytics';

// Document & KYC Components
import DocumentManagement from './pages/Document/DocumentManagement';
import KYCVerification from './pages/Document/KYCVerification';
import DocumentTemplates from './pages/Document/DocumentTemplates';
import DocumentReports from './pages/Document/DocumentReports';

// Project & Budget Components
import ProjectPlanning from './pages/Project/ProjectPlanning';
import BudgetManagement from './pages/Project/BudgetManagement';
import ResourceAllocation from './pages/Project/ResourceAllocation';

// NRB Compliance Components
import NRBReports from './pages/NRBCompliance/NRBReports';
import NRBComplianceMonitoring from './pages/NRBCompliance/ComplianceMonitoring';
import DocumentVerification from './pages/NRBCompliance/DocumentVerification';

// Communication Center Components
import InternalMessaging from './pages/Communication/InternalMessaging';
import SMSEmailScheduler from './pages/Communication/SMSEmailScheduler';
import AutomatedReminders from './pages/Communication/AutomatedReminders';

// Backup & Maintenance Components
import DatabaseBackup from './pages/Maintenance/DatabaseBackup';
import VersionControl from './pages/Maintenance/VersionControl';
import SystemHealthMonitor from './pages/Maintenance/SystemHealthMonitor';

function App() {
  const [isAuthenticated, setIsAuthenticated] = React.useState(
    localStorage.getItem('isAuthenticated') === 'true'
  );

  const handleLogin = () => {
    setIsAuthenticated(true);
    localStorage.setItem('isAuthenticated', 'true');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('user');
  };

  return (
    <Router>
      <Toaster position="top-right" />
      <Routes>
        <Route
          path="/login"
          element={
            isAuthenticated ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <Login onLogin={handleLogin} />
            )
          }
        />
        <Route
          path="/*"
          element={
            isAuthenticated ? (
              <Layout onLogout={handleLogout}>
                <Routes>
                  <Route path="/dashboard" element={<Dashboard />} />
                  
                  {/* Branch Routes */}
                  <Route path="/branches" element={<BranchList />} />
                  <Route path="/branches/new" element={<BranchForm />} />
                  <Route path="/branches/edit/:id" element={<BranchForm />} />
                  <Route path="/branches/view/:id" element={<BranchView />} />
                  
                  {/* Customer Routes */}
                  <Route path="/customers" element={<CustomerList />} />
                  <Route path="/customers/new" element={<CustomerForm />} />
                  <Route path="/customers/edit/:id" element={<CustomerForm />} />
                  <Route path="/customers/view/:id" element={<CustomerView />} />
                  
                  {/* Savings Routes */}
                  <Route path="/savings" element={<SavingsList />} />
                  <Route path="/savings/new" element={<SavingsForm />} />
                  <Route path="/savings/edit/:id" element={<SavingsForm />} />
                  <Route path="/savings/view/:id" element={<SavingsView />} />
                  
                  {/* Loans Routes */}
                  <Route path="/loans" element={<LoansList />} />
                  <Route path="/loans/new" element={<LoanForm />} />
                  <Route path="/loans/edit/:id" element={<LoanForm />} />
                  <Route path="/loans/view/:id" element={<LoanView />} />
                  
                  {/* Insurance Routes */}
                  <Route path="/insurance" element={<InsuranceList />} />
                  <Route path="/insurance/new" element={<InsuranceForm />} />
                  <Route path="/insurance/edit/:id" element={<InsuranceForm />} />
                  <Route path="/insurance/view/:id" element={<InsuranceView />} />
                  
                  {/* Reports Routes */}
                  <Route path="/reports" element={<Reports />} />
                  
                  {/* Accounting & Finance */}
                  <Route path="/accounting/chart-of-accounts" element={<ChartOfAccounts />} />
                  <Route path="/accounting/journals" element={<JournalEntries />} />
                  <Route path="/accounting/trial-balance" element={<TrialBalance />} />
                  <Route path="/accounting/profit-loss" element={<ProfitLoss />} />
                  <Route path="/accounting/balance-sheet" element={<BalanceSheet />} />
                  <Route path="/accounting/cashbook" element={<Cashbook />} />
                  <Route path="/accounting/reconciliation" element={<Reconciliation />} />

                  {/* Teller Operations */}
                  <Route path="/teller/deposit-withdraw" element={<DepositWithdraw />} />
                  <Route path="/teller/fund-transfer" element={<FundTransfer />} />
                  <Route path="/teller/vouchers" element={<VoucherManagement />} />
                  <Route path="/teller/daily-closing" element={<DailyClosing />} />
                  <Route path="/teller/eod-processing" element={<EODProcessing />} />

                  {/* Share Management */}
                  <Route path="/shares/register" element={<ShareRegister />} />
                  <Route path="/shares/transactions" element={<PurchaseRedemption />} />
                  <Route path="/shares/dividends" element={<DividendCalculation />} />
                  <Route path="/shares/bonus" element={<BonusAllocation />} />
                  <Route path="/shares/certificates" element={<ShareCertificates />} />

                  {/* Fixed Assets */}
                  <Route path="/assets/register" element={<AssetRegister />} />
                  <Route path="/assets/depreciation" element={<DepreciationSchedule />} />
                  <Route path="/assets/allocation-disposal" element={<AllocationDisposal />} />
                  <Route path="/assets/maintenance" element={<MaintenanceTracking />} />

                  {/* HR & Payroll */}
                  <Route path="/hr/employees" element={<EmployeeProfile />} />
                  <Route path="/hr/attendance" element={<AttendanceManagement />} />
                  <Route path="/hr/salary" element={<SalaryProcessing />} />
                  <Route path="/hr/pf-gratuity" element={<PFGratuityManagement />} />
            <Route path="/hr/tds" element={<TDSCalculation />} />
            <Route path="/hr/payslips" element={<PayslipGeneration />} />

            {/* MIS Analytics Routes */}
            <Route path="/mis/analytics" element={<PerformanceAnalytics />} />
            <Route path="/mis/branch-reports" element={<BranchReports />} />
            <Route path="/mis/par-analysis" element={<PARAnalysis />} />
            <Route path="/mis/loan-aging" element={<LoanAgingReports />} />
            <Route path="/mis/kpi-dashboard" element={<KPIDashboard />} />

            {/* Audit & Risk Routes */}
            <Route path="/audit/internal-audit" element={<InternalAudit />} />
            <Route path="/audit/risk-assessment" element={<RiskAssessment />} />
            <Route path="/audit/compliance-monitoring" element={<ComplianceMonitoring />} />
            <Route path="/audit/audit-reports" element={<AuditReports />} />

              {/* User Management Routes */}
              <Route path="/user/accounts" element={<UserAccounts />} />
              <Route path="/user/roles" element={<RolePermissions />} />
              <Route path="/user/access-control" element={<AccessControl />} />
              <Route path="/user/activity-logs" element={<ActivityLogs />} />

              {/* Digital Channels Routes */}
              <Route path="/digital/online-banking" element={<OnlineBanking />} />
              <Route path="/digital/mobile-banking" element={<MobileBanking />} />
              <Route path="/digital/atm-management" element={<ATMManagement />} />
              <Route path="/digital/channel-reports" element={<ChannelReports />} />

              {/* CRM Routes */}
              <Route path="/crm/customer-profiles" element={<CustomerProfiles />} />
              <Route path="/crm/lead-management" element={<LeadManagement />} />
              <Route path="/crm/campaign-management" element={<CampaignManagement />} />
              <Route path="/crm/customer-analytics" element={<CustomerAnalytics />} />

          {/* Document & KYC Routes */}
          <Route path="/document/management" element={<DocumentManagement />} />
          <Route path="/document/kyc-verification" element={<KYCVerification />} />
          <Route path="/document/templates" element={<DocumentTemplates />} />
          <Route path="/document/reports" element={<DocumentReports />} />

          {/* Project & Budget Routes */}
          <Route path="/project/planning" element={<ProjectPlanning />} />
          <Route path="/project/budget-management" element={<BudgetManagement />} />
          <Route path="/project/resource-allocation" element={<ResourceAllocation />} />

          {/* NRB Compliance Routes */}
          <Route path="/nrb/reports" element={<NRBReports />} />
          <Route path="/nrb/compliance-monitoring" element={<NRBComplianceMonitoring />} />
          <Route path="/nrb/document-verification" element={<DocumentVerification />} />

          {/* Communication Center Routes */}
          <Route path="/communication/internal-messaging" element={<InternalMessaging />} />
          <Route path="/communication/sms-email-scheduler" element={<SMSEmailScheduler />} />
          <Route path="/communication/automated-reminders" element={<AutomatedReminders />} />

          {/* Backup & Maintenance Routes */}
          <Route path="/maintenance/database-backup" element={<DatabaseBackup />} />
          <Route path="/maintenance/version-control" element={<VersionControl />} />
          <Route path="/maintenance/system-health" element={<SystemHealthMonitor />} />

          {/* Compliance Routes */}
                  <Route path="/compliance" element={<ComplianceList />} />
                  <Route path="/compliance/audit-trail" element={<AuditTrail />} />
                  <Route path="/compliance/nrb-reporting" element={<NRBReporting />} />
                  
                  {/* Profile & Settings Routes */}
                  <Route path="/profile" element={<Profile />} />
                  <Route path="/settings" element={<Settings />} />
                  
                  <Route path="/" element={<Navigate to="/dashboard" replace />} />
                  <Route path="*" element={<Navigate to="/dashboard" replace />} />
                </Routes>
              </Layout>
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
