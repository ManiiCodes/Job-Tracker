import React from 'react';

function JobList({ jobs, deleteJob, updateJob }) {
  if (jobs.length === 0) return <p className="text-center text-gray-500">No jobs added yet.</p>;

  return (
    <div className="grid gap-4">
      {jobs.map(job => (
        <div key={job._id} className="bg-white shadow rounded-lg p-4 flex justify-between items-center">
          <div>
            <h3 className="font-bold text-lg">{job.title}</h3>
            <p className="text-gray-600">at {job.company}</p>
            <p className="text-sm text-gray-500">Applied on: {job.date}</p>
          </div>
          <div className="flex items-center space-x-4">
            <span className="px-3 py-1 text-sm rounded-full bg-blue-100 text-blue-800">{job.status}</span>
            <button onClick={() => deleteJob(job._id)} className="text-red-500 hover:text-red-700">Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default JobList;
