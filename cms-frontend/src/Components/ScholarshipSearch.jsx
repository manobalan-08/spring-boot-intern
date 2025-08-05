import React, { useState, useEffect } from 'react';

const ScholarshipSearch = () => {
  const [scholarships, setScholarships] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchScholarships = async () => {
      const response = await fetch('/api/scholarships'); // Adjust the API endpoint as needed
      const data = await response.json();
      setScholarships(data);
    };

    fetchScholarships();
  }, []);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const filteredScholarships = scholarships.filter(scholarship =>
    scholarship.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="scholarship-search">
      <h2>Search Scholarships</h2>
      <input
        type="text"
        placeholder="Search by title"
        value={searchTerm}
        onChange={handleSearch}
      />
      <ul>
        {filteredScholarships.map(scholarship => (
          <li key={scholarship.id}>
            <h3>{scholarship.title}</h3>
            <p>{scholarship.description}</p>
            <a href={`/scholarship/${scholarship.id}`}>View Details</a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ScholarshipSearch;