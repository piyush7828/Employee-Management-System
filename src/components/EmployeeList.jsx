import React, { useContext, useState } from 'react';
import { EmployeeContext } from '../context/EmployeeContext';
import EmployeeCard from './EmployeeCard';
import DeleteConfirmation from './DeleteConfirmation';
import { Search, Filter, ChevronLeft, ChevronRight } from 'lucide-react';

const EmployeeList = () => {
  const { employees, deleteEmployee, pagination, fetchEmployees, loading } = useContext(EmployeeContext);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDept, setFilterDept] = useState('');
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [employeeToDelete, setEmployeeToDelete] = useState(null);

  const handleDeleteClick = (employee) => {
    setEmployeeToDelete(employee);
    setDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    if (employeeToDelete) {
      deleteEmployee(employeeToDelete.id);
      setDeleteModalOpen(false);
      setEmployeeToDelete(null);
    }
  };

  const handleNextPage = () => {
    if (pagination.page < pagination.totalPages) {
      fetchEmployees(pagination.page + 1, pagination.limit);
    }
  };

  const handlePrevPage = () => {
    if (pagination.page > 1) {
      fetchEmployees(pagination.page - 1, pagination.limit);
    }
  };

  // Note: Client-side filtering only applies to the current fetched page.
  // In a robust production app, you'd pass search queries to the backend.
  const filteredEmployees = employees.filter((emp) => {
    const matchesSearch = 
      emp.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      emp.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDept = filterDept ? emp.department === filterDept : true;
    return matchesSearch && matchesDept;
  });

  return (
    <div>
      <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ flex: '1 1 300px', position: 'relative' }}>
          <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
          <input
            type="text"
            className="form-control"
            placeholder="Search current page..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ paddingLeft: '2.5rem', margin: 0 }}
          />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Filter size={18} style={{ color: 'var(--text-secondary)' }} />
          <select 
            className="form-control" 
            value={filterDept} 
            onChange={(e) => setFilterDept(e.target.value)}
            style={{ margin: 0, width: 'auto' }}
          >
            <option value="">All Departments</option>
            <option value="Engineering">Engineering</option>
            <option value="Design">Design</option>
            <option value="Marketing">Marketing</option>
            <option value="HR">HR</option>
            <option value="Sales">Sales</option>
          </select>
        </div>
      </div>

      {loading ? (
         <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
           Loading employees...
         </div>
      ) : filteredEmployees.length === 0 ? (
        <div className="glass-panel flex flex-col items-center" style={{ padding: '4rem 2rem', textAlign: 'center' }}>
          <div style={{ backgroundColor: 'var(--bg-color)', padding: '1rem', borderRadius: '50%', marginBottom: '1rem' }}>
            <Search size={32} style={{ color: 'var(--text-secondary)' }} />
          </div>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>No employees found</h3>
          <p style={{ color: 'var(--text-secondary)' }}>Try adjusting your search or filter criteria.</p>
        </div>
      ) : (
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', 
          gap: '1.5rem' 
        }}>
          {filteredEmployees.map((emp) => (
            <EmployeeCard 
              key={emp.id} 
              employee={emp} 
              onDelete={handleDeleteClick} 
            />
          ))}
        </div>
      )}

      {/* Pagination Controls */}
      {pagination.totalPages > 1 && (
        <div className="flex justify-between items-center" style={{ marginTop: '2.5rem', padding: '1rem', backgroundColor: 'var(--surface-color)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Showing Page {pagination.page} of {pagination.totalPages} ({pagination.total} total)
          </span>
          <div className="flex gap-2">
            <button 
              onClick={handlePrevPage} 
              disabled={pagination.page === 1}
              className="btn btn-secondary"
              style={{ padding: '0.5rem 1rem' }}
            >
              <ChevronLeft size={18} /> Prev
            </button>
            <button 
              onClick={handleNextPage} 
              disabled={pagination.page === pagination.totalPages}
              className="btn btn-primary"
              style={{ padding: '0.5rem 1rem' }}
            >
              Next <ChevronRight size={18} />
            </button>
          </div>
        </div>
      )}

      <DeleteConfirmation 
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={confirmDelete}
        employeeName={employeeToDelete?.name}
      />
    </div>
  );
};

export default EmployeeList;
