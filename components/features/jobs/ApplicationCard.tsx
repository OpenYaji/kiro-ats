'use client';

import React from 'react';

interface Application {
  id: string;
  job_title: string;
  company_name: string;
  status: string;
  job_url: string;
  tailored_cv_json: any;
}

export default function ApplicationCard({ application }: { application: Application }) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ready': return 'bg-green-100 text-green-800 border-green-200';
      case 'scraping':
      case 'tailoring': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'applied': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'interviewing': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'rejected': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="bg-white p-4 rounded-lg border border-zinc-200 shadow-sm hover:shadow-md transition-shadow mb-3 group">
      <div className="flex justify-between items-start mb-2">
        <h4 className="font-semibold text-zinc-900 group-hover:text-blue-600 transition-colors truncate max-w-[150px]">
          {application.job_title || 'Untitled Position'}
        </h4>
        <span className={`text-[10px] px-2 py-0.5 rounded-full border font-medium uppercase tracking-wider ${getStatusColor(application.status)}`}>
          {application.status}
        </span>
      </div>
      
      <p className="text-sm text-zinc-500 mb-4 truncate">
        {application.company_name || 'Unknown Company'}
      </p>

      <div className="flex flex-col gap-2">
        {application.tailored_cv_json && (
          <button 
            className="w-full text-xs bg-zinc-900 text-white py-2 rounded font-medium hover:bg-zinc-800 transition-colors"
            onClick={() => {
              // In a real app, this would open a modal or download a PDF
              alert('Opening tailored CV view...');
              console.log(application.tailored_cv_json);
            }}
          >
            View Tailored CV
          </button>
        )}
        <a 
          href={application.job_url} 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-full text-center text-xs text-zinc-600 py-2 rounded border border-zinc-200 hover:bg-zinc-50 transition-colors"
        >
          View Job Link
        </a>
      </div>
    </div>
  );
}
