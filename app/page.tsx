import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-col items-center justify-center flex-1 px-4 py-16 text-center sm:px-16">
        <div className="mb-8 p-4 bg-blue-600 rounded-2xl shadow-xl">
           <span className="text-4xl font-bold text-white">Kira Agent</span>
        </div>
        
        <h1 className="max-w-2xl mb-6 text-5xl font-extrabold tracking-tight text-black dark:text-zinc-50 sm:text-6xl">
          Automate Your Job Hunt with <span className="text-blue-600">AI Intelligence</span>
        </h1>
        
        <p className="max-w-xl mb-10 text-xl leading-relaxed text-zinc-600 dark:text-zinc-400">
          The ultimate #KiroNexus hackathon tool. Normalize messy CVs, scrape job listings, 
          and generate perfectly tailored resumes in seconds.
        </p>
        
        <div className="flex flex-col gap-4 sm:flex-row">
          <Link
            href="/dashboard"
            className="flex items-center justify-center h-14 px-8 text-lg font-bold text-white bg-blue-600 rounded-full transition-all hover:bg-blue-700 hover:scale-105 active:scale-95 shadow-lg"
          >
            Go to Dashboard
          </Link>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center h-14 px-8 text-lg font-bold text-black bg-white border-2 border-zinc-200 rounded-full transition-all hover:bg-zinc-100 dark:bg-zinc-900 dark:text-white dark:border-zinc-800"
          >
            View on GitHub
          </a>
        </div>
        
        <div className="grid grid-cols-1 gap-8 mt-20 text-left sm:grid-cols-3 sm:max-w-4xl">
          <div className="p-6 bg-white rounded-xl shadow-sm dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800">
            <h3 className="mb-2 text-xl font-bold text-blue-600">Normalize</h3>
            <p className="text-zinc-600 dark:text-zinc-400">Convert any messy CV text or PDF into a clean, structured JSON profile automatically.</p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow-sm dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800">
            <h3 className="mb-2 text-xl font-bold text-blue-600">Tailor</h3>
            <p className="text-zinc-600 dark:text-zinc-400">Gemini AI rewrites your experience to perfectly match the job requirements in real-time.</p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow-sm dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800">
            <h3 className="mb-2 text-xl font-bold text-blue-600">Track</h3>
            <p className="text-zinc-600 dark:text-zinc-400">Keep track of every application status with our integrated Kanban-style dashboard.</p>
          </div>
        </div>
      </main>
      
      <footer className="py-8 text-center text-zinc-400 border-t border-zinc-100 dark:border-zinc-900">
        Built with ❤️ for #KiroNexus #KiroAI #AWSCCQCU
      </footer>
    </div>
  );
}
