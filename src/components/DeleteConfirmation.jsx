import React from 'react';
import { AlertTriangle, X } from 'lucide-react';

const DeleteConfirmation = ({ isOpen, onClose, onConfirm, employeeName }) => {
  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      backdropFilter: 'blur(4px)'
    }}>
      <div className="glass-panel animate-fade-in" style={{ 
        width: '100%', 
        maxWidth: '400px', 
        padding: '2rem',
        backgroundColor: 'var(--surface-color)',
        boxShadow: 'var(--shadow-lg)'
      }}>
        <div className="flex justify-between items-start" style={{ marginBottom: '1.5rem' }}>
          <div className="flex items-center gap-3">
            <div style={{ 
              backgroundColor: 'rgba(239, 68, 68, 0.1)', 
              color: 'var(--danger-color)',
              padding: '0.75rem',
              borderRadius: '50%'
            }}>
              <AlertTriangle size={24} />
            </div>
            <h3 style={{ margin: 0, fontSize: '1.25rem' }}>Delete Employee</h3>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}>
            <X size={20} />
          </button>
        </div>
        
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
          Are you sure you want to delete the record for <strong style={{ color: 'var(--text-primary)' }}>{employeeName}</strong>? This action cannot be undone.
        </p>

        <div className="flex justify-end gap-3">
          <button onClick={onClose} className="btn btn-secondary">
            Cancel
          </button>
          <button onClick={onConfirm} className="btn btn-danger">
            Delete Record
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmation;
