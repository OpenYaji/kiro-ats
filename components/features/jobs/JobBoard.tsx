'use client';

import React from 'react';
import ApplicationCard from './ApplicationCard';

interface Application {
  id: string;
  job_title: string;
  company_name: string;
  status: string;
  job_url: string;
  tailored_cv_json: any;
}

export default function JobBoard({ applications }: { applications: Application[] }) {
  const columns = [
    { name: 'Draft', status: ['draft', 'scraping', 'tailoring'] },
    { name: 'Ready', status: ['ready'] },
    { name: 'Applied', status: ['applied'] },
    { name: 'Interviewing', status: ['interviewing'] }
  ];

  return (
    <div className="flex gap-6 overflow-x-auto pb-6 scrollbar-hide">
      {columns.map(col => {
        const columnApps = applications.filter(app => col.status.includes(app.status));
        
        return (
          <div key={col.name} className="flex-shrink-0 w-80">
            <div className="flex items-center justify-between mb-4 px-2">
              <h3 className="font-bold text-zinc-900 flex items-center gap-2">
                {col.name}
                <span className="text-xs bg-zinc-100 text-zinc-500 px-2 py-0.5 rounded-full">
                  {columnApps.length}
                </span>
              </h3>
            </div>
            
            <div className="bg-zinc-50/50 p-2 rounded-xl border border-zinc-100 min-h-[500px]">
              {columnApps.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-32 text-zinc-400 border-2 border-dashed border-zinc-200 rounded-lg">
                  <p className="text-xs">No applications here</p>
                </div>
              ) : (
                columnApps.map(app => (
                  <ApplicationCard key={app.id} application={app} />
                ))
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
