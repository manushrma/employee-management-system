import { useState, useEffect } from 'react';

const EmployeeModal = ({ isOpen, onClose, onSubmit, editingEmployee }) => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    employeeId: '',
    department: '',
    designation: '',
    salary: '',
    phone: '',
    address: '',
  });
  const [error, setError] = useState('');

  useEffect(() => {
    if (editingEmployee) {
      setForm({
        name: editingEmployee.user?.name || '',
        email: editingEmployee.user?.email || '',
        password: '',
        employeeId: editingEmployee.employeeId || '',
        department: editingEmployee.department || '',
        designation: editingEmployee.designation || '',
        salary: editingEmployee.salary || '',
        phone: editingEmployee.phone || '',
        address: editingEmployee.address || '',
      });
    } else {
      setForm({
        name: '', email: '', password: '', employeeId: '',
        department: '', designation: '', salary: '', phone: '', address: '',
      });
    }
    setError('');
  }, [editingEmployee, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (editingEmployee) {
        // Update only allowed fields
        await onSubmit({
          department: form.department,
          designation: form.designation,
          salary: Number(form.salary),
          phone: form.phone,
          address: form.address,
        });
      } else {
        await onSubmit({
          ...form,
          salary: Number(form.salary),
        });
      }
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{editingEmployee ? 'Edit Employee' : 'Add New Employee'}</h3>
          <button className="btn btn-secondary btn-sm" onClick={onClose}>✕</button>
        </div>
        {error && <div className="alert alert-error">{error}</div>}
        <form onSubmit={handleFormSubmit}>
          <div className="modal-grid">
            {!editingEmployee && (
              <>
                <div className="form-group">
                  <label>Full Name</label>
                  <input name="name" className="form-control" value={form.name} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input type="email" name="email" className="form-control" value={form.email} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>Password</label>
                  <input type="password" name="password" className="form-control" value={form.password} onChange={handleChange} required minLength={6} />
                </div>
                <div className="form-group">
                  <label>Employee ID</label>
                  <input name="employeeId" className="form-control" value={form.employeeId} onChange={handleChange} required />
                </div>
              </>
            )}
            <div className="form-group">
              <label>Department</label>
              <input name="department" className="form-control" value={form.department} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Designation</label>
              <input name="designation" className="form-control" value={form.designation} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Salary</label>
              <input type="number" name="salary" className="form-control" value={form.salary} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input name="phone" className="form-control" value={form.phone} onChange={handleChange} />
            </div>
            <div className="form-group" style={{ gridColumn: '1 / -1' }}>
              <label>Address</label>
              <input name="address" className="form-control" value={form.address} onChange={handleChange} />
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">
              {editingEmployee ? 'Save Changes' : 'Create Employee'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EmployeeModal;