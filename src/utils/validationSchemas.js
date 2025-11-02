import * as Yup from 'yup';

// Common validation schemas
export const emailValidation = Yup.string()
  .email('Invalid email address')
  .required('Email is required');

export const phoneValidation = Yup.string()
  .matches(/^(\+977)?[0-9]{10}$/, 'Invalid phone number')
  .required('Phone number is required');

export const requiredString = (fieldName) => 
  Yup.string().required(`${fieldName} is required`);

export const requiredNumber = (fieldName) => 
  Yup.number()
    .typeError(`${fieldName} must be a number`)
    .required(`${fieldName} is required`);

export const requiredDate = (fieldName) => 
  Yup.date()
    .typeError(`${fieldName} must be a valid date`)
    .required(`${fieldName} is required`);

// Login validation schema
export const loginSchema = Yup.object({
  username: requiredString('Username'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required')
});

// Branch validation schema
export const branchSchema = Yup.object({
  name: requiredString('Branch name'),
  code: requiredString('Branch code'),
  address: requiredString('Address'),
  district: requiredString('District'),
  province: requiredString('Province'),
  phone: phoneValidation,
  email: emailValidation,
  manager: requiredString('Branch manager'),
  establishedDate: requiredDate('Established date'),
  status: requiredString('Status')
});

// Customer validation schema
export const customerSchema = Yup.object({
  firstName: requiredString('First name'),
  lastName: requiredString('Last name'),
  dateOfBirth: requiredDate('Date of birth'),
  gender: requiredString('Gender'),
  phone: phoneValidation,
  email: emailValidation.nullable(),
  address: requiredString('Address'),
  district: requiredString('District'),
  province: requiredString('Province'),
  citizenshipNo: requiredString('Citizenship number'),
  panNo: Yup.string().nullable(),
  occupation: requiredString('Occupation'),
  monthlyIncome: requiredNumber('Monthly income'),
  branchId: requiredString('Branch'),
  accountType: requiredString('Account type'),
  kycStatus: requiredString('KYC status')
});

// Savings account validation schema
export const savingsSchema = Yup.object({
  accountNumber: requiredString('Account number'),
  customerId: requiredString('Customer'),
  accountType: requiredString('Account type'),
  branchId: requiredString('Branch'),
  openingDate: requiredDate('Opening date'),
  initialDeposit: requiredNumber('Initial deposit')
    .min(0, 'Initial deposit must be positive'),
  interestRate: requiredNumber('Interest rate')
    .min(0, 'Interest rate must be positive')
    .max(100, 'Interest rate cannot exceed 100%'),
  status: requiredString('Status')
});

// Loan validation schema
export const loanSchema = Yup.object({
  loanNumber: requiredString('Loan number'),
  customerId: requiredString('Customer'),
  loanType: requiredString('Loan type'),
  loanAmount: requiredNumber('Loan amount')
    .min(0, 'Loan amount must be positive'),
  interestRate: requiredNumber('Interest rate')
    .min(0, 'Interest rate must be positive')
    .max(100, 'Interest rate cannot exceed 100%'),
  tenure: requiredNumber('Tenure (months)')
    .min(1, 'Tenure must be at least 1 month'),
  purpose: requiredString('Loan purpose'),
  applicationDate: requiredDate('Application date'),
  branchId: requiredString('Branch'),
  status: requiredString('Status')
});

// Insurance validation schema
export const insuranceSchema = Yup.object({
  policyNumber: requiredString('Policy number'),
  customerId: requiredString('Customer'),
  insuranceType: requiredString('Insurance type'),
  provider: requiredString('Insurance provider'),
  coverageAmount: requiredNumber('Coverage amount')
    .min(0, 'Coverage amount must be positive'),
  premium: requiredNumber('Premium amount')
    .min(0, 'Premium must be positive'),
  startDate: requiredDate('Start date'),
  endDate: requiredDate('End date'),
  branchId: requiredString('Branch'),
  status: requiredString('Status')
});

// Profile validation schema
export const profileSchema = Yup.object({
  firstName: requiredString('First name'),
  lastName: requiredString('Last name'),
  email: emailValidation,
  phone: phoneValidation,
  address: Yup.string().nullable(),
  dateOfBirth: Yup.date().nullable()
});

// Change password validation schema
export const changePasswordSchema = Yup.object({
  currentPassword: requiredString('Current password'),
  newPassword: Yup.string()
    .min(8, 'Password must be at least 8 characters')
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/,
      'Password must contain uppercase, lowercase, number and special character'
    )
    .required('New password is required'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('newPassword')], 'Passwords must match')
    .required('Confirm password is required')
});
