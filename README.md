# Calquix ERP System
**Powered By BisKIRAN**

A professional, modern, and responsive web-based ERP System designed for NMB Microfinance, in accordance with Nepal Government requirements and compliance standards.

## Features

### Core Modules
- **Dashboard** - Analytics, KPIs, Charts, and Real-time Data Visualization
- **Branch Management** - Branch operations, tracking, and management
- **Customer Management** - Customer profiles, KYC, and relationship management
- **Savings Management** - Savings accounts, transactions, and statements
- **Loans Management** - Loan applications, approvals, disbursements, and collections
- **Insurance Management** - Insurance products and policy management
- **Reports** - Comprehensive reporting with filters and export options
- **Compliance** - NRB compliance, audit trails, and regulatory reporting

### Additional Features
- **User Profile Management** - User profiles and preferences
- **Settings** - System configuration and customization
- **Authentication** - Secure login/logout with role-based access

### Export & Print Features
Every page includes:
- 🖨️ Print functionality
- 👁️ View/Preview options
- 📄 PDF generation and download
- 📊 Excel export
- 🔗 Share capabilities

## Technology Stack

- **Frontend**: React 18 with Vite
- **Routing**: React Router v6
- **Charts**: Recharts & Chart.js
- **Forms**: Formik with Yup validation
- **Notifications**: React Hot Toast
- **PDF Generation**: jsPDF
- **Excel Export**: XLSX
- **Icons**: React Icons

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

4. Preview production build:
```bash
npm run preview
```

## Project Structure

```
src/
├── components/         # Reusable components
│   ├── common/        # Common UI components
│   ├── layout/        # Layout components (Header, Sidebar, Footer)
│   └── charts/        # Chart components
├── pages/             # Page components
│   ├── Dashboard/
│   ├── Branch/
│   ├── Customer/
│   ├── Savings/
│   ├── Loans/
│   ├── Insurance/
│   ├── Reports/
│   ├── Compliance/
│   ├── Profile/
│   └── Settings/
├── data/              # Static data and mock services
├── utils/             # Utility functions
├── styles/            # Global styles
├── hooks/             # Custom React hooks
└── App.jsx            # Main application component
```

## Features Implementation

### Data Export Options
- **Print**: Direct browser printing with formatted layouts
- **PDF**: Generate and download PDF documents
- **Excel**: Export data to Excel spreadsheets
- **Share**: Share via email or link

### Compliance Standards
- Nepal Rastra Bank (NRB) compliance
- Nepal Government requirements
- Audit trail tracking
- Data security and privacy

## License

© 2025 NMB Laghubitta Bittiya Sanstha Limited. All Rights Reserved.

## Contact

- **Address**: Zenex Plaza, Street 3, New Road, Pokhara, Kaski
- **Phone**: 061 400427
- **Email**: info@nmbmicrofinance.com
- **Website**: https://nmbmicrofinance.com/
