import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import JobBoard from '@/components/features/jobs/JobBoard';
import CVUploadForm from '@/components/features/jobs/CVUploadForm';
import JobApplyForm from '@/components/features/jobs/JobApplyForm';

export default async function DashboardPage() {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/');
  }

  // Fetch profile
  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('user_id', user.id)
    .single();

  // Fetch applications
  const { data: applications } = await supabase
    .from('applications')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">Job Tracker</h1>
            <p className="text-zinc-500">Manage and automate your job search.</p>
          </div>
          <div className="flex items-center gap-2">
             <div className="bg-white dark:bg-zinc-900 p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 shadow-sm">
                <p className="text-xs font-bold text-zinc-400 uppercase">User</p>
                <p className="text-sm font-medium truncate max-w-[150px]">{user.email}</p>
             </div>
          </div>
        </header>

        {/* Top Section: Forms */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <CVUploadForm hasCV={!!profile} />
          <JobApplyForm profileId={profile?.id || null} />
        </div>

        {/* Bottom Section: Kanban Board */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-zinc-900 dark:text-white">Application Pipeline</h2>
            <div className="flex gap-2 text-xs font-medium text-zinc-500">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 bg-blue-500 rounded-full"></span> Processing
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span> Ready
              </span>
            </div>
          </div>
          
          <JobBoard applications={applications || []} />
        </section>
      </div>
    </div>
  );
}
