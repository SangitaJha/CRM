// Example Mongoose Schema
const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String },
    designation: { type: String },
    joiningDate: { type: Date },
    password: { type: String, required: true }, // Store as hashed password!
});

module.exports = mongoose.model('Employee', employeeSchema);