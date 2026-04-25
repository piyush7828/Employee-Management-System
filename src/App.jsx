import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { EmployeeProvider } from './context/EmployeeContext';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import AddEmployeePage from './pages/AddEmployeePage';
import EditEmployeePage from './pages/EditEmployeePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <AuthProvider>
      <EmployeeProvider>
        <Router>
          <div className="app-container">
            <Toaster position="top-right" />
            <Navbar />
            <main className="main-content">
              <div className="container">
                <Routes>
                  {/* Public Routes */}
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/register" element={<RegisterPage />} />
                  
                  {/* Protected Routes */}
                  <Route element={<ProtectedRoute />}>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/add" element={<AddEmployeePage />} />
                    <Route path="/edit/:id" element={<EditEmployeePage />} />
                  </Route>
                </Routes>
              </div>
            </main>
          </div>
        </Router>
      </EmployeeProvider>
    </AuthProvider>
  );
}

export default App;
