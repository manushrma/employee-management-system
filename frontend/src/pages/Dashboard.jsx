import { useEffect, useState, useCallback } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import EmployeeModal from '../components/EmployeeModal';

const Dashboard = () => {
  const { user } = useAuth();
  const [employees, setEmployees] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [department, setDepartment] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [myProfile, setMyProfile] = useState(null);

  const limit = 8;

  const fetchEmployees = useCallback(async () => {
    if (user?.role === 'employee') return;
    setLoading(true);
    setError('');
    try {
      const res = await api.get('/employees', {
        params: { page, limit, department: department || undefined },
      });
      setEmployees(res.data.data);
      setTotal(res.data.total);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load employees');
    } finally {
      setLoading(false);
    }
  }, [user, page, department]);

  useEffect(() => {
    if (user?.role === 'employee') {
      api.get('/employees/me')
        .then((res) => setMyProfile(res.data.employee))
        .catch((err) => setError(err.response?.data?.message || 'Failed to load profile'))
        .finally(() => setLoading(false));
    } else {
      fetchEmployees();
    }
  }, [user, fetchEmployees]);

  const handleCreateOrUpdate = async (payload) => {
    if (editingEmployee) {
      await api.put(`/employees/${editingEmployee._id}`, payload);
    } else {
      await api.post('/employees', payload);
    }
    fetchEmployees();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this employee?')) return;
    try {
      await api.delete(`/employees/${id}`);
      fetchEmployees();
    } catch (err) {
      alert(err.response?.data?.message || 'Delete failed');
    }
  };

  // Employee View
  if (user?.role === 'employee') {
    return (
      <div className="container">
        <div className="page-header">
          <h2>My Profile</h2>
        </div>
        {loading && <p>Loading profile...</p>}
        {error && <div className="alert alert-error">{error}</div>}
        {myProfile && (
          <div className="profile-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
              <div style={{
                width: 56, height: 56, borderRadius: '50%', background: 'var(--primary)',
                color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.4rem', fontWeight: 700
              }}>
                {myProfile.user?.name?.charAt(0)?.toUpperCase()}
              </div>
              <div>
                <h3 style={{ fontSize: '1.3rem' }}>{myProfile.user?.name}</h3>
                <span className="dept-badge">{myProfile.designation}</span>
              </div>
            </div>
            <div className="profile-grid">
              <div className="profile-item">
                <label>Employee ID</label>
                <p>{myProfile.employeeId}</p>
              </div>
              <div className="profile-item">
                <label>Email</label>
                <p>{myProfile.user?.email}</p>
              </div>
              <div className="profile-item">
                <label>Department</label>
                <p>{myProfile.department}</p>
              </div>
              <div className="profile-item">
                <label>Salary</label>
                <p>₹ {myProfile.salary?.toLocaleString()}</p>
              </div>
              <div className="profile-item">
                <label>Phone</label>
                <p>{myProfile.phone || '—'}</p>
              </div>
              <div className="profile-item">
                <label>Joining Date</label>
                <p>{new Date(myProfile.joiningDate).toLocaleDateString()}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  const totalPages = Math.ceil(total / limit) || 1;
  const canManage = user?.role === 'admin' || user?.role === 'hr';

  return (
    <div className="container">
      <div className="page-header">
        <div>
          <h2>Employee Directory</h2>
          <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>Manage and view all company employees</p>
        </div>
        {canManage && (
          <button
            className="btn btn-primary"
            onClick={() => { setEditingEmployee(null); setModalOpen(true); }}
          >
            + Add Employee
          </button>
        )}
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Total Employees</div>
          <div className="stat-value">{total}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Current Page</div>
          <div className="stat-value">{page} / {totalPages}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Logged in as</div>
          <div className="stat-value" style={{ fontSize: '1.2rem', textTransform: 'capitalize' }}>{user?.role}</div>
        </div>
      </div>

      <div className="toolbar">
        <input
          type="text"
          className="form-control"
          placeholder="Filter by department (e.g. Engineering)"
          value={department}
          onChange={(e) => { setPage(1); setDepartment(e.target.value); }}
        />
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="card">
        <div className="table-wrapper">
          {loading ? (
            <p style={{ padding: '2rem', textAlign: 'center', color: 'var(--muted)' }}>Loading employees...</p>
          ) : employees.length === 0 ? (
            <p style={{ padding: '2rem', textAlign: 'center', color: 'var(--muted)' }}>No employees found.</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Employee</th>
                  <th>ID</th>
                  <th>Department</th>
                  <th>Designation</th>
                  <th>Salary</th>
                  {canManage && <th>Actions</th>}
                </tr>
              </thead>
              <tbody>
                {employees.map((emp) => (
                  <tr key={emp._id}>
                    <td>
                      <div className="emp-name">{emp.user?.name}</div>
                      <div className="emp-email">{emp.user?.email}</div>
                    </td>
                    <td>{emp.employeeId}</td>
                    <td><span className="dept-badge">{emp.department}</span></td>
                    <td>{emp.designation}</td>
                    <td>₹ {emp.salary?.toLocaleString()}</td>
                    {canManage && (
                      <td>
                        <div style={{ display: 'flex', gap: '0.4rem' }}>
                          <button
                            className="btn btn-secondary btn-sm"
                            onClick={() => { setEditingEmployee(emp); setModalOpen(true); }}
                          >
                            Edit
                          </button>
                          {user?.role === 'admin' && (
                            <button
                              className="btn btn-danger btn-sm"
                              onClick={() => handleDelete(emp._id)}
                            >
                              Delete
                            </button>
                          )}
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {totalPages > 1 && (
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', marginTop: '1.5rem' }}>
          <button className="btn btn-secondary btn-sm" disabled={page <= 1} onClick={() => setPage(p => p - 1)}>
            ← Prev
          </button>
          <span style={{ alignSelf: 'center', fontSize: '0.9rem', color: 'var(--muted)' }}>
            Page {page} of {totalPages}
          </span>
          <button className="btn btn-secondary btn-sm" disabled={page >= totalPages} onClick={() => setPage(p => p + 1)}>
            Next →
          </button>
        </div>
      )}

      <EmployeeModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleCreateOrUpdate}
        editingEmployee={editingEmployee}
      />
    </div>
  );
};

export default Dashboard;