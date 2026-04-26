const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory data storage (for demo purposes)
let employees = [
  { _id: '1', name: 'John Doe', email: 'john@example.com', department: 'Engineering', position: 'Developer' },
  { _id: '2', name: 'Jane Smith', email: 'jane@example.com', department: 'HR', position: 'Manager' }
];

let departments = [
  { _id: '1', name: 'Engineering', description: 'Software development team' },
  { _id: '2', name: 'HR', description: 'Human resources department' }
];

let salaries = [
  { _id: '1', employee: 'John Doe', amount: '75000', month: 'January' },
  { _id: '2', employee: 'Jane Smith', amount: '80000', month: 'January' }
];

// Helper function to generate IDs
let nextId = 3;
function generateId() {
  return (nextId++).toString();
}

// API Routes

// Employees
app.get('/api/employees', (req, res) => {
  res.json(employees);
});

app.get('/api/employees/:id', (req, res) => {
  const employee = employees.find(e => e._id === req.params.id);
  if (employee) {
    res.json(employee);
  } else {
    res.status(404).json({ error: 'Employee not found' });
  }
});

app.post('/api/employees', (req, res) => {
  const newEmployee = { ...req.body, _id: generateId() };
  employees.push(newEmployee);
  res.status(201).json(newEmployee);
});

app.put('/api/employees/:id', (req, res) => {
  const index = employees.findIndex(e => e._id === req.params.id);
  if (index !== -1) {
    employees[index] = { ...req.body, _id: req.params.id };
    res.json(employees[index]);
  } else {
    res.status(404).json({ error: 'Employee not found' });
  }
});

app.delete('/api/employees/:id', (req, res) => {
  const index = employees.findIndex(e => e._id === req.params.id);
  if (index !== -1) {
    employees.splice(index, 1);
    res.status(204).send();
  } else {
    res.status(404).json({ error: 'Employee not found' });
  }
});

// Departments
app.get('/api/departments', (req, res) => {
  res.json(departments);
});

app.get('/api/departments/:id', (req, res) => {
  const department = departments.find(d => d._id === req.params.id);
  if (department) {
    res.json(department);
  } else {
    res.status(404).json({ error: 'Department not found' });
  }
});

app.post('/api/departments', (req, res) => {
  const newDepartment = { ...req.body, _id: generateId() };
  departments.push(newDepartment);
  res.status(201).json(newDepartment);
});

app.put('/api/departments/:id', (req, res) => {
  const index = departments.findIndex(d => d._id === req.params.id);
  if (index !== -1) {
    departments[index] = { ...req.body, _id: req.params.id };
    res.json(departments[index]);
  } else {
    res.status(404).json({ error: 'Department not found' });
  }
});

app.delete('/api/departments/:id', (req, res) => {
  const index = departments.findIndex(d => d._id === req.params.id);
  if (index !== -1) {
    departments.splice(index, 1);
    res.status(204).send();
  } else {
    res.status(404).json({ error: 'Department not found' });
  }
});

// Salaries
app.get('/api/salaries', (req, res) => {
  res.json(salaries);
});

app.get('/api/salaries/:id', (req, res) => {
  const salary = salaries.find(s => s._id === req.params.id);
  if (salary) {
    res.json(salary);
  } else {
    res.status(404).json({ error: 'Salary record not found' });
  }
});

app.post('/api/salaries', (req, res) => {
  const newSalary = { ...req.body, _id: generateId() };
  salaries.push(newSalary);
  res.status(201).json(newSalary);
});

app.put('/api/salaries/:id', (req, res) => {
  const index = salaries.findIndex(s => s._id === req.params.id);
  if (index !== -1) {
    salaries[index] = { ...req.body, _id: req.params.id };
    res.json(salaries[index]);
  } else {
    res.status(404).json({ error: 'Salary record not found' });
  }
});

app.delete('/api/salaries/:id', (req, res) => {
  const index = salaries.findIndex(s => s._id === req.params.id);
  if (index !== -1) {
    salaries.splice(index, 1);
    res.status(204).send();
  } else {
    res.status(404).json({ error: 'Salary record not found' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`EPMS Backend server running on http://localhost:${PORT}`);
});