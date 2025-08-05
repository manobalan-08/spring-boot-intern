import React, { useState } from 'react';

const ScholarshipForm = () => {
  const [formData, setFormData] = useState({
    applicantName: '',
    scholarshipDetails: '',
    status: 'Pending',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/scholarships', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        alert('Scholarship application submitted successfully!');
        setFormData({
          applicantName: '',
          scholarshipDetails: '',
          status: 'Pending',
        });
      } else {
        alert('Failed to submit application. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting application:', error);
      alert('An error occurred. Please try again later.');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="applicantName">Applicant Name</label>
        <input
          type="text"
          className="form-control"
          id="applicantName"
          name="applicantName"
          value={formData.applicantName}
          onChange={handleChange}
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="scholarshipDetails">Scholarship Details</label>
        <textarea
          className="form-control"
          id="scholarshipDetails"
          name="scholarshipDetails"
          value={formData.scholarshipDetails}
          onChange={handleChange}
          required
        />
      </div>
      <button type="submit" className="btn btn-primary">Apply</button>
    </form>
  );
};

export default ScholarshipForm;