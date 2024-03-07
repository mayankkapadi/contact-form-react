// utils.js

export const saveFormData = (formData) => {
  try {
    // Read existing data from localStorage (if any)
    const existingData = JSON.parse(localStorage.getItem('formData')) || [];

    // Append new form data
    existingData.push(formData);

    // Write updated data back to localStorage
    localStorage.setItem('formData', JSON.stringify(existingData));

    console.log('Form data saved successfully!');
  } catch (error) {
    console.error('Error saving form data:', error.message);
  }
};
