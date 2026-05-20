// ContactForm.js

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import './ContactForm.css';
import { saveFormData } from './utils'; // Import a utility function for saving data

const ContactForm = () => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const [successMessage, setSuccessMessage] = useState('');

  const onSubmit = (data) => {
    // Save form data to JSON file
    saveFormData(data);

    // Display success message
    setSuccessMessage('Form successfully submitted!');

    // Reset form data and errors after submission
    reset();
  };

  const onError = (errors, e) => {
    console.log('Form validation failed');
  };

  return (
    <div className="container">
      <form onSubmit={handleSubmit(onSubmit, onError)}>
        <h1>Contact Form</h1>

        {/* Title dropdown */}
        <div className={errors.title ? 'error-input' : ''}>
          <label>Title:</label>
          <select
            {...register('title', { required: 'Title is required' })}
          >
            <option value="">Select</option>
            <option value="Prof.">Prof.</option>
            <option value="Dr.">Dr.</option>
            <option value="NoTitle">No Title</option>
          </select>
          {errors.title && <div className="error-message">{errors.title.message}</div>}
        </div>

        {/* First Name text field */}
        <div className={errors.firstName ? 'error-input' : ''}>
          <label>First Name:</label>
          <input
            type="text"
            {...register('firstName', { required: 'First Name is required' })}
          />
          {errors.firstName && <div className="error-message">{errors.firstName.message}</div>}
        </div>

        {/* Last Name text field */}
        <div className={errors.lastName ? 'error-input' : ''}>
          <label>Last Name:</label>
          <input
            type="text"
            {...register('lastName', { required: 'Last Name is required' })}
          />
          {errors.lastName && <div className="error-message">{errors.lastName.message}</div>}
        </div>

        {/* Gender dropdown */}
        <div className={errors.gender ? 'error-input' : ''}>
          <label>Gender:</label>
          <select
            {...register('gender', { required: 'Gender is required' })}
          >
            <option value="">Select</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
          {errors.gender && <div className="error-message">{errors.gender.message}</div>}
        </div>

        {/* Email text field */}
        <div className={errors.email ? 'error-input' : ''}>
          <label>Email:</label>
          <input
            type="text"
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /\S+@\S+\.\S+/,
                message: 'Please enter a valid email address'
              }
            })}
          />
          {errors.email && <div className="error-message">{errors.email.message}</div>}
        </div>

        {/* Phone Number text field */}
        <div className={errors.phone ? 'error-input' : ''}>
          <label>Phone Number:</label>
          <input
            type="text"
            {...register('phone', {
              pattern: {
                value: /^\+\d{1,3} \d{10,}$/,
                message: 'Please enter a valid phone number'
              }
            })}
          />
          {errors.phone && <div className="error-message">{errors.phone.message}</div>}
        </div>

        {/* Customer Number text field */}
        <div className={errors.customerNumber ? 'error-input' : ''}>
          <label>Customer Number:</label>
          <input
            type="text"
            {...register('customerNumber', {
              pattern: {
                value: /^X-AB-\d{4}-\d{2}$/,
                message: 'Please enter a valid customer number (e.g., X-AB-1234-56)'
              }
            })}
          />
          {errors.customerNumber && <div className="error-message">{errors.customerNumber.message}</div>}
        </div>

        {/* Message text field */}
        <div className={errors.message ? 'error-input' : ''}>
          <label>Message:</label>
          <textarea
            {...register('message', {
              maxLength: {
                value: 500,
                message: 'Message must not exceed 500 characters'
              }
            })}
          />
          {errors.message && <div className="error-message">{errors.message.message}</div>}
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
