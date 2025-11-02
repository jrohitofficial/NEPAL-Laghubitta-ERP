import React, { useState, useRef, useMemo } from 'react';
import { FiCalendar, FiClock, FiCheck, FiX, FiPlus, FiEye, FiTrendingUp, FiUsers, FiAlertCircle, FiMapPin } from 'react-icons/fi';
import DataTable from '../../components/common/DataTable';
import ExportButtons from '../../components/common/ExportButtons';
import Modal from '../../components/common/Modal';
import { 
  getAttendanceRecords, 
  getEmployees,
  addAttendanceRecord,
  updateAttendanceRecord,
  getAttendanceAnalytics,
  calculateOvertimeAmount,
  formatTime
} from '../../data/hrData';
import { formatCurrency, formatDate } from '../../utils/formatters';
import toast from 'react-hot-toast';

const AttendanceManagement = () => {
  const pageRef = useRef();
  const [attendanceRecords, setAttendanceRecords] = useState(getAttendanceRecords());
  const [employees] = useState(getEmployees());
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('add'); // 'add', 'view', 'edit'
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [dateFilter, setDateFilter] = useState({
    from: new Date().toISOString().split('T')[0],
    to: new Date().toISOString().split('T')[0]
  });
  const [form, setForm] = useState({
    employeeId: '',
    date: new Date().toISOString().split('T')[0],
    checkIn: '',
    checkOut: '',
    status: 'Present',
    remarks: '',
    location: 'Head Office'
  });

  const analytics = getAttendanceAnalytics();
  
  // Filter records by date range
  const filteredRecords = attendanceRecords.filter(record => {
    const recordDate = new Date(record.date);
    const fromDate = new Date(dateFilter.from);
    const toDate = new Date(dateFilter.to);
    return recordDate >= fromDate && recordDate <= toDate;
  });

  const columns = useMemo(() => ([
    { 
      key: 'employeeName', 
      label: 'Employee', 
      sortable: true,
      render: (value, row) => {
        const employee = employees.find(emp => emp.id === row.employeeId);
        return employee ? `${employee.fullName} (${employee.employeeId})` : value;
      }
    },
    { key: 'date', label: 'Date', sortable: true, render: (value) => formatDate(value) },
    { 
      key: 'checkIn', 
      label: 'Check In', 
      render: (value) => value ? formatTime(value) : '-' 
    },
    { 
      key: 'checkOut', 
      label: 'Check Out', 
      render: (value) => value ? formatTime(value) : '-' 
    },
    { 
      key: 'workingHours', 
      label: 'Working Hours',
      render: (value) => value ? `${value.toFixed(2)}h` : '-'
    },
    { 
      key: 'overtimeHours', 
      label: 'Overtime',
      render: (value) => value > 0 ? `${value.toFixed(2)}h` : '-'
    },
    { 
      key: 'status', 
      label: 'Status', 
      render: (value) => (
        <span className={`badge badge-${
          value === 'Present' ? 'success' : 
          value === 'Absent' ? 'danger' : 
          value === 'Half Day' ? 'warning' : 
          value === 'Leave' ? 'info' : 'secondary'
        }`}>
          {value}
        </span>
      )
    },
    { key: 'location', label: 'Location' },
    {
      key: 'actions',
      label: 'Actions',
      render: (_v, row) => (
        <div className="action-buttons">
          <button
            className="btn btn-sm btn-primary"
            onClick={() => viewRecord(row)}
            title="View Details"
          >
            <FiEye />
          </button>
        </div>
      )
    }
  ]), [employees]);

  const exportData = filteredRecords.map(record => {
    const employee = employees.find(emp => emp.id === record.employeeId);
    const overtimeAmount = calculateOvertimeAmount(record.overtimeHours, employee?.salary?.basic || 0);
    
    return {
      'Employee Name': employee?.fullName || 'Unknown',
      'Employee ID': employee?.employeeId || 'Unknown',
      'Date': formatDate(record.date),
      'Check In': record.checkIn ? formatTime(record.checkIn) : '-',
      'Check Out': record.checkOut ? formatTime(record.checkOut) : '-',
      'Working Hours': record.workingHours ? `${record.workingHours.toFixed(2)}h` : '-',
      'Overtime Hours': record.overtimeHours > 0 ? `${record.overtimeHours.toFixed(2)}h` : '-',
      'Overtime Amount': record.overtimeHours > 0 ? formatCurrency(overtimeAmount) : '-',
      'Status': record.status,
      'Location': record.location,
      'Remarks': record.remarks || '-'
    };
  });

  const exportColumns = [
    { header: 'Employee Name', dataKey: 'Employee Name' },
    { header: 'Employee ID', dataKey: 'Employee ID' },
    { header: 'Date', dataKey: 'Date' },
    { header: 'Check In', dataKey: 'Check In' },
    { header: 'Check Out', dataKey: 'Check Out' },
    { header: 'Working Hours', dataKey: 'Working Hours' },
    { header: 'Overtime Hours', dataKey: 'Overtime Hours' },
    { header: 'Overtime Amount', dataKey: 'Overtime Amount' },
    { header: 'Status', dataKey: 'Status' },
    { header: 'Location', dataKey: 'Location' },
    { header: 'Remarks', dataKey: 'Remarks' }
  ];

  const addAttendance = () => {
    setModalType('add');
    setForm({
      employeeId: '',
      date: new Date().toISOString().split('T')[0],
      checkIn: '09:00',
      checkOut: '',
      status: 'Present',
      remarks: '',
      location: 'Head Office'
    });
    setShowModal(true);
  };

  const viewRecord = (record) => {
    setSelectedRecord(record);
    setModalType('view');
    setShowModal(true);
  };

  const handleSubmit = () => {
    if (!form.employeeId || !form.date) {
      toast.error('Please fill all required fields');
      return;
    }

    const recordData = {
      ...form,
      workingHours: form.checkIn && form.checkOut ? 
        calculateWorkingHours(form.checkIn, form.checkOut) : 0,
      overtimeHours: form.checkIn && form.checkOut ? 
        Math.max(0, calculateWorkingHours(form.checkIn, form.checkOut) - 8) : 0
    };

    if (modalType === 'add') {
      addAttendanceRecord(recordData);
      setAttendanceRecords(getAttendanceRecords());
      toast.success('Attendance record added successfully');
    }

    setShowModal(false);
  };

  const calculateWorkingHours = (checkIn, checkOut) => {
    if (!checkIn || !checkOut) return 0;
    
    const [inHour, inMin] = checkIn.split(':').map(Number);
    const [outHour, outMin] = checkOut.split(':').map(Number);
    
    const inTime = inHour * 60 + inMin;
    const outTime = outHour * 60 + outMin;
    
    return Math.max(0, (outTime - inTime) / 60);
  };

  const todayAttendance = filteredRecords.filter(record => 
    record.date === new Date().toISOString().split('T')[0]
  );

  return (
    <div className="page" ref={pageRef}>
      <div className="page-header">
        <div>
          <h1>Attendance Management</h1>
          <p>Track employee attendance, working hours, and overtime</p>
        </div>
        <ExportButtons 
          data={exportData} 
          columns={exportColumns} 
          filename="attendance-records" 
          title="Attendance Records"
          elementRef={pageRef} 
        />
      </div>

      {/* Analytics Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon success">
            <FiCheck />
          </div>
          <div className="stat-content">
            <h3>{analytics.presentCount}</h3>
            <p>Present Today</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon danger">
            <FiX />
          </div>
          <div className="stat-content">
            <h3>{analytics.absentCount}</h3>
            <p>Absent Today</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon warning">
            <FiClock />
          </div>
          <div className="stat-content">
            <h3>{analytics.lateCount}</h3>
            <p>Late Arrivals</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon info">
            <FiTrendingUp />
          </div>
          <div className="stat-content">
            <h3>{analytics.attendanceRate.toFixed(1)}%</h3>
            <p>Attendance Rate</p>
          </div>
        </div>
      </div>

      {/* Date Filter and Actions */}
      <div className="page-filters">
        <div className="filter-group">
          <label>From Date:</label>
          <input
            type="date"
            value={dateFilter.from}
            onChange={(e) => setDateFilter(prev => ({ ...prev, from: e.target.value }))}
          />
        </div>
        <div className="filter-group">
          <label>To Date:</label>
          <input
            type="date"
            value={dateFilter.to}
            onChange={(e) => setDateFilter(prev => ({ ...prev, to: e.target.value }))}
          />
        </div>
        <button 
          className="btn btn-primary"
          onClick={addAttendance}
        >
          <FiPlus /> Mark Attendance
        </button>
      </div>

      {/* Today's Summary */}
      {todayAttendance.length > 0 && (
        <div className="card">
          <div className="card-header">
            <h3>Today's Attendance Summary</h3>
          </div>
          <div className="summary-grid">
            <div className="summary-item">
              <span className="summary-label">Total Employees:</span>
              <span className="summary-value">{employees.filter(emp => emp.status === 'Active').length}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Present:</span>
              <span className="summary-value text-success">{todayAttendance.filter(r => r.status === 'Present').length}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Absent:</span>
              <span className="summary-value text-danger">{todayAttendance.filter(r => r.status === 'Absent').length}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Half Day:</span>
              <span className="summary-value text-warning">{todayAttendance.filter(r => r.status === 'Half Day').length}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">On Leave:</span>
              <span className="summary-value text-info">{todayAttendance.filter(r => r.status === 'Leave').length}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Total Overtime:</span>
              <span className="summary-value">{todayAttendance.reduce((sum, r) => sum + r.overtimeHours, 0).toFixed(1)}h</span>
            </div>
          </div>
        </div>
      )}

      {/* Attendance Records Table */}
      <div className="card">
        <div className="card-header">
          <h3>Attendance Records ({formatDate(dateFilter.from)} to {formatDate(dateFilter.to)})</h3>
        </div>
        <DataTable data={filteredRecords} columns={columns} itemsPerPage={20} />
      </div>

      {/* Add Attendance Modal */}
      <Modal 
        isOpen={showModal && modalType === 'add'} 
        onClose={() => setShowModal(false)}
        title="Mark Attendance"
        size="medium"
      >
        <div className="attendance-form">
          <div className="form-group">
            <label>Employee <span className="required">*</span></label>
            <select 
              value={form.employeeId}
              onChange={(e) => setForm(prev => ({ ...prev, employeeId: e.target.value }))}
            >
              <option value="">Select employee</option>
              {employees
                .filter(emp => emp.status === 'Active')
                .map(emp => (
                  <option key={emp.id} value={emp.id}>
                    {emp.fullName} ({emp.employeeId})
                  </option>
                ))}
            </select>
          </div>

          <div className="form-group">
            <label>Date <span className="required">*</span></label>
            <input 
              type="date"
              value={form.date}
              onChange={(e) => setForm(prev => ({ ...prev, date: e.target.value }))}
            />
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label>Check In Time</label>
              <input 
                type="time"
                value={form.checkIn}
                onChange={(e) => setForm(prev => ({ ...prev, checkIn: e.target.value }))}
              />
            </div>

            <div className="form-group">
              <label>Check Out Time</label>
              <input 
                type="time"
                value={form.checkOut}
                onChange={(e) => setForm(prev => ({ ...prev, checkOut: e.target.value }))}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Status</label>
            <select 
              value={form.status}
              onChange={(e) => setForm(prev => ({ ...prev, status: e.target.value }))}
            >
              <option value="Present">Present</option>
              <option value="Absent">Absent</option>
              <option value="Half Day">Half Day</option>
              <option value="Leave">On Leave</option>
              <option value="Holiday">Holiday</option>
            </select>
          </div>

          <div className="form-group">
            <label>Location</label>
            <select 
              value={form.location}
              onChange={(e) => setForm(prev => ({ ...prev, location: e.target.value }))}
            >
              <option value="Head Office">Head Office</option>
              <option value="Branch Office">Branch Office</option>
              <option value="Remote">Remote Work</option>
              <option value="Client Site">Client Site</option>
              <option value="Field Work">Field Work</option>
            </select>
          </div>

          <div className="form-group">
            <label>Remarks</label>
            <textarea 
              value={form.remarks}
              onChange={(e) => setForm(prev => ({ ...prev, remarks: e.target.value }))}
              placeholder="Additional notes (late arrival reason, etc.)"
              rows="3"
            />
          </div>

          {/* Working Hours Calculation */}
          {form.checkIn && form.checkOut && (
            <div className="working-hours-summary">
              <h4>Working Hours Summary</h4>
              <div className="summary-grid">
                <div className="summary-item">
                  <span className="summary-label">Working Hours:</span>
                  <span className="summary-value">{calculateWorkingHours(form.checkIn, form.checkOut).toFixed(2)}h</span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">Overtime Hours:</span>
                  <span className="summary-value text-warning">
                    {Math.max(0, calculateWorkingHours(form.checkIn, form.checkOut) - 8).toFixed(2)}h
                  </span>
                </div>
                {form.employeeId && (
                  <div className="summary-item">
                    <span className="summary-label">Overtime Amount:</span>
                    <span className="summary-value text-success">
                      {formatCurrency(calculateOvertimeAmount(
                        Math.max(0, calculateWorkingHours(form.checkIn, form.checkOut) - 8),
                        employees.find(emp => emp.id === form.employeeId)?.salary?.basic || 0
                      ))}
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
        
        <div className="modal-actions">
          <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
            Cancel
          </button>
          <button className="btn btn-primary" onClick={handleSubmit}>
            <FiCheck /> Mark Attendance
          </button>
        </div>
      </Modal>

      {/* View Record Modal */}
      {selectedRecord && modalType === 'view' && (
        <Modal 
          isOpen={showModal} 
          onClose={() => setShowModal(false)}
          title="Attendance Details"
          size="medium"
        >
          <div className="attendance-details">
            <div className="detail-header">
              <h3>
                {employees.find(emp => emp.id === selectedRecord.employeeId)?.fullName || 'Unknown Employee'}
              </h3>
              <p>{formatDate(selectedRecord.date)}</p>
            </div>

            <div className="detail-sections">
              <div className="detail-section">
                <h4><FiClock /> Time Details</h4>
                <div className="detail-grid">
                  <div className="detail-item">
                    <label>Check In:</label>
                    <span>{selectedRecord.checkIn ? formatTime(selectedRecord.checkIn) : 'Not marked'}</span>
                  </div>
                  <div className="detail-item">
                    <label>Check Out:</label>
                    <span>{selectedRecord.checkOut ? formatTime(selectedRecord.checkOut) : 'Not marked'}</span>
                  </div>
                  <div className="detail-item">
                    <label>Working Hours:</label>
                    <span>{selectedRecord.workingHours ? `${selectedRecord.workingHours.toFixed(2)}h` : '-'}</span>
                  </div>
                  <div className="detail-item">
                    <label>Overtime Hours:</label>
                    <span className={selectedRecord.overtimeHours > 0 ? 'text-warning' : ''}>
                      {selectedRecord.overtimeHours > 0 ? `${selectedRecord.overtimeHours.toFixed(2)}h` : 'None'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="detail-section">
                <h4>Status & Location</h4>
                <div className="detail-grid">
                  <div className="detail-item">
                    <label>Status:</label>
                    <span className={`badge badge-${
                      selectedRecord.status === 'Present' ? 'success' : 
                      selectedRecord.status === 'Absent' ? 'danger' : 
                      selectedRecord.status === 'Half Day' ? 'warning' : 'info'
                    }`}>
                      {selectedRecord.status}
                    </span>
                  </div>
                  <div className="detail-item">
                    <label><FiMapPin /> Location:</label>
                    <span>{selectedRecord.location}</span>
                  </div>
                </div>
              </div>

              {selectedRecord.overtimeHours > 0 && (
                <div className="detail-section">
                  <h4><FiTrendingUp /> Overtime Calculation</h4>
                  <div className="detail-grid">
                    <div className="detail-item">
                      <label>Overtime Rate:</label>
                      <span>1.5x of hourly rate</span>
                    </div>
                    <div className="detail-item">
                      <label>Overtime Amount:</label>
                      <span className="text-success font-weight-bold">
                        {formatCurrency(calculateOvertimeAmount(
                          selectedRecord.overtimeHours,
                          employees.find(emp => emp.id === selectedRecord.employeeId)?.salary?.basic || 0
                        ))}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {selectedRecord.remarks && (
                <div className="detail-section">
                  <h4>Remarks</h4>
                  <p>{selectedRecord.remarks}</p>
                </div>
              )}
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default AttendanceManagement;
