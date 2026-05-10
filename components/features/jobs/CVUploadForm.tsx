'use client';

import React, { useState } from 'react';
import { uploadCV } from '@/app/actions/jobs';

export default function CVUploadForm({ hasCV }: { hasCV: boolean }) {
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  async function handleUpload(formData: FormData) {
    setIsUploading(true);
    setError(null);
    setSuccess(false);
    
    try {
      await uploadCV(formData);
      setSuccess(true);
      // Refresh the page to show updated CV status
      window.location.reload();
    } catch (err: any) {
      setError(err.message || 'Failed to upload CV');
    } finally {
      setIsUploading(false);
    }
  }

  return (
    <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-zinc-900">Master CV</h2>
        {hasCV ? (
          <span className="text-[10px] bg-green-100 text-green-700 px-2 py-1 rounded-full font-bold uppercase">
            Active
          </span>
        ) : (
          <span className="text-[10px] bg-zinc-100 text-zinc-500 px-2 py-1 rounded-full font-bold uppercase">
            Missing
          </span>
        )}
      </div>
      
      <p className="text-sm text-zinc-500 mb-6">
        {hasCV 
          ? 'Your master CV is active. Upload a new one to update your profile.' 
          : 'Upload your master CV in PDF format to start tailoring applications.'}
      </p>

      <form action={handleUpload} className="space-y-4">
        <div className="relative group">
          <input 
            type="file" 
            name="cv" 
            accept=".pdf"
            required
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          />
          <div className="border-2 border-dashed border-zinc-200 rounded-xl py-8 px-4 text-center group-hover:border-zinc-300 transition-colors">
            <p className="text-sm text-zinc-600 font-medium">Click to upload or drag & drop</p>
            <p className="text-xs text-zinc-400 mt-1">PDF files only (max 5MB)</p>
          </div>
        </div>

        {error && <p className="text-xs text-red-500 mt-2">{error}</p>}
        {success && <p className="text-xs text-green-500 mt-2">CV uploaded successfully!</p>}

        <button 
          type="submit"
          disabled={isUploading}
          className="w-full bg-zinc-900 text-white py-3 rounded-xl font-bold hover:bg-zinc-800 transition-colors disabled:opacity-50"
        >
          {isUploading ? 'Processing...' : 'Upload CV'}
        </button>
      </form>
    </div>
  );
}
