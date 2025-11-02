// Backup & Maintenance Data - Nepal Microfinance System Context
export const backupSchedulesData = [
  {
    id: 1,
    scheduleName: 'Daily Full Database Backup',
    backupType: 'Full Database',
    frequency: 'Daily',
    scheduleTime: '02:00',
    retention: 30, // days
    isActive: true,
    lastRun: '2024-10-31T02:00:00',
    nextRun: '2024-11-01T02:00:00',
    status: 'Success',
    backupSize: '2.3 GB',
    duration: '45 minutes',
    location: '/backup/daily/db_full_20241031_020000.bak',
    compression: true,
    encryption: true,
    createdBy: 'System Admin',
    createdAt: '2024-01-01T10:00:00'
  },
  {
    id: 2,
    scheduleName: 'Hourly Transaction Log Backup',
    backupType: 'Transaction Log',
    frequency: 'Hourly',
    scheduleTime: 'Every hour',
    retention: 7, // days
    isActive: true,
    lastRun: '2024-10-31T15:00:00',
    nextRun: '2024-10-31T16:00:00',
    status: 'Success',
    backupSize: '156 MB',
    duration: '3 minutes',
    location: '/backup/logs/txlog_20241031_150000.trn',
    compression: true,
    encryption: true,
    createdBy: 'System Admin',
    createdAt: '2024-01-01T10:00:00'
  },
  {
    id: 3,
    scheduleName: 'Weekly NRB Compliance Archive',
    backupType: 'Selective Data',
    frequency: 'Weekly',
    scheduleTime: '23:00',
    retention: 365, // days
    isActive: true,
    lastRun: '2024-10-27T23:00:00',
    nextRun: '2024-11-03T23:00:00',
    status: 'Success',
    backupSize: '890 MB',
    duration: '22 minutes',
    location: '/backup/compliance/nrb_data_20241027_230000.bak',
    compression: true,
    encryption: true,
    createdBy: 'Compliance Officer',
    createdAt: '2024-02-15T14:30:00'
  },
  {
    id: 4,
    scheduleName: 'Monthly Document Archive',
    backupType: 'Document Storage',
    frequency: 'Monthly',
    scheduleTime: '01:00',
    retention: 2555, // 7 years
    isActive: true,
    lastRun: '2024-10-01T01:00:00',
    nextRun: '2024-11-01T01:00:00',
    status: 'Warning',
    backupSize: '15.7 GB',
    duration: '2 hours 15 minutes',
    location: '/backup/documents/doc_archive_202410.zip',
    compression: true,
    encryption: true,
    createdBy: 'Document Manager',
    createdAt: '2024-01-15T16:00:00'
  }
];

export const systemVersionsData = [
  {
    id: 1,
    version: 'v2.4.1',
    releaseDate: '2024-10-25T10:00:00',
    environment: 'Production',
    status: 'Current',
    deployedBy: 'DevOps Team',
    deploymentTime: '2024-10-25T14:30:00',
    rollbackAvailable: false,
    changeLog: [
      'Enhanced NRB B-series report generation',
      'Fixed loan calculation issues in compound interest',
      'Improved customer KYC verification workflow',
      'Updated Nepal Rastra Bank compliance checks'
    ],
    affectedModules: ['Loans', 'NRB Compliance', 'Customer Management'],
    testResults: 'Passed',
    approvedBy: 'IT Manager',
    downloadSize: '45.2 MB'
  },
  {
    id: 2,
    version: 'v2.4.0',
    releaseDate: '2024-10-10T09:00:00',
    environment: 'Production',
    status: 'Previous',
    deployedBy: 'DevOps Team',
    deploymentTime: '2024-10-10T15:45:00',
    rollbackAvailable: true,
    changeLog: [
      'Added automated SMS reminder system',
      'Implemented new share management features',
      'Enhanced financial reporting dashboard',
      'Updated user authentication system'
    ],
    affectedModules: ['Communication', 'Share Management', 'Reports', 'Security'],
    testResults: 'Passed',
    approvedBy: 'IT Manager',
    downloadSize: '42.8 MB'
  },
  {
    id: 3,
    version: 'v2.3.2',
    releaseDate: '2024-09-20T11:00:00',
    environment: 'Staging',
    status: 'Testing',
    deployedBy: 'QA Team',
    deploymentTime: '2024-09-20T16:20:00',
    rollbackAvailable: true,
    changeLog: [
      'Beta AI loan scoring implementation',
      'Enhanced fraud detection algorithms',
      'Improved system performance optimizations'
    ],
    affectedModules: ['AI Services', 'Loan Processing', 'Security'],
    testResults: 'In Progress',
    approvedBy: 'Development Lead',
    downloadSize: '48.1 MB'
  }
];

export const systemHealthData = [
  {
    id: 1,
    component: 'Database Server',
    status: 'Healthy',
    uptime: '99.8%',
    lastCheck: '2024-10-31T15:30:00',
    responseTime: '45ms',
    cpuUsage: 24,
    memoryUsage: 67,
    diskUsage: 78,
    connectionCount: 45,
    alerts: [],
    thresholds: {
      cpuWarning: 70,
      cpuCritical: 85,
      memoryWarning: 80,
      memoryCritical: 90,
      diskWarning: 85,
      diskCritical: 95
    }
  },
  {
    id: 2,
    component: 'Application Server',
    status: 'Warning',
    uptime: '99.2%',
    lastCheck: '2024-10-31T15:30:00',
    responseTime: '120ms',
    cpuUsage: 72,
    memoryUsage: 84,
    diskUsage: 45,
    connectionCount: 156,
    alerts: [
      {
        type: 'Warning',
        message: 'High CPU usage detected',
        timestamp: '2024-10-31T14:45:00'
      },
      {
        type: 'Warning', 
        message: 'Memory usage above threshold',
        timestamp: '2024-10-31T15:12:00'
      }
    ],
    thresholds: {
      cpuWarning: 70,
      cpuCritical: 85,
      memoryWarning: 80,
      memoryCritical: 90,
      diskWarning: 85,
      diskCritical: 95
    }
  },
  {
    id: 3,
    component: 'Web Server',
    status: 'Healthy',
    uptime: '99.9%',
    lastCheck: '2024-10-31T15:30:00',
    responseTime: '89ms',
    cpuUsage: 18,
    memoryUsage: 45,
    diskUsage: 23,
    connectionCount: 234,
    alerts: [],
    thresholds: {
      cpuWarning: 70,
      cpuCritical: 85,
      memoryWarning: 80,
      memoryCritical: 90,
      diskWarning: 85,
      diskCritical: 95
    }
  },
  {
    id: 4,
    component: 'File Storage',
    status: 'Critical',
    uptime: '98.5%',
    lastCheck: '2024-10-31T15:30:00',
    responseTime: '200ms',
    cpuUsage: 35,
    memoryUsage: 56,
    diskUsage: 96,
    connectionCount: 12,
    alerts: [
      {
        type: 'Critical',
        message: 'Disk space critically low (96% used)',
        timestamp: '2024-10-31T13:20:00'
      }
    ],
    thresholds: {
      cpuWarning: 70,
      cpuCritical: 85,
      memoryWarning: 80,
      memoryCritical: 90,
      diskWarning: 85,
      diskCritical: 95
    }
  }
];

export const maintenanceTasksData = [
  {
    id: 1,
    taskName: 'Database Index Optimization',
    taskType: 'Performance',
    priority: 'Medium',
    status: 'Scheduled',
    scheduledDate: '2024-11-01T02:30:00',
    estimatedDuration: '45 minutes',
    description: 'Rebuild and optimize database indexes for improved query performance',
    assignedTo: 'Database Admin',
    createdBy: 'System Admin',
    createdAt: '2024-10-30T10:00:00',
    lastRun: '2024-10-01T02:30:00',
    frequency: 'Monthly'
  },
  {
    id: 2,
    taskName: 'Security Patch Update',
    taskType: 'Security',
    priority: 'High',
    status: 'In Progress',
    scheduledDate: '2024-10-31T20:00:00',
    estimatedDuration: '2 hours',
    description: 'Apply latest security patches to operating system and application frameworks',
    assignedTo: 'Security Team',
    createdBy: 'IT Manager',
    createdAt: '2024-10-29T14:30:00',
    lastRun: '2024-09-30T20:00:00',
    frequency: 'Monthly'
  },
  {
    id: 3,
    taskName: 'Log File Cleanup',
    taskType: 'Maintenance',
    priority: 'Low',
    status: 'Completed',
    scheduledDate: '2024-10-30T01:00:00',
    estimatedDuration: '15 minutes',
    description: 'Archive and cleanup old system log files to free up disk space',
    assignedTo: 'System Admin',
    createdBy: 'System Admin',
    createdAt: '2024-10-25T09:00:00',
    lastRun: '2024-10-30T01:00:00',
    frequency: 'Weekly',
    completedAt: '2024-10-30T01:12:00'
  }
];

export const backupHistoryData = [
  {
    date: '2024-10-31',
    fullBackups: 1,
    logBackups: 24,
    totalSize: '2.5 GB',
    successRate: 100,
    failedJobs: 0
  },
  {
    date: '2024-10-30',
    fullBackups: 1,
    logBackups: 24,
    totalSize: '2.4 GB',
    successRate: 95.8,
    failedJobs: 1
  },
  {
    date: '2024-10-29',
    fullBackups: 1,
    logBackups: 24,
    totalSize: '2.3 GB',
    successRate: 100,
    failedJobs: 0
  },
  {
    date: '2024-10-28',
    fullBackups: 1,
    logBackups: 24,
    totalSize: '2.2 GB',
    successRate: 100,
    failedJobs: 0
  }
];

export const performanceMetricsData = [
  {
    timestamp: '2024-10-31T00:00:00',
    cpuUsage: 25,
    memoryUsage: 65,
    diskIO: 120,
    networkIO: 85,
    activeUsers: 45,
    responseTime: 89
  },
  {
    timestamp: '2024-10-31T06:00:00',
    cpuUsage: 18,
    memoryUsage: 58,
    diskIO: 95,
    networkIO: 67,
    activeUsers: 23,
    responseTime: 67
  },
  {
    timestamp: '2024-10-31T12:00:00',
    cpuUsage: 68,
    memoryUsage: 78,
    diskIO: 180,
    networkIO: 145,
    activeUsers: 89,
    responseTime: 125
  },
  {
    timestamp: '2024-10-31T18:00:00',
    cpuUsage: 45,
    memoryUsage: 72,
    diskIO: 156,
    networkIO: 112,
    activeUsers: 67,
    responseTime: 98
  }
];

// Utility functions for backup and maintenance data
export const getBackupSummary = () => {
  const totalSchedules = backupSchedulesData.length;
  const activeSchedules = backupSchedulesData.filter(schedule => schedule.isActive).length;
  const successfulBackups = backupSchedulesData.filter(schedule => schedule.status === 'Success').length;
  const warningBackups = backupSchedulesData.filter(schedule => schedule.status === 'Warning').length;
  
  const totalSize = backupSchedulesData.reduce((sum, backup) => {
    const size = parseFloat(backup.backupSize.split(' ')[0]);
    const unit = backup.backupSize.split(' ')[1];
    if (unit === 'GB') return sum + (size * 1024);
    return sum + size;
  }, 0);
  
  return {
    totalSchedules,
    activeSchedules,
    successfulBackups,
    warningBackups,
    totalSizeGB: (totalSize / 1024).toFixed(1),
    successRate: ((successfulBackups / totalSchedules) * 100).toFixed(1)
  };
};

export const getSystemHealthSummary = () => {
  const totalComponents = systemHealthData.length;
  const healthyComponents = systemHealthData.filter(comp => comp.status === 'Healthy').length;
  const warningComponents = systemHealthData.filter(comp => comp.status === 'Warning').length;
  const criticalComponents = systemHealthData.filter(comp => comp.status === 'Critical').length;
  
  const avgUptime = systemHealthData.reduce((sum, comp) => sum + parseFloat(comp.uptime), 0) / totalComponents;
  const avgResponseTime = systemHealthData.reduce((sum, comp) => sum + parseFloat(comp.responseTime), 0) / totalComponents;
  
  return {
    totalComponents,
    healthyComponents,
    warningComponents,
    criticalComponents,
    avgUptime: avgUptime.toFixed(1),
    avgResponseTime: Math.round(avgResponseTime)
  };
};

export const getMaintenanceTasksSummary = () => {
  const totalTasks = maintenanceTasksData.length;
  const scheduledTasks = maintenanceTasksData.filter(task => task.status === 'Scheduled').length;
  const inProgressTasks = maintenanceTasksData.filter(task => task.status === 'In Progress').length;
  const completedTasks = maintenanceTasksData.filter(task => task.status === 'Completed').length;
  const highPriorityTasks = maintenanceTasksData.filter(task => task.priority === 'High').length;
  
  return {
    totalTasks,
    scheduledTasks,
    inProgressTasks,
    completedTasks,
    highPriorityTasks
  };
};

export const getVersionControlSummary = () => {
  const totalVersions = systemVersionsData.length;
  const currentVersion = systemVersionsData.find(v => v.status === 'Current')?.version || 'Unknown';
  const rollbackVersions = systemVersionsData.filter(v => v.rollbackAvailable).length;
  const testingVersions = systemVersionsData.filter(v => v.status === 'Testing').length;
  
  return {
    totalVersions,
    currentVersion,
    rollbackVersions,
    testingVersions
  };
};

// Alias for backward compatibility
export const getVersionSummary = getVersionControlSummary;