// components/features/jobs/JobBoard.tsx
import React from 'react';

export default function JobBoard({ applications }: { applications: any[] }) {
  const columns = ['Draft', 'Ready', 'Applied', 'Interviewing'];
  return (
    <div className="flex gap-4 p-4 overflow-x-auto">
      {columns.map(col => (
        <div key={col} className="w-64 bg-gray-100 p-4 rounded shadow-sm">
          <h3 className="font-bold mb-4">{col}</h3>
          {/* Card rendering logic goes here */}
        </div>
      ))}
    </div>
  );
}
