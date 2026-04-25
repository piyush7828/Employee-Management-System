import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import EmployeeForm from '../components/EmployeeForm';
import { EmployeeContext } from '../context/EmployeeContext';

const AddEmployeePage = () => {
  const { addEmployee } = useContext(EmployeeContext);
  const navigate = useNavigate();

  const handleAddSubmit = (formData) => {
    addEmployee(formData);
    navigate('/');
  };

  return (
    <div>
      <EmployeeForm title="Add New Employee" onSubmit={handleAddSubmit} />
    </div>
  );
};

export default AddEmployeePage;
