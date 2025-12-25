import React, { useState } => 'react';
import axios from 'axios';

const AddEmployee = () => {
    const [formData, setFormData] = useState({ /* ... fields */ });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('/api/employees/add', formData);
            alert(response.data.message);
            // Clear form and potentially refresh recent employees list
        } catch (error) {
            console.error('Error adding employee:', error);
            alert('Failed to add employee.');
        }
    };
    
    return (
        <form onSubmit={handleSubmit}>
            {/* Input fields for Username, Email, Phone, Designation, Joining Date, Password */}
            <button type="submit">Add Employee</button>
        </form>
    );
};
export default AddEmployee;