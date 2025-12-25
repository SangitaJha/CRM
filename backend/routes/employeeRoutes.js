const express = require('express');
const router = express.Router();
const Employee = require('../models/Employee');

// POST /api/employees/add
router.post('/add', async (req, res) => {
    try {
        const newEmployee = new Employee(req.body);
        await newEmployee.save();
        res.status(201).json({ message: 'Employee added successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});

// GET /api/employees/view
router.get('/view', async (req, res) => {
    try {
        const employees = await Employee.find({});
        res.status(200).json(employees);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});

// PUT /api/employees/edit/:id
// ... logic for update
// DELETE /api/employees/delete/:id
// ... logic for delete

module.exports = router;