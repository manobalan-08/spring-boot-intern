import React from 'react';

const ScholarshipDetails = ({ scholarship }) => {
  return (
    <div className="scholarship-details">
      <h2>{scholarship.title}</h2>
      <p><strong>Description:</strong> {scholarship.description}</p>
      <p><strong>Eligibility:</strong> {scholarship.eligibility}</p>
      <p><strong>Amount:</strong> ${scholarship.amount}</p>
      <p><strong>Deadline:</strong> {scholarship.deadline}</p>
      <button className="btn btn-primary">Apply Now</button>
    </div>
  );
};

export default ScholarshipDetails;