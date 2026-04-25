import React, { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Users, UserPlus, LogOut } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const location = useLocation();
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="glass-panel" style={{ borderRadius: 0, borderTop: 0, borderLeft: 0, borderRight: 0, padding: '1rem 0', position: 'sticky', top: 0, zIndex: 100 }}>
      <div className="container flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div style={{ background: 'var(--primary-color)', padding: '0.5rem', borderRadius: '0.5rem', color: 'white' }}>
            <Users size={24} />
          </div>
          <h1 className="text-gradient" style={{ fontSize: '1.5rem', margin: 0 }}>EMS Portal</h1>
        </Link>
        
        <div className="flex items-center gap-4">
          {user ? (
            <>
              <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                Hello, <strong>{user.name}</strong>
              </span>
              <Link 
                to="/" 
                className={`btn ${location.pathname === '/' ? 'btn-primary' : 'btn-secondary'}`}
                style={{ padding: '0.5rem 1rem' }}
              >
                Dashboard
              </Link>
              <Link 
                to="/add" 
                className={`btn ${location.pathname === '/add' ? 'btn-primary' : 'btn-secondary'}`}
                style={{ padding: '0.5rem 1rem' }}
              >
                <UserPlus size={18} />
                Add Employee
              </Link>
              <button 
                onClick={logout} 
                className="btn btn-secondary"
                style={{ padding: '0.5rem 1rem' }}
              >
                <LogOut size={18} />
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="btn btn-primary" style={{ padding: '0.5rem 1.5rem' }}>
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
