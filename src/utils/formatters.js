// Utility functions for formatting data
export const formatCurrency = (amount) => {
  if (amount === null || amount === undefined) return 'रु 0.00';
  
  const numAmount = typeof amount === 'string' ? parseFloat(amount) : amount;
  
  if (isNaN(numAmount)) return 'रु 0.00';
  
  return new Intl.NumberFormat('ne-NP', {
    style: 'currency',
    currency: 'NPR',
    currencyDisplay: 'symbol',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(numAmount).replace('NPR', 'रु');
};

export const formatNumber = (number) => {
  if (number === null || number === undefined) return '0';
  
  const numValue = typeof number === 'string' ? parseFloat(number) : number;
  
  if (isNaN(numValue)) return '0';
  
  return new Intl.NumberFormat('ne-NP', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  }).format(numValue);
};

export const formatDate = (date, options = {}) => {
  if (!date) return 'N/A';
  
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  if (isNaN(dateObj.getTime())) return 'Invalid Date';
  
  const defaultOptions = {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    ...options
  };
  
  return dateObj.toLocaleDateString('en-GB', defaultOptions);
};

export const formatTime = (date) => {
  if (!date) return 'N/A';
  
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  if (isNaN(dateObj.getTime())) return 'Invalid Time';
  
  return dateObj.toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });
};

export const formatDateTime = (date) => {
  if (!date) return 'N/A';
  
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  if (isNaN(dateObj.getTime())) return 'Invalid DateTime';
  
  return `${formatDate(dateObj)} ${formatTime(dateObj)}`;
};

export const formatPercentage = (value, decimals = 2) => {
  if (value === null || value === undefined) return '0.00%';
  
  const numValue = typeof value === 'string' ? parseFloat(value) : value;
  
  if (isNaN(numValue)) return '0.00%';
  
  return `${numValue.toFixed(decimals)}%`;
};

export const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

export const formatPhoneNumber = (phone) => {
  if (!phone) return 'N/A';
  
  // Nepal phone number formatting
  const cleaned = phone.replace(/\D/g, '');
  
  if (cleaned.length === 10) {
    // Mobile: +977 98X-XXX-XXXX
    if (cleaned.startsWith('98') || cleaned.startsWith('97')) {
      return `+977 ${cleaned.slice(0, 3)}-${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
    }
    // Landline: +977 X-XXXXXXX
    return `+977 ${cleaned.slice(0, 1)}-${cleaned.slice(1)}`;
  }
  
  if (cleaned.length === 13 && cleaned.startsWith('977')) {
    // Full international format
    const local = cleaned.slice(3);
    if (local.startsWith('98') || local.startsWith('97')) {
      return `+977 ${local.slice(0, 3)}-${local.slice(3, 6)}-${local.slice(6)}`;
    }
    return `+977 ${local.slice(0, 1)}-${local.slice(1)}`;
  }
  
  return phone;
};

export const formatNepaliDate = (date) => {
  if (!date) return 'N/A';
  
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  if (isNaN(dateObj.getTime())) return 'Invalid Date';
  
  // Basic Nepali date formatting (BS conversion would require additional library)
  return dateObj.toLocaleDateString('ne-NP');
};

export const formatAccountNumber = (accountNumber) => {
  if (!accountNumber) return 'N/A';
  
  const cleaned = accountNumber.replace(/\D/g, '');
  
  if (cleaned.length >= 8) {
    // Format as XXXX-XXXX-XXXX-XXXX for better readability
    return cleaned.replace(/(\d{4})(?=\d)/g, '$1-');
  }
  
  return accountNumber;
};

export const formatAddress = (address) => {
  if (!address) return 'N/A';
  
  if (typeof address === 'string') return address;
  
  // If address is an object with components
  const parts = [];
  if (address.ward) parts.push(`Ward ${address.ward}`);
  if (address.municipality) parts.push(address.municipality);
  if (address.district) parts.push(address.district);
  if (address.province) parts.push(`Province ${address.province}`);
  
  return parts.length > 0 ? parts.join(', ') : 'N/A';
};

export const truncateText = (text, maxLength = 50) => {
  if (!text) return '';
  
  if (text.length <= maxLength) return text;
  
  return text.substring(0, maxLength) + '...';
};

export const formatStatus = (status) => {
  if (!status) return 'Unknown';
  
  return status.charAt(0).toUpperCase() + status.slice(1).toLowerCase();
};

export const formatDuration = (minutes) => {
  if (!minutes || minutes === 0) return '0 minutes';
  
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  
  if (hours > 0) {
    return `${hours}h ${mins}m`;
  }
  
  return `${mins} minutes`;
};

// Additional Nepal-specific formatters
export const formatNRBCode = (code) => {
  if (!code) return 'N/A';
  
  // Format NRB codes (e.g., B1, B2, etc.)
  return code.toUpperCase();
};

export const formatLoanId = (loanId) => {
  if (!loanId) return 'N/A';
  
  // Format loan ID with prefix
  if (typeof loanId === 'number') {
    return `LN-${loanId.toString().padStart(6, '0')}`;
  }
  
  return loanId;
};

export const formatMemberId = (memberId) => {
  if (!memberId) return 'N/A';
  
  // Format member ID with prefix
  if (typeof memberId === 'number') {
    return `MEM-${memberId.toString().padStart(5, '0')}`;
  }
  
  return memberId;
};