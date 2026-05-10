'use client';

import React, { useState } from 'react';
import { applyForJob } from '@/app/actions/jobs';

export default function JobApplyForm({ profileId }: { profileId: string | null }) {
  const [jobUrl, setJobUrl] = useState('');
  const [isApplying, setIsApplying] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!profileId) {
      setError('Please upload a master CV first.');
      return;
    }

    setIsApplying(true);
    setError(null);

    try {
      await applyForJob(jobUrl, profileId);
      setJobUrl('');
      // Refresh to show new application in board
      window.location.reload();
    } catch (err: any) {
      setError(err.message || 'Failed to start application');
    } finally {
      setIsApplying(false);
    }
  }

  return (
    <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm">
      <h2 className="text-lg font-bold text-zinc-900 mb-2">New Application</h2>
      <p className="text-sm text-zinc-500 mb-6">
        Paste a job listing URL to automatically scrape details and tailor your CV.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="jobUrl" className="block text-xs font-bold text-zinc-400 uppercase mb-2">
            Job Listing URL
          </label>
          <input 
            id="jobUrl"
            type="url" 
            placeholder="https://linkedin.com/jobs/view/..." 
            value={jobUrl}
            onChange={(e) => setJobUrl(e.target.value)}
            required
            className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-900 transition-all text-sm"
          />
        </div>

        {error && <p className="text-xs text-red-500 mt-2">{error}</p>}

        <button 
          type="submit"
          disabled={isApplying || !profileId}
          className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors disabled:opacity-50 shadow-lg shadow-blue-100"
        >
          {isApplying ? 'Scraping & Tailoring...' : 'Auto-Apply Now'}
        </button>
      </form>
    </div>
  );
}
