import React, { useContext, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import EmployeeForm from '../components/EmployeeForm';
import { EmployeeContext } from '../context/EmployeeContext';

const EditEmployeePage = () => {
  const { id } = useParams();
  const { getEmployeeById, updateEmployee } = useContext(EmployeeContext);
  const navigate = useNavigate();
  const [initialData, setInitialData] = useState(null);

  useEffect(() => {
    const employee = getEmployeeById(id);
    if (employee) {
      setInitialData(employee);
    } else {
      // If employee not found, redirect to home
      navigate('/');
    }
  }, [id, getEmployeeById, navigate]);

  const handleUpdateSubmit = (formData) => {
    updateEmployee(id, formData);
    navigate('/');
  };

  if (!initialData) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <EmployeeForm title="Edit Employee Details" initialData={initialData} onSubmit={handleUpdateSubmit} />
    </div>
  );
};

export default EditEmployeePage;
