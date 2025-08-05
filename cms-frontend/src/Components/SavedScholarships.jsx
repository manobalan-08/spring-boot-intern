import React, { useEffect, useState } from 'react';

const SavedScholarships = () => {
  const [savedScholarships, setSavedScholarships] = useState([]);

  useEffect(() => {
    const fetchSavedScholarships = async () => {
      try {
        const response = await fetch('/api/scholarships/saved'); // Adjust the API endpoint as needed
        const data = await response.json();
        setSavedScholarships(data);
      } catch (error) {
        console.error('Error fetching saved scholarships:', error);
      }
    };

    fetchSavedScholarships();
  }, []);

  return (
    <div className="saved-scholarships">
      <h2>Saved Scholarships</h2>
      {savedScholarships.length === 0 ? (
        <p>No saved scholarships found.</p>
      ) : (
        <ul>
          {savedScholarships.map((scholarship) => (
            <li key={scholarship.id}>
              <h3>{scholarship.title}</h3>
              <p>{scholarship.description}</p>
              <a href={`/scholarship/${scholarship.id}`}>View Details</a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SavedScholarships;