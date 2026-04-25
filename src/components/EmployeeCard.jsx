import React from 'react';
import { Link } from 'react-router-dom';
import { Edit2, Trash2, Mail, Phone, Building, Briefcase, Calendar } from 'lucide-react';

const EmployeeCard = ({ employee, onDelete }) => {
  return (
    <div className="glass-panel animate-fade-in" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div className="flex justify-between items-start" style={{ marginBottom: '1rem' }}>
        <div>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>{employee.name}</h3>
          <span style={{ 
            display: 'inline-block', 
            padding: '0.25rem 0.75rem', 
            backgroundColor: 'rgba(79, 70, 229, 0.1)', 
            color: 'var(--primary-color)', 
            borderRadius: '999px', 
            fontSize: '0.8rem',
            fontWeight: 500
          }}>
            {employee.department}
          </span>
        </div>
        <div className="flex gap-2">
          <Link to={`/edit/${employee.id}`} className="btn btn-secondary" style={{ padding: '0.5rem' }} title="Edit">
            <Edit2 size={16} />
          </Link>
          <button onClick={() => onDelete(employee)} className="btn btn-danger" style={{ padding: '0.5rem' }} title="Delete">
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: 'auto' }}>
        <div className="flex items-center gap-2" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          <Briefcase size={16} />
          <span>{employee.designation}</span>
        </div>
        <div className="flex items-center gap-2" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          <Mail size={16} />
          <span>{employee.email}</span>
        </div>
        <div className="flex items-center gap-2" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          <Phone size={16} />
          <span>{employee.phone}</span>
        </div>
        <div className="flex justify-between items-center" style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
          <div className="flex items-center gap-2" style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
            <Calendar size={14} />
            <span>Joined: {new Date(employee.dateOfJoining).toLocaleDateString()}</span>
          </div>
          <div style={{ fontWeight: 600, color: 'var(--primary-color)' }}>
            ${Number(employee.salary).toLocaleString()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeCard;
