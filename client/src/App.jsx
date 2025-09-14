import React, { useState, useEffect } from 'react';
import axios from 'axios';
import JobForm from './components/JobForm';
import JobList from './components/JobList';

function App() {
  const [jobs, setJobs] = useState([]);

  const fetchJobs = async () => {
    const res = await axios.get('http://localhost:5000/api/jobs');
    setJobs(res.data);
  };

  useEffect(() => { fetchJobs(); }, []);

  const addJob = async (job) => {
    await axios.post('http://localhost:5000/api/jobs', job);
    fetchJobs();
  };

  const deleteJob = async (id) => {
    await axios.delete(`http://localhost:5000/api/jobs/${id}`);
    fetchJobs();
  };

  const updateJob = async (id, updated) => {
    await axios.put(`http://localhost:5000/api/jobs/${id}`, updated);
    fetchJobs();
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-blue-600 text-white py-4 shadow">
        <h1 className="text-center text-2xl font-bold">Job Tracker Fullstack</h1>
      </header>
      <main className="max-w-4xl mx-auto p-6">
        <div className="bg-white shadow rounded-lg p-6 mb-6">
          <JobForm addJob={addJob} />
        </div>
        <JobList jobs={jobs} deleteJob={deleteJob} updateJob={updateJob} />
      </main>
    </div>
  );
}

export default App;
