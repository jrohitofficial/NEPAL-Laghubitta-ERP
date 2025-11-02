// Communication Center Data - Nepal Microfinance Context
export const messagesData = [
  {
    id: 1,
    senderId: 'U001',
    senderName: 'Ramesh Sharma',
    senderRole: 'Branch Manager',
    receiverId: 'U002',
    receiverName: 'Sita Poudel',
    receiverRole: 'Loan Officer',
    subject: 'Loan Application Review Required',
    message: 'Please review the loan application for Mr. Bishnu Bahadur Thapa (Customer ID: C001234). Amount requested: NPR 500,000 for poultry farming. All documents are uploaded in the system.',
    timestamp: '2024-10-31T09:15:00',
    isRead: false,
    priority: 'High',
    category: 'Loan Processing',
    attachments: ['loan_application_C001234.pdf', 'business_plan.pdf'],
    status: 'Sent'
  },
  {
    id: 2,
    senderId: 'U003',
    senderName: 'Krishna Bhattarai',
    senderRole: 'Credit Manager',
    receiverId: 'U001',
    receiverName: 'Ramesh Sharma',
    receiverRole: 'Branch Manager',
    subject: 'NRB B1 Report Due Tomorrow',
    message: 'Reminder: The monthly NRB B1 report is due tomorrow (November 1st). Please ensure all loan disbursement data is verified and submitted on time to avoid penalties.',
    timestamp: '2024-10-31T14:30:00',
    isRead: true,
    priority: 'High',
    category: 'Compliance',
    attachments: [],
    status: 'Read'
  },
  {
    id: 3,
    senderId: 'U004',
    senderName: 'Maya Gurung',
    senderRole: 'Teller',
    receiverId: 'U005',
    receiverName: 'Arjun Rai',
    receiverRole: 'Operations Manager',
    subject: 'Cash Shortage Alert',
    message: 'Cash shortage of NPR 25,000 in Teller Counter 2. Requesting immediate cash replenishment for smooth operations.',
    timestamp: '2024-10-31T11:45:00',
    isRead: false,
    priority: 'Medium',
    category: 'Operations',
    attachments: ['cash_count_report.pdf'],
    status: 'Sent'
  }
];

export const smsEmailTemplatesData = [
  {
    id: 1,
    templateName: 'Loan Due Reminder',
    templateType: 'SMS',
    category: 'Payment Reminders',
    subject: 'Loan Payment Due',
    content: 'Dear {customerName}, your loan payment of NPR {amount} is due on {dueDate}. Please visit our branch or use digital payment. Contact: {branchPhone}',
    variables: ['customerName', 'amount', 'dueDate', 'branchPhone'],
    isActive: true,
    lastUsed: '2024-10-30T16:30:00',
    usageCount: 245,
    createdBy: 'System Admin',
    createdAt: '2024-01-15T10:00:00'
  },
  {
    id: 2,
    templateName: 'Account Opening Confirmation',
    templateType: 'Email',
    category: 'Account Services',
    subject: 'Welcome to NMB Laghubitta - Account Successfully Opened',
    content: 'Dear {customerName},\n\nWelcome to NMB Laghubitta Bittiya Sanstha! Your savings account has been successfully opened.\n\nAccount Details:\n- Account Number: {accountNumber}\n- Account Type: {accountType}\n- Branch: {branchName}\n\nThank you for choosing us as your financial partner.\n\nBest regards,\nNMB Laghubitta Team',
    variables: ['customerName', 'accountNumber', 'accountType', 'branchName'],
    isActive: true,
    lastUsed: '2024-10-31T09:15:00',
    usageCount: 89,
    createdBy: 'Marketing Team',
    createdAt: '2024-02-01T14:30:00'
  },
  {
    id: 3,
    templateName: 'Loan Approval Notification',
    templateType: 'Both',
    category: 'Loan Services',
    subject: 'Loan Application Approved',
    content: 'Dear {customerName}, congratulations! Your loan application for NPR {loanAmount} has been approved. Please visit {branchName} with original documents for disbursement. Valid until: {validityDate}',
    variables: ['customerName', 'loanAmount', 'branchName', 'validityDate'],
    isActive: true,
    lastUsed: '2024-10-30T13:20:00',
    usageCount: 156,
    createdBy: 'Loan Department',
    createdAt: '2024-01-20T11:00:00'
  }
];

export const scheduledMessagesData = [
  {
    id: 1,
    templateId: 1,
    templateName: 'Loan Due Reminder',
    recipientType: 'Customer Group',
    recipientCount: 45,
    messageType: 'SMS',
    scheduledDate: '2024-11-02T09:00:00',
    status: 'Scheduled',
    createdBy: 'Loan Officer',
    priority: 'High',
    estimatedCost: 67.50, // NPR
    category: 'Payment Reminders'
  },
  {
    id: 2,
    templateId: 2,
    templateName: 'Account Opening Confirmation',
    recipientType: 'Individual',
    recipientCount: 1,
    messageType: 'Email',
    scheduledDate: '2024-11-01T10:30:00',
    status: 'Sent',
    createdBy: 'Branch Manager',
    priority: 'Medium',
    estimatedCost: 0, // Email is free
    category: 'Account Services',
    sentAt: '2024-11-01T10:30:00',
    deliveryStatus: 'Delivered'
  },
  {
    id: 3,
    templateId: 3,
    templateName: 'Loan Approval Notification',
    recipientType: 'Customer Group',
    recipientCount: 12,
    messageType: 'Both',
    scheduledDate: '2024-11-01T15:00:00',
    status: 'Processing',
    createdBy: 'Credit Manager',
    priority: 'High',
    estimatedCost: 18.00, // SMS cost only
    category: 'Loan Services'
  }
];

export const automatedRemindersData = [
  {
    id: 1,
    reminderName: 'Loan Payment Due - 3 Days',
    triggerEvent: 'Loan Due Date',
    triggerCondition: '3 days before',
    messageTemplate: 'Loan Due Reminder',
    messageType: 'SMS',
    isActive: true,
    frequency: 'One Time',
    targetAudience: 'Active Borrowers',
    lastTriggered: '2024-10-30T09:00:00',
    nextTrigger: '2024-11-02T09:00:00',
    totalSent: 1234,
    successRate: 98.5,
    createdBy: 'System Admin',
    createdAt: '2024-01-15T10:00:00'
  },
  {
    id: 2,
    reminderName: 'Savings Account Dormancy Alert',
    triggerEvent: 'Account Inactivity',
    triggerCondition: '90 days of inactivity',
    messageTemplate: 'Account Reactivation',
    messageType: 'Email',
    isActive: true,
    frequency: 'Monthly',
    targetAudience: 'Inactive Savers',
    lastTriggered: '2024-10-28T14:00:00',
    nextTrigger: '2024-11-28T14:00:00',
    totalSent: 456,
    successRate: 87.2,
    createdBy: 'Branch Manager',
    createdAt: '2024-02-10T16:00:00'
  },
  {
    id: 3,
    reminderName: 'Insurance Premium Due',
    triggerEvent: 'Insurance Renewal',
    triggerCondition: '7 days before expiry',
    messageTemplate: 'Insurance Renewal',
    messageType: 'Both',
    isActive: true,
    frequency: 'Annual',
    targetAudience: 'Insurance Customers',
    lastTriggered: '2024-10-25T11:00:00',
    nextTrigger: '2024-11-25T11:00:00',
    totalSent: 289,
    successRate: 94.8,
    createdBy: 'Insurance Officer',
    createdAt: '2024-03-01T13:30:00'
  }
];

export const communicationAnalyticsData = [
  {
    month: 'Jul 2024',
    smssSent: 1245,
    emailsSent: 567,
    deliveryRate: 96.8,
    openRate: 78.4,
    responseRate: 12.3,
    cost: 1867.50
  },
  {
    month: 'Aug 2024',
    smssSent: 1389,
    emailsSent: 623,
    deliveryRate: 97.2,
    openRate: 81.2,
    responseRate: 14.1,
    cost: 2083.50
  },
  {
    month: 'Sep 2024',
    smssSent: 1456,
    emailsSent: 698,
    deliveryRate: 95.9,
    openRate: 79.8,
    responseRate: 13.7,
    cost: 2184.00
  },
  {
    month: 'Oct 2024',
    smssSent: 1623,
    emailsSent: 742,
    deliveryRate: 98.1,
    openRate: 83.6,
    responseRate: 15.2,
    cost: 2434.50
  }
];

// Utility functions for communication data
export const getCommunicationSummary = () => {
  const totalMessages = messagesData.length;
  const unreadMessages = messagesData.filter(msg => !msg.isRead).length;
  const highPriorityMessages = messagesData.filter(msg => msg.priority === 'High').length;
  
  const totalScheduled = scheduledMessagesData.length;
  const activeReminders = automatedRemindersData.filter(reminder => reminder.isActive).length;
  
  const currentMonthAnalytics = communicationAnalyticsData[communicationAnalyticsData.length - 1];
  
  return {
    totalMessages,
    unreadMessages,
    highPriorityMessages,
    totalScheduled,
    activeReminders,
    monthlyDeliveryRate: currentMonthAnalytics.deliveryRate,
    monthlyOpenRate: currentMonthAnalytics.openRate,
    monthlyCost: currentMonthAnalytics.cost
  };
};

export const getMessagesByCategory = () => {
  const categories = {};
  messagesData.forEach(msg => {
    categories[msg.category] = (categories[msg.category] || 0) + 1;
  });
  return Object.entries(categories).map(([name, value]) => ({ name, value }));
};

export const getTemplateUsageStats = () => {
  return smsEmailTemplatesData.map(template => ({
    name: template.templateName,
    sms: template.templateType === 'SMS' || template.templateType === 'Both' ? template.usageCount : 0,
    email: template.templateType === 'Email' || template.templateType === 'Both' ? template.usageCount : 0,
    total: template.usageCount
  }));
};