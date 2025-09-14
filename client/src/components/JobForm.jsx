import React, { useState } from 'react';

function JobForm({ addJob }) {
  const [company, setCompany] = useState('');
  const [title, setTitle] = useState('');
  const [status, setStatus] = useState('Applied');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!company || !title) return;
    addJob({ company, title, status, date: new Date().toLocaleDateString() });
    setCompany(''); setTitle(''); setStatus('Applied');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex space-x-4">
        <input type="text" placeholder="Company" value={company} onChange={e => setCompany(e.target.value)} className="flex-1 border rounded-lg px-3 py-2" required />
        <input type="text" placeholder="Job Title" value={title} onChange={e => setTitle(e.target.value)} className="flex-1 border rounded-lg px-3 py-2" required />
      </div>
      <div className="flex items-center space-x-4">
        <select value={status} onChange={e => setStatus(e.target.value)} className="border rounded-lg px-3 py-2">
          <option>Applied</option><option>Interviewing</option><option>Offer</option><option>Rejected</option>
        </select>
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">Add Job</button>
      </div>
    </form>
  );
}

export default JobForm;
