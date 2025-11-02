import React, { useState, useRef, useMemo } from 'react';
import { FiPlay, FiCheck, FiX, FiClock, FiDatabase, FiRefreshCw } from 'react-icons/fi';
import DataTable from '../../components/common/DataTable';
import ExportButtons from '../../components/common/ExportButtons';
import Modal from '../../components/common/Modal';
import { getEODProcessing, runEODProcess } from '../../data/tellerData';
import { formatDate } from '../../utils/formatters';
import toast from 'react-hot-toast';

const EODProcessing = () => {
  const pageRef = useRef();
  const [eodRecords, setEODRecords] = useState(getEODProcessing());
  const [showProcessModal, setShowProcessModal] = useState(false);
  const [currentProcess, setCurrentProcess] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const columns = useMemo(() => ([
    { key: 'date', label: 'Date', render: (value) => formatDate(value) },
    { key: 'branchCode', label: 'Branch' },
    { key: 'startTime', label: 'Start Time', render: (value) => formatDate(value, 'HH:mm:ss') },
    { key: 'endTime', label: 'End Time', render: (value) => 
      value ? formatDate(value, 'HH:mm:ss') : 'Running...'
    },
    { key: 'status', label: 'Status', render: (value) => (
      <span className={`badge badge-${
        value === 'Completed' ? 'success' : 
        value === 'Processing' ? 'warning' : 'danger'
      }`}>
        {value}
      </span>
    )},
    { key: 'totalTransactions', label: 'Transactions' },
    { key: 'processedBy', label: 'Processed By' },
    { key: 'actions', label: 'Actions', render: (_v, row) => (
      <button
        className="btn btn-sm btn-primary"
        onClick={(e) => { e.stopPropagation(); viewProcessDetails(row); }}
        title="View Details"
      >
        <FiClock /> Details
      </button>
    )}
  ]), []);

  const exportData = eodRecords.map(record => ({
    Date: formatDate(record.date),
    Branch: record.branchCode,
    'Start Time': formatDate(record.startTime, 'HH:mm:ss'),
    'End Time': record.endTime ? formatDate(record.endTime, 'HH:mm:ss') : 'Running',
    Status: record.status,
    'Total Transactions': record.totalTransactions,
    'Total Amount': record.totalAmount,
    'Processed By': record.processedBy,
    Errors: record.errors?.length || 0,
    Warnings: record.warnings?.length || 0
  }));

  const exportColumns = [
    { header: 'Date', dataKey: 'Date' },
    { header: 'Branch', dataKey: 'Branch' },
    { header: 'Start Time', dataKey: 'Start Time' },
    { header: 'End Time', dataKey: 'End Time' },
    { header: 'Status', dataKey: 'Status' },
    { header: 'Total Transactions', dataKey: 'Total Transactions' },
    { header: 'Total Amount', dataKey: 'Total Amount' },
    { header: 'Processed By', dataKey: 'Processed By' },
    { header: 'Errors', dataKey: 'Errors' },
    { header: 'Warnings', dataKey: 'Warnings' }
  ];

  const startEODProcess = () => {
    setIsProcessing(true);
    const process = runEODProcess('BR001');
    setCurrentProcess(process);
    setShowProcessModal(true);

    // Simulate real-time updates
    const interval = setInterval(() => {
      // Update process status
      setCurrentProcess(prev => {
        if (!prev) return prev;
        
        const updatedProcesses = prev.processes.map((p, index) => {
          if (p.status === 'Running') {
            return { ...p, status: 'Success', duration: `${Math.floor(Math.random() * 10) + 1} min` };
          } else if (p.status === 'Pending' && prev.processes[index - 1]?.status === 'Success') {
            return { ...p, status: 'Running', duration: null };
          }
          return p;
        });

        const allCompleted = updatedProcesses.every(p => p.status === 'Success');
        
        return {
          ...prev,
          processes: updatedProcesses,
          status: allCompleted ? 'Completed' : 'Processing',
          endTime: allCompleted ? new Date() : null
        };
      });
      
      // Check if all processes are complete
      if (currentProcess?.status === 'Completed') {
        clearInterval(interval);
        setIsProcessing(false);
        setEODRecords(getEODProcessing());
        toast.success('EOD processing completed successfully!');
      }
    }, 2000);

    // Cleanup interval after 30 seconds
    setTimeout(() => {
      clearInterval(interval);
      setIsProcessing(false);
    }, 30000);
  };

  const viewProcessDetails = (process) => {
    setCurrentProcess(process);
    setShowProcessModal(true);
  };

  const todaysEOD = eodRecords.find(record => 
    formatDate(record.date) === formatDate(new Date())
  );

  const processSteps = [
    { name: 'Transaction Reconciliation', description: 'Reconcile all transactions for the day' },
    { name: 'Cash Position Update', description: 'Update cash positions and balances' },
    { name: 'Interest Calculation', description: 'Calculate interest on savings and loans' },
    { name: 'Penalty Calculation', description: 'Calculate penalties and charges' },
    { name: 'Backup Creation', description: 'Create system backup' },
    { name: 'Report Generation', description: 'Generate daily reports and statements' }
  ];

  return (
    <div className="page" ref={pageRef}>
      <div className="page-header">
        <div>
          <h1>EOD Processing</h1>
          <p>End of Day processing and system maintenance</p>
        </div>
        <ExportButtons 
          data={exportData} 
          columns={exportColumns} 
          filename="eod-processing-log" 
          title="EOD Processing Log"
          elementRef={pageRef} 
        />
      </div>

      {/* EOD Status */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className={`stat-icon ${todaysEOD?.status === 'Completed' ? 'success' : 'warning'}`}>
            {todaysEOD?.status === 'Completed' ? <FiCheck /> : <FiClock />}
          </div>
          <div className="stat-content">
            <h3>{todaysEOD?.status || 'Pending'}</h3>
            <p>Today's EOD Status</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon primary">
            <FiDatabase />
          </div>
          <div className="stat-content">
            <h3>{todaysEOD?.totalTransactions || 0}</h3>
            <p>Transactions Processed</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon info">
            <FiRefreshCw />
          </div>
          <div className="stat-content">
            <h3>{eodRecords.filter(r => r.status === 'Completed').length}</h3>
            <p>Successful EODs</p>
          </div>
        </div>
      </div>

      {/* EOD Process Steps */}
      <div className="card">
        <div className="card-header">
          <h3>EOD Process Steps</h3>
        </div>
        <div className="card-body">
          <div className="process-steps">
            {processSteps.map((step, index) => (
              <div key={index} className="process-step">
                <div className="step-number">{index + 1}</div>
                <div className="step-content">
                  <h4>{step.name}</h4>
                  <p>{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="page-actions">
        {!todaysEOD || todaysEOD.status === 'Failed' ? (
          <button 
            className="btn btn-primary"
            onClick={startEODProcess}
            disabled={isProcessing}
          >
            {isProcessing ? <FiRefreshCw className="spinning" /> : <FiPlay />}
            {isProcessing ? 'Processing...' : 'Start EOD Process'}
          </button>
        ) : todaysEOD.status === 'Completed' ? (
          <div className="alert alert-success">
            <FiCheck />
            EOD processing has been completed for today.
          </div>
        ) : (
          <div className="alert alert-warning">
            <FiClock />
            EOD processing is currently running.
          </div>
        )}
      </div>

      {/* EOD Records Table */}
      <div className="card">
        <div className="card-header">
          <h3>EOD Processing History</h3>
        </div>
        <DataTable data={eodRecords} columns={columns} itemsPerPage={15} />
      </div>

      {/* Process Details Modal */}
      <Modal 
        isOpen={showProcessModal} 
        onClose={() => setShowProcessModal(false)}
        title={`EOD Process - ${currentProcess ? formatDate(currentProcess.date) : ''}`}
      >
        {currentProcess && (
          <div className="process-details">
            <div className="process-header">
              <div className="process-info">
                <p><strong>Branch:</strong> {currentProcess.branchCode}</p>
                <p><strong>Start Time:</strong> {formatDate(currentProcess.startTime, 'HH:mm:ss')}</p>
                {currentProcess.endTime && (
                  <p><strong>End Time:</strong> {formatDate(currentProcess.endTime, 'HH:mm:ss')}</p>
                )}
                <p><strong>Status:</strong> 
                  <span className={`badge badge-${
                    currentProcess.status === 'Completed' ? 'success' : 
                    currentProcess.status === 'Processing' ? 'warning' : 'danger'
                  }`}>
                    {currentProcess.status}
                  </span>
                </p>
              </div>
            </div>

            <div className="process-steps-detail">
              <h4>Process Steps</h4>
              {currentProcess.processes.map((process, index) => (
                <div key={index} className={`process-step-detail ${process.status.toLowerCase()}`}>
                  <div className="step-icon">
                    {process.status === 'Success' ? (
                      <FiCheck className="text-success" />
                    ) : process.status === 'Running' ? (
                      <FiRefreshCw className="text-warning spinning" />
                    ) : process.status === 'Failed' ? (
                      <FiX className="text-danger" />
                    ) : (
                      <FiClock className="text-muted" />
                    )}
                  </div>
                  <div className="step-info">
                    <h5>{process.name}</h5>
                    <p>Status: {process.status}</p>
                    {process.duration && <p>Duration: {process.duration}</p>}
                  </div>
                </div>
              ))}
            </div>

            {currentProcess.errors && currentProcess.errors.length > 0 && (
              <div className="process-errors">
                <h4>Errors</h4>
                {currentProcess.errors.map((error, index) => (
                  <div key={index} className="alert alert-danger">
                    {error}
                  </div>
                ))}
              </div>
            )}

            {currentProcess.warnings && currentProcess.warnings.length > 0 && (
              <div className="process-warnings">
                <h4>Warnings</h4>
                {currentProcess.warnings.map((warning, index) => (
                  <div key={index} className="alert alert-warning">
                    {warning}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
        
        <div className="modal-actions">
          <button className="btn btn-secondary" onClick={() => setShowProcessModal(false)}>
            Close
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default EODProcessing;
