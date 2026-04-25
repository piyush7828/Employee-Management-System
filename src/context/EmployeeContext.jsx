import React, { createContext, useState, useEffect, useContext, useCallback } from 'react';
import toast from 'react-hot-toast';
import { AuthContext } from './AuthContext';

export const EmployeeContext = createContext();

export const EmployeeProvider = ({ children }) => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });
  const { user } = useContext(AuthContext);

  const getAuthHeaders = () => {
    if (!user || !user.token) return {};
    return {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${user.token}`
    };
  };

  const fetchEmployees = useCallback(async (page = 1, limit = 10) => {
    if (!user) return;
    setLoading(true);
    try {
      const response = await fetch(`/api/employees?page=${page}&limit=${limit}`, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      if (response.ok) {
        const data = await response.json();
        setEmployees(data.employees);
        setPagination(data.pagination);
      } else {
        const errorData = await response.json();
        toast.error(errorData.message || 'Failed to fetch employees');
      }
    } catch (error) {
      toast.error('Error fetching employees');
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (user) {
      fetchEmployees(1);
    } else {
      setEmployees([]);
    }
  }, [user, fetchEmployees]);

  const addEmployee = async (employeeData) => {
    try {
      const response = await fetch('/api/employees', {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(employeeData)
      });
      if (response.ok) {
        toast.success('Employee added successfully!');
        // Refresh the list to reflect new data and pagination correctly
        fetchEmployees(pagination.page);
        return true;
      } else {
        const errorData = await response.json();
        toast.error(errorData.message || 'Failed to add employee');
        return false;
      }
    } catch (error) {
      toast.error('Network error while adding employee');
      return false;
    }
  };

  const updateEmployee = async (id, updatedData) => {
    try {
      const response = await fetch(`/api/employees/${id}`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify(updatedData)
      });
      if (response.ok) {
        const updatedEmployee = await response.json();
        setEmployees(
          employees.map((emp) => (emp.id === id ? updatedEmployee : emp))
        );
        toast.success('Employee updated successfully!');
        return true;
      } else {
        const errorData = await response.json();
        toast.error(errorData.message || 'Failed to update employee');
        return false;
      }
    } catch (error) {
      toast.error('Network error while updating employee');
      return false;
    }
  };

  const deleteEmployee = async (id) => {
    try {
      const response = await fetch(`/api/employees/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders()
      });
      if (response.ok) {
        setEmployees(employees.filter((emp) => emp.id !== id));
        toast.success('Employee deleted successfully!');
        fetchEmployees(pagination.page);
      } else {
        const errorData = await response.json();
        toast.error(errorData.message || 'Failed to delete employee');
      }
    } catch (error) {
      toast.error('Network error while deleting employee');
    }
  };

  const getEmployeeById = (id) => {
    return employees.find((emp) => emp.id === id);
  };

  return (
    <EmployeeContext.Provider
      value={{
        employees,
        addEmployee,
        updateEmployee,
        deleteEmployee,
        getEmployeeById,
        loading,
        fetchEmployees,
        pagination
      }}
    >
      {children}
    </EmployeeContext.Provider>
  );
};
