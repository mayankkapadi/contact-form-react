// ContactForm.js

import React, { useState } from 'react';
import './ContactForm.css';
import { saveFormData } from './utils'; // Import a utility function for saving data

const ContactForm = () => {
  const [formData, setFormData] = useState({
    title: '',
    firstName: '',
    lastName: '',
    gender: '',
    email: '',
    phone: '',
    customerNumber: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');

  const validateForm = () => {
    let newErrors = {};

    // Validation logic for required fields
    if (!formData.gender) {
      newErrors.gender = 'Gender is required';
    }
    if (!formData.title) {
      newErrors.title = 'Title is required';
    }
    if (!formData.firstName) {
      newErrors.firstName = 'First Name is required';
    }
    if (!formData.lastName) {
      newErrors.lastName = 'Last Name is required';
    }
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Validation logic for optional fields
    if (formData.phone && !/^\+\d{1,3} \d{10,}$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    // Validation logic for customerNumber field
    if (formData.customerNumber && !/^X-AB-\d{4}-\d{2}$/.test(formData.customerNumber)) {
      newErrors.customerNumber = 'Please enter a valid customer number (e.g., X-AB-1234-56)';
    }

    if (formData.message && formData.message.length > 500) {
      newErrors.message = 'Message must not exceed 500 characters';
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      // Save form data to JSON file
      saveFormData(formData);

      // Display success message
      setSuccessMessage('Form successfully submitted!');

      // Reset form data and errors after submission
      setFormData({
        gender: '',
        title: '',
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        customerNumber: '',
        message: '',
      });

      setErrors({});
    } else {
      console.log('Form validation failed');
    }
  };

  return (
    <div className="container">
      <form onSubmit={handleSubmit}>
        <h1>Contact Form</h1>

        
        {/* Title dropdown */}
        <div className={errors.title ? 'error-input' : ''}>
          <label>Title:</label>
          <select
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          >
            <option value="">Select</option>
            <option value="Prof.">Prof.</option>
            <option value="Dr.">Dr.</option>
            <option value="NoTitle">No Title</option>
          </select>
          {errors.title && <div className="error-message">{errors.title}</div>}
        </div>

        {/* First Name text field */}
        <div className={errors.firstName ? 'error-input' : ''}>
          <label>First Name:</label>
          <input
            type="text"
            value={formData.firstName}
            onChange={(e) =>
              setFormData({ ...formData, firstName: e.target.value })
            }
          />
          {errors.firstName && <div className="error-message">{errors.firstName}</div>}
        </div>

        {/* Last Name text field */}
        <div className={errors.lastName ? 'error-input' : ''}>
          <label>Last Name:</label>
          <input
            type="text"
            value={formData.lastName}
            onChange={(e) =>
              setFormData({ ...formData, lastName: e.target.value })
            }
          />
          {errors.lastName && <div className="error-message">{errors.lastName}</div>}
        </div>

            {/* Gender dropdown */}
        <div className={errors.gender ? 'error-input' : ''}>
          <label>Gender:</label>
          <select
            value={formData.gender}
            onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
          >
            <option value="">Select</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
          {errors.gender && <div className="error-message">{errors.gender}</div>}
        </div>


        {/* Email text field */}
        <div className={errors.email ? 'error-input' : ''}>
          <label>Email:</label>
          <input
            type="text"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
          />
          {errors.email && <div className="error-message">{errors.email}</div>}
        </div>

        {/* Phone Number text field */}
        <div className={errors.phone ? 'error-input' : ''}>
          <label>Phone Number:</label>
          <input
            type="text"
            value={formData.phone}
            onChange={(e) =>
              setFormData({ ...formData, phone: e.target.value })
            }
          />
          {errors.phone && <div className="error-message">{errors.phone}</div>}
        </div>

        {/* Customer Number text field */}
        <div className={errors.customerNumber ? 'error-input' : ''}>
          <label>Customer Number:</label>
          <input
            type="text"
            value={formData.customerNumber}
            onChange={(e) =>
              setFormData({ ...formData, customerNumber: e.target.value })
            }
          />
          {errors.customerNumber && <div className="error-message">{errors.customerNumber}</div>}
        </div>

        {/* Message text field */}
        <div className={errors.message ? 'error-input' : ''}>
          <label>Message:</label>
          <textarea
            value={formData.message}
            onChange={(e) =>
              setFormData({ ...formData, message: e.target.value })
            }
          />
          {errors.message && <div className="error-message">{errors.message}</div>}
        </div>

        {/* Submit button */}
        <div>
          <button type="submit">Submit</button>
        </div>

        {/* Display success message */}
        {successMessage && <div className="success-message">{successMessage}</div>}
      </form>
    </div>
  );
};

export default ContactForm;
