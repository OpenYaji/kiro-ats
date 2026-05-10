import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen bg-zinc-50 dark:bg-black">
      <header className="flex items-center justify-between px-8 h-16 bg-white dark:bg-zinc-900 border-b border-zinc-100 dark:border-zinc-800">
        <Link href="/" className="text-xl font-extrabold text-blue-600">
          Kira Agent
        </Link>
        <nav className="flex items-center gap-6">
          <Link href="/dashboard" className="text-sm font-medium hover:text-blue-600">
            Dashboard
          </Link>
          <div className="w-8 h-8 bg-zinc-200 dark:bg-zinc-800 rounded-full" />
        </nav>
      </header>
      <main className="flex-1">
        {children}
      </main>
    </div>
  );
}
