import React, { useContext, useMemo } from 'react';
import { EmployeeContext } from '../context/EmployeeContext';
import EmployeeList from '../components/EmployeeList';
import { Users, Briefcase, TrendingUp, Download } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import Papa from 'papaparse';

const StatCard = ({ title, value, icon: Icon, color }) => (
  <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
    <div style={{ 
      backgroundColor: `rgba(${color}, 0.1)`, 
      color: `rgb(${color})`,
      padding: '1rem',
      borderRadius: '1rem'
    }}>
      <Icon size={28} />
    </div>
    <div>
      <h4 style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.25rem' }}>{title}</h4>
      <div style={{ fontSize: '1.8rem', fontWeight: 700, lineHeight: 1 }}>{value}</div>
    </div>
  </div>
);

const COLORS = ['#4F46E5', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

const Dashboard = () => {
  const { employees, loading, pagination } = useContext(EmployeeContext);

  const exportCSV = () => {
    // Only exporting current page data, in a real app you might want an endpoint to export ALL
    const csv = Papa.unparse(employees.map(emp => ({
      ID: emp.id,
      Name: emp.name,
      Email: emp.email,
      Phone: emp.phone,
      Department: emp.department,
      Designation: emp.designation,
      Salary: emp.salary,
      Joined: new Date(emp.dateOfJoining).toLocaleDateString()
    })));
    
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'employees_export.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const departmentData = useMemo(() => {
    const counts = {};
    employees.forEach(emp => {
      counts[emp.department] = (counts[emp.department] || 0) + 1;
    });
    return Object.keys(counts).map(key => ({
      name: key,
      count: counts[key]
    }));
  }, [employees]);

  if (loading && employees.length === 0) {
    return (
      <div className="flex justify-center items-center" style={{ height: '50vh' }}>
        <h2 style={{ color: 'var(--text-secondary)' }}>Loading Dashboard...</h2>
      </div>
    );
  }

  const totalEmployees = pagination.total || employees.length;
  const departments = new Set(employees.map(e => e.department)).size;
  const avgSalary = employees.length 
    ? Math.round(employees.reduce((acc, curr) => acc + Number(curr.salary), 0) / employees.length) 
    : 0;

  return (
    <div className="animate-fade-in">
      <div className="flex justify-between items-center" style={{ marginBottom: '2rem' }}>
        <div>
          <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Dashboard Overview</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Manage your team members and view employee statistics.</p>
        </div>
        <button onClick={exportCSV} className="btn btn-secondary" disabled={employees.length === 0}>
          <Download size={18} />
          Export CSV
        </button>
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
        gap: '1.5rem',
        marginBottom: '2.5rem'
      }}>
        <StatCard title="Total Employees" value={totalEmployees} icon={Users} color="79, 70, 229" />
        <StatCard title="Active Departments" value={departments} icon={Briefcase} color="16, 185, 129" />
        <StatCard title="Avg Salary (Current Page)" value={`$${avgSalary.toLocaleString()}`} icon={TrendingUp} color="245, 158, 11" />
      </div>

      {employees.length > 0 && (
        <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '2.5rem', height: '300px' }}>
          <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem', color: 'var(--text-secondary)' }}>Employees per Department</h3>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={departmentData}>
              <XAxis dataKey="name" stroke="var(--text-secondary)" />
              <YAxis stroke="var(--text-secondary)" allowDecimals={false} />
              <Tooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} contentStyle={{ borderRadius: '8px', background: 'var(--surface-color)', border: '1px solid var(--border-color)' }} />
              <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                {departmentData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      <EmployeeList />
    </div>
  );
};

export default Dashboard;
