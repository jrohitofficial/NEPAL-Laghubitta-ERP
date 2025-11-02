import React, { useState, useRef, useMemo } from 'react';
import { FiUser, FiUsers, FiPhone, FiMail, FiMapPin, FiCalendar, FiDollarSign, FiPlus, FiEdit, FiEye, FiFileText } from 'react-icons/fi';
import DataTable from '../../components/common/DataTable';
import ExportButtons from '../../components/common/ExportButtons';
import Modal from '../../components/common/Modal';
import { getEmployees, addEmployee, updateEmployee, getEmployeeById, departments, positions, employmentStatus } from '../../data/hrData';
import { formatCurrency, formatDate } from '../../utils/formatters';
import toast from 'react-hot-toast';

const EmployeeProfile = () => {
  const pageRef = useRef();
  const [employees, setEmployees] = useState(getEmployees());
  const [showModal, setShowModal] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [modalType, setModalType] = useState('add'); // 'add', 'edit', 'view'
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    citizenshipNo: '',
    panNo: '',
    department: '',
    position: '',
    employmentStatus: 'permanent',
    joinDate: '',
    salary: {
      basic: '',
      da: '',
      hra: '',
      transport: '',
      medical: ''
    },
    bankAccount: {
      accountNo: '',
      bankName: '',
      branch: ''
    },
    emergencyContact: {
      name: '',
      relationship: '',
      phone: ''
    }
  });

  const columns = useMemo(() => ([
    { key: 'employeeId', label: 'Employee ID', sortable: true },
    { key: 'fullName', label: 'Full Name', sortable: true },
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Phone' },
    { key: 'department', label: 'Department', render: (value) => {
      const dept = departments.find(d => d.id === value);
      return dept ? dept.name : value;
    }},
    { key: 'position', label: 'Position', render: (value) => {
      const pos = positions.find(p => p.id === value);
      return pos ? pos.name : value;
    }},
    { key: 'employmentStatus', label: 'Status', render: (value) => {
      const status = employmentStatus.find(s => s.id === value);
      return (
        <span className={`badge badge-${
          value === 'permanent' ? 'success' : 
          value === 'contract' ? 'warning' : 
          value === 'probation' ? 'info' : 'secondary'
        }`}>
          {status ? status.name : value}
        </span>
      );
    }},
    { key: 'joinDate', label: 'Join Date', render: (value) => formatDate(value) },
    { key: 'salary', label: 'Basic Salary', render: (value) => formatCurrency(value.basic) },
    { key: 'actions', label: 'Actions', render: (_v, row) => (
      <div className="action-buttons">
        <button
          className="btn btn-sm btn-primary"
          onClick={(e) => { e.stopPropagation(); viewEmployee(row); }}
          title="View Profile"
        >
          <FiEye />
        </button>
        <button
          className="btn btn-sm btn-secondary"
          onClick={(e) => { e.stopPropagation(); editEmployee(row); }}
          title="Edit Employee"
        >
          <FiEdit />
        </button>
      </div>
    )}
  ]), []);

  const exportData = employees.map(emp => ({
    'Employee ID': emp.employeeId,
    'Full Name': emp.fullName,
    'Email': emp.email,
    'Phone': emp.phone,
    'Address': emp.address,
    'Citizenship No': emp.citizenshipNo,
    'PAN No': emp.panNo,
    'Department': departments.find(d => d.id === emp.department)?.name || emp.department,
    'Position': positions.find(p => p.id === emp.position)?.name || emp.position,
    'Employment Status': employmentStatus.find(s => s.id === emp.employmentStatus)?.name || emp.employmentStatus,
    'Join Date': formatDate(emp.joinDate),
    'Basic Salary': formatCurrency(emp.salary.basic),
    'Gross Salary': formatCurrency(emp.salary.gross),
    'Bank Account': emp.bankAccount.accountNo,
    'Bank Name': emp.bankAccount.bankName,
    'Emergency Contact': emp.emergencyContact.name,
    'Emergency Phone': emp.emergencyContact.phone,
    'Status': emp.status
  }));

  const exportColumns = [
    { header: 'Employee ID', dataKey: 'Employee ID' },
    { header: 'Full Name', dataKey: 'Full Name' },
    { header: 'Email', dataKey: 'Email' },
    { header: 'Phone', dataKey: 'Phone' },
    { header: 'Address', dataKey: 'Address' },
    { header: 'Citizenship No', dataKey: 'Citizenship No' },
    { header: 'PAN No', dataKey: 'PAN No' },
    { header: 'Department', dataKey: 'Department' },
    { header: 'Position', dataKey: 'Position' },
    { header: 'Employment Status', dataKey: 'Employment Status' },
    { header: 'Join Date', dataKey: 'Join Date' },
    { header: 'Basic Salary', dataKey: 'Basic Salary' },
    { header: 'Gross Salary', dataKey: 'Gross Salary' },
    { header: 'Bank Account', dataKey: 'Bank Account' },
    { header: 'Bank Name', dataKey: 'Bank Name' },
    { header: 'Emergency Contact', dataKey: 'Emergency Contact' },
    { header: 'Emergency Phone', dataKey: 'Emergency Phone' },
    { header: 'Status', dataKey: 'Status' }
  ];

  const addNewEmployee = () => {
    setModalType('add');
    setForm({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      address: '',
      citizenshipNo: '',
      panNo: '',
      department: '',
      position: '',
      employmentStatus: 'permanent',
      joinDate: new Date().toISOString().split('T')[0],
      salary: {
        basic: '',
        da: '',
        hra: '',
        transport: '',
        medical: ''
      },
      bankAccount: {
        accountNo: '',
        bankName: '',
        branch: ''
      },
      emergencyContact: {
        name: '',
        relationship: '',
        phone: ''
      }
    });
    setShowModal(true);
  };

  const editEmployee = (employee) => {
    setModalType('edit');
    setSelectedEmployee(employee);
    setForm({
      firstName: employee.firstName,
      lastName: employee.lastName,
      email: employee.email,
      phone: employee.phone,
      address: employee.address,
      citizenshipNo: employee.citizenshipNo,
      panNo: employee.panNo,
      department: employee.department,
      position: employee.position,
      employmentStatus: employee.employmentStatus,
      joinDate: employee.joinDate,
      salary: {
        basic: employee.salary.basic.toString(),
        da: employee.salary.da.toString(),
        hra: employee.salary.hra.toString(),
        transport: employee.salary.transport.toString(),
        medical: employee.salary.medical.toString()
      },
      bankAccount: employee.bankAccount,
      emergencyContact: employee.emergencyContact
    });
    setShowModal(true);
  };

  const viewEmployee = (employee) => {
    setSelectedEmployee(employee);
    setModalType('view');
    setShowModal(true);
  };

  const handleSubmit = () => {
    if (!form.firstName || !form.lastName || !form.email || !form.department || !form.position) {
      toast.error('Please fill all required fields');
      return;
    }

    const employeeData = {
      ...form,
      fullName: `${form.firstName} ${form.lastName}`,
      salary: {
        basic: parseFloat(form.salary.basic) || 0,
        da: parseFloat(form.salary.da) || 0,
        hra: parseFloat(form.salary.hra) || 0,
        transport: parseFloat(form.salary.transport) || 0,
        medical: parseFloat(form.salary.medical) || 0,
        gross: (parseFloat(form.salary.basic) || 0) + 
               (parseFloat(form.salary.da) || 0) + 
               (parseFloat(form.salary.hra) || 0) + 
               (parseFloat(form.salary.transport) || 0) + 
               (parseFloat(form.salary.medical) || 0)
      }
    };

    if (modalType === 'add') {
      const newEmployee = addEmployee(employeeData);
      setEmployees(getEmployees());
      toast.success(`Employee ${newEmployee.employeeId} added successfully`);
    } else if (modalType === 'edit') {
      const updated = updateEmployee(selectedEmployee.id, employeeData);
      if (updated) {
        setEmployees(getEmployees());
        toast.success(`Employee ${selectedEmployee.employeeId} updated successfully`);
      }
    }

    setShowModal(false);
    setSelectedEmployee(null);
  };

  const activeEmployees = employees.filter(emp => emp.status === 'Active');
  const totalSalaryExpense = activeEmployees.reduce((sum, emp) => sum + emp.salary.gross, 0);

  return (
    <div className="page" ref={pageRef}>
      <div className="page-header">
        <div>
          <h1>Employee Profiles</h1>
          <p>Manage employee information and organizational structure</p>
        </div>
        <ExportButtons 
          data={exportData} 
          columns={exportColumns} 
          filename="employee-profiles" 
          title="Employee Profiles"
          elementRef={pageRef} 
        />
      </div>

      {/* Analytics Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon primary">
            <FiUsers />
          </div>
          <div className="stat-content">
            <h3>{activeEmployees.length}</h3>
            <p>Total Active Employees</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon success">
            <FiDollarSign />
          </div>
          <div className="stat-content">
            <h3>{formatCurrency(totalSalaryExpense)}</h3>
            <p>Monthly Salary Expense</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon info">
            <FiUser />
          </div>
          <div className="stat-content">
            <h3>{departments.length}</h3>
            <p>Departments</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon warning">
            <FiCalendar />
          </div>
          <div className="stat-content">
            <h3>{formatCurrency(Math.round(totalSalaryExpense / activeEmployees.length))}</h3>
            <p>Average Salary</p>
          </div>
        </div>
      </div>

      {/* Action Button */}
      <div className="page-actions">
        <button 
          className="btn btn-primary"
          onClick={addNewEmployee}
        >
          <FiPlus /> Add New Employee
        </button>
      </div>

      {/* Employees Table */}
      <div className="card">
        <div className="card-header">
          <h3>Employee Directory</h3>
        </div>
        <DataTable data={activeEmployees} columns={columns} itemsPerPage={15} />
      </div>

      {/* Employee Form Modal */}
      <Modal 
        isOpen={showModal && (modalType === 'add' || modalType === 'edit')} 
        onClose={() => setShowModal(false)}
        title={modalType === 'add' ? 'Add New Employee' : 'Edit Employee'}
        size="large"
      >
        <div className="employee-form">
          <div className="form-sections">
            {/* Personal Information */}
            <div className="form-section">
              <h4>Personal Information</h4>
              <div className="form-grid">
                <div className="form-group">
                  <label>First Name <span className="required">*</span></label>
                  <input 
                    type="text"
                    value={form.firstName}
                    onChange={(e) => setForm(prev => ({ ...prev, firstName: e.target.value }))}
                    placeholder="Enter first name"
                  />
                </div>
                
                <div className="form-group">
                  <label>Last Name <span className="required">*</span></label>
                  <input 
                    type="text"
                    value={form.lastName}
                    onChange={(e) => setForm(prev => ({ ...prev, lastName: e.target.value }))}
                    placeholder="Enter last name"
                  />
                </div>
                
                <div className="form-group">
                  <label>Email <span className="required">*</span></label>
                  <input 
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="Enter email address"
                  />
                </div>
                
                <div className="form-group">
                  <label>Phone</label>
                  <input 
                    type="text"
                    value={form.phone}
                    onChange={(e) => setForm(prev => ({ ...prev, phone: e.target.value }))}
                    placeholder="+977-9841234567"
                  />
                </div>
                
                <div className="form-group col-span-2">
                  <label>Address</label>
                  <input 
                    type="text"
                    value={form.address}
                    onChange={(e) => setForm(prev => ({ ...prev, address: e.target.value }))}
                    placeholder="Enter full address"
                  />
                </div>
                
                <div className="form-group">
                  <label>Citizenship Number</label>
                  <input 
                    type="text"
                    value={form.citizenshipNo}
                    onChange={(e) => setForm(prev => ({ ...prev, citizenshipNo: e.target.value }))}
                    placeholder="12-34-56-78901"
                  />
                </div>
                
                <div className="form-group">
                  <label>PAN Number</label>
                  <input 
                    type="text"
                    value={form.panNo}
                    onChange={(e) => setForm(prev => ({ ...prev, panNo: e.target.value }))}
                    placeholder="123456789"
                  />
                </div>
              </div>
            </div>

            {/* Employment Information */}
            <div className="form-section">
              <h4>Employment Information</h4>
              <div className="form-grid">
                <div className="form-group">
                  <label>Department <span className="required">*</span></label>
                  <select 
                    value={form.department}
                    onChange={(e) => setForm(prev => ({ ...prev, department: e.target.value }))}
                  >
                    <option value="">Select department</option>
                    {departments.map(dept => (
                      <option key={dept.id} value={dept.id}>{dept.name}</option>
                    ))}
                  </select>
                </div>
                
                <div className="form-group">
                  <label>Position <span className="required">*</span></label>
                  <select 
                    value={form.position}
                    onChange={(e) => setForm(prev => ({ ...prev, position: e.target.value }))}
                  >
                    <option value="">Select position</option>
                    {positions
                      .filter(pos => !form.department || pos.department === form.department)
                      .map(pos => (
                        <option key={pos.id} value={pos.id}>{pos.name}</option>
                      ))}
                  </select>
                </div>
                
                <div className="form-group">
                  <label>Employment Status</label>
                  <select 
                    value={form.employmentStatus}
                    onChange={(e) => setForm(prev => ({ ...prev, employmentStatus: e.target.value }))}
                  >
                    {employmentStatus.map(status => (
                      <option key={status.id} value={status.id}>{status.name}</option>
                    ))}
                  </select>
                </div>
                
                <div className="form-group">
                  <label>Join Date</label>
                  <input 
                    type="date"
                    value={form.joinDate}
                    onChange={(e) => setForm(prev => ({ ...prev, joinDate: e.target.value }))}
                  />
                </div>
              </div>
            </div>

            {/* Salary Information */}
            <div className="form-section">
              <h4>Salary Information</h4>
              <div className="form-grid">
                <div className="form-group">
                  <label>Basic Salary (रू)</label>
                  <input 
                    type="number"
                    value={form.salary.basic}
                    onChange={(e) => setForm(prev => ({ 
                      ...prev, 
                      salary: { ...prev.salary, basic: e.target.value }
                    }))}
                    placeholder="Enter basic salary"
                    min="0"
                  />
                </div>
                
                <div className="form-group">
                  <label>Dearness Allowance (रू)</label>
                  <input 
                    type="number"
                    value={form.salary.da}
                    onChange={(e) => setForm(prev => ({ 
                      ...prev, 
                      salary: { ...prev.salary, da: e.target.value }
                    }))}
                    placeholder="DA amount"
                    min="0"
                  />
                </div>
                
                <div className="form-group">
                  <label>House Rent Allowance (रू)</label>
                  <input 
                    type="number"
                    value={form.salary.hra}
                    onChange={(e) => setForm(prev => ({ 
                      ...prev, 
                      salary: { ...prev.salary, hra: e.target.value }
                    }))}
                    placeholder="HRA amount"
                    min="0"
                  />
                </div>
                
                <div className="form-group">
                  <label>Transport Allowance (रू)</label>
                  <input 
                    type="number"
                    value={form.salary.transport}
                    onChange={(e) => setForm(prev => ({ 
                      ...prev, 
                      salary: { ...prev.salary, transport: e.target.value }
                    }))}
                    placeholder="Transport allowance"
                    min="0"
                  />
                </div>
                
                <div className="form-group">
                  <label>Medical Allowance (रू)</label>
                  <input 
                    type="number"
                    value={form.salary.medical}
                    onChange={(e) => setForm(prev => ({ 
                      ...prev, 
                      salary: { ...prev.salary, medical: e.target.value }
                    }))}
                    placeholder="Medical allowance"
                    min="0"
                  />
                </div>
              </div>
            </div>

            {/* Bank Information */}
            <div className="form-section">
              <h4>Bank Information</h4>
              <div className="form-grid">
                <div className="form-group">
                  <label>Account Number</label>
                  <input 
                    type="text"
                    value={form.bankAccount.accountNo}
                    onChange={(e) => setForm(prev => ({ 
                      ...prev, 
                      bankAccount: { ...prev.bankAccount, accountNo: e.target.value }
                    }))}
                    placeholder="Bank account number"
                  />
                </div>
                
                <div className="form-group">
                  <label>Bank Name</label>
                  <input 
                    type="text"
                    value={form.bankAccount.bankName}
                    onChange={(e) => setForm(prev => ({ 
                      ...prev, 
                      bankAccount: { ...prev.bankAccount, bankName: e.target.value }
                    }))}
                    placeholder="Bank name"
                  />
                </div>
                
                <div className="form-group">
                  <label>Branch</label>
                  <input 
                    type="text"
                    value={form.bankAccount.branch}
                    onChange={(e) => setForm(prev => ({ 
                      ...prev, 
                      bankAccount: { ...prev.bankAccount, branch: e.target.value }
                    }))}
                    placeholder="Branch name"
                  />
                </div>
              </div>
            </div>

            {/* Emergency Contact */}
            <div className="form-section">
              <h4>Emergency Contact</h4>
              <div className="form-grid">
                <div className="form-group">
                  <label>Contact Name</label>
                  <input 
                    type="text"
                    value={form.emergencyContact.name}
                    onChange={(e) => setForm(prev => ({ 
                      ...prev, 
                      emergencyContact: { ...prev.emergencyContact, name: e.target.value }
                    }))}
                    placeholder="Emergency contact name"
                  />
                </div>
                
                <div className="form-group">
                  <label>Relationship</label>
                  <input 
                    type="text"
                    value={form.emergencyContact.relationship}
                    onChange={(e) => setForm(prev => ({ 
                      ...prev, 
                      emergencyContact: { ...prev.emergencyContact, relationship: e.target.value }
                    }))}
                    placeholder="Relationship (Father, Mother, Spouse, etc.)"
                  />
                </div>
                
                <div className="form-group">
                  <label>Contact Phone</label>
                  <input 
                    type="text"
                    value={form.emergencyContact.phone}
                    onChange={(e) => setForm(prev => ({ 
                      ...prev, 
                      emergencyContact: { ...prev.emergencyContact, phone: e.target.value }
                    }))}
                    placeholder="+977-9841234567"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="modal-actions">
          <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
            Cancel
          </button>
          <button className="btn btn-primary" onClick={handleSubmit}>
            <FiUser />
            {modalType === 'add' ? 'Add Employee' : 'Update Employee'}
          </button>
        </div>
      </Modal>

      {/* Employee Details Modal */}
      {selectedEmployee && modalType === 'view' && (
        <Modal 
          isOpen={showModal} 
          onClose={() => setShowModal(false)}
          title="Employee Profile"
          size="large"
        >
          <div className="employee-profile">
            <div className="profile-header">
              <div className="employee-basic">
                <h3>{selectedEmployee.fullName}</h3>
                <p>{selectedEmployee.employeeId} • {positions.find(p => p.id === selectedEmployee.position)?.name}</p>
                <span className={`badge badge-${
                  selectedEmployee.employmentStatus === 'permanent' ? 'success' : 
                  selectedEmployee.employmentStatus === 'contract' ? 'warning' : 'info'
                }`}>
                  {employmentStatus.find(s => s.id === selectedEmployee.employmentStatus)?.name}
                </span>
              </div>
            </div>

            <div className="profile-details">
              <div className="detail-section">
                <h4><FiUser /> Personal Information</h4>
                <div className="detail-grid">
                  <div className="detail-item">
                    <label><FiMail /> Email:</label>
                    <span>{selectedEmployee.email}</span>
                  </div>
                  <div className="detail-item">
                    <label><FiPhone /> Phone:</label>
                    <span>{selectedEmployee.phone}</span>
                  </div>
                  <div className="detail-item">
                    <label><FiMapPin /> Address:</label>
                    <span>{selectedEmployee.address}</span>
                  </div>
                  <div className="detail-item">
                    <label>Citizenship:</label>
                    <span>{selectedEmployee.citizenshipNo}</span>
                  </div>
                  <div className="detail-item">
                    <label>PAN:</label>
                    <span>{selectedEmployee.panNo}</span>
                  </div>
                  <div className="detail-item">
                    <label><FiCalendar /> Join Date:</label>
                    <span>{formatDate(selectedEmployee.joinDate)}</span>
                  </div>
                </div>
              </div>

              <div className="detail-section">
                <h4><FiDollarSign /> Salary Information</h4>
                <div className="detail-grid">
                  <div className="detail-item">
                    <label>Basic Salary:</label>
                    <span>{formatCurrency(selectedEmployee.salary.basic)}</span>
                  </div>
                  <div className="detail-item">
                    <label>DA:</label>
                    <span>{formatCurrency(selectedEmployee.salary.da)}</span>
                  </div>
                  <div className="detail-item">
                    <label>HRA:</label>
                    <span>{formatCurrency(selectedEmployee.salary.hra)}</span>
                  </div>
                  <div className="detail-item">
                    <label>Transport:</label>
                    <span>{formatCurrency(selectedEmployee.salary.transport)}</span>
                  </div>
                  <div className="detail-item">
                    <label>Medical:</label>
                    <span>{formatCurrency(selectedEmployee.salary.medical)}</span>
                  </div>
                  <div className="detail-item">
                    <label>Gross Salary:</label>
                    <span className="text-success font-weight-bold">{formatCurrency(selectedEmployee.salary.gross)}</span>
                  </div>
                </div>
              </div>

              <div className="detail-section">
                <h4>Bank Information</h4>
                <div className="detail-grid">
                  <div className="detail-item">
                    <label>Account Number:</label>
                    <span>{selectedEmployee.bankAccount.accountNo}</span>
                  </div>
                  <div className="detail-item">
                    <label>Bank:</label>
                    <span>{selectedEmployee.bankAccount.bankName}</span>
                  </div>
                  <div className="detail-item">
                    <label>Branch:</label>
                    <span>{selectedEmployee.bankAccount.branch}</span>
                  </div>
                </div>
              </div>

              <div className="detail-section">
                <h4>Emergency Contact</h4>
                <div className="detail-grid">
                  <div className="detail-item">
                    <label>Name:</label>
                    <span>{selectedEmployee.emergencyContact.name}</span>
                  </div>
                  <div className="detail-item">
                    <label>Relationship:</label>
                    <span>{selectedEmployee.emergencyContact.relationship}</span>
                  </div>
                  <div className="detail-item">
                    <label>Phone:</label>
                    <span>{selectedEmployee.emergencyContact.phone}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default EmployeeProfile;
