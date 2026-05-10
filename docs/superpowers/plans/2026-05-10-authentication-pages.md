# Authentication Pages Implementation Plan

> **For Gemini:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Implement Login and Signup pages to provide a secure entry point for the Kira Agent, resolving the current "login not found" redirects.

**Architecture:** Use Supabase Auth with Next.js Server Actions for authentication. Create public routes for `/login` and `/signup` using Tailwind CSS for a modern, consistent UI.

**Tech Stack:** Next.js 16, Supabase Auth, Tailwind CSS.

---

### Task 1: Auth Server Actions

**Files:**
- Create: `app/actions/auth.ts`

**Step 1: Implement login and signup actions**

```typescript
// app/actions/auth.ts
'use server';

import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

export async function login(formData: FormData) {
  const supabase = await createClient();
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    return redirect(`/login?error=${encodeURIComponent(error.message)}`);
  }

  return redirect('/dashboard');
}

export async function signInWithOAuth(provider: 'google' | 'github') {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider,
    options: {
      redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/api/auth/callback`,
    },
  });

  if (error) {
    return redirect(`/login?error=${encodeURIComponent(error.message)}`);
  }

  if (data.url) {
    return redirect(data.url);
  }
}

export async function signup(formData: FormData) {
// ... existing code ...

  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/api/auth/callback`,
    },
  });

  if (error) {
    return redirect(`/signup?error=${encodeURIComponent(error.message)}`);
  }

  return redirect('/login?message=Check your email to confirm your account');
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  return redirect('/');
}
```

**Step 2: Commit**

```bash
git add app/actions/auth.ts
git commit -m "feat(auth): add login, signup, and signout server actions"
```

---

### Task 2: Login Page UI

**Files:**
- Create: `app/login/page.tsx`

**Step 1: Implement the login form**

```tsx
// app/login/page.tsx
import Link from 'next/link';
import { login, signInWithOAuth } from '@/app/actions/auth';

export default function LoginPage({
  searchParams,
}: {
  searchParams: { error?: string; message?: string };
}) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-zinc-50 dark:bg-black px-4">
      <div className="w-full max-w-md p-8 bg-white dark:bg-zinc-900 rounded-2xl shadow-xl border border-zinc-200 dark:border-zinc-800">
        <h1 className="text-2xl font-bold text-center mb-6 text-zinc-900 dark:text-white">Welcome Back</h1>
        
        {/* Social Auth Buttons */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <form action={() => signInWithOAuth('google')}>
            <button className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-zinc-200 dark:border-zinc-700 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors">
              <span className="font-medium text-sm">Google</span>
            </button>
          </form>
          <form action={() => signInWithOAuth('github')}>
            <button className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-zinc-200 dark:border-zinc-700 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors">
              <span className="font-medium text-sm">GitHub</span>
            </button>
          </form>
        </div>

        <div className="relative mb-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-zinc-200 dark:border-zinc-700"></div>
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-white dark:bg-zinc-900 px-2 text-zinc-500">Or continue with email</span>
          </div>
        </div>

        <form action={login} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input 
              name="email" 
              type="email" 
              required 
              placeholder="you@example.com"
              className="w-full px-4 py-2 rounded-lg border dark:bg-zinc-800 dark:border-zinc-700 text-sm" 
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input 
              name="password" 
              type="password" 
              required 
              placeholder="••••••••"
              className="w-full px-4 py-2 rounded-lg border dark:bg-zinc-800 dark:border-zinc-700 text-sm" 
            />
          </div>

          {searchParams?.error && (
            <p className="text-sm text-red-500">{searchParams.error}</p>
          )}
          {searchParams?.message && (
            <p className="text-sm text-green-500">{searchParams.message}</p>
          )}

          <button className="w-full bg-blue-600 text-white py-2 rounded-lg font-bold hover:bg-blue-700 transition-colors">
            Sign In
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-zinc-600 dark:text-zinc-400">
          Don't have an account?{' '}
          <Link href="/signup" className="text-blue-600 font-bold hover:underline">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}
```

**Step 2: Commit**

```bash
git add app/login/page.tsx
git commit -m "feat(ui): add login page"
```

---

### Task 3: Signup Page UI

**Files:**
- Create: `app/signup/page.tsx`

**Step 1: Implement the signup form**

```tsx
// app/signup/page.tsx
import Link from 'next/link';
import { signup, signInWithOAuth } from '@/app/actions/auth';

export default function SignupPage({
  searchParams,
}: {
  searchParams: { error?: string };
}) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-zinc-50 dark:bg-black px-4">
      <div className="w-full max-w-md p-8 bg-white dark:bg-zinc-900 rounded-2xl shadow-xl border border-zinc-200 dark:border-zinc-800">
        <h1 className="text-2xl font-bold text-center mb-6 text-zinc-900 dark:text-white">Create Account</h1>

        {/* Social Auth Buttons */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <form action={() => signInWithOAuth('google')}>
            <button className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-zinc-200 dark:border-zinc-700 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors">
              <span className="font-medium text-sm">Google</span>
            </button>
          </form>
          <form action={() => signInWithOAuth('github')}>
            <button className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-zinc-200 dark:border-zinc-700 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors">
              <span className="font-medium text-sm">GitHub</span>
            </button>
          </form>
        </div>

        <div className="relative mb-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-zinc-200 dark:border-zinc-700"></div>
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-white dark:bg-zinc-900 px-2 text-zinc-500">Or continue with email</span>
          </div>
        </div>
        
        <form action={signup} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input 
              name="email" 
              type="email" 
              required 
              placeholder="you@example.com"
              className="w-full px-4 py-2 rounded-lg border dark:bg-zinc-800 dark:border-zinc-700 text-sm" 
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input 
              name="password" 
              type="password" 
              required 
              placeholder="••••••••"
              className="w-full px-4 py-2 rounded-lg border dark:bg-zinc-800 dark:border-zinc-700 text-sm" 
            />
          </div>

          {searchParams?.error && (
            <p className="text-sm text-red-500">{searchParams.error}</p>
          )}

          <button className="w-full bg-zinc-900 text-white py-2 rounded-lg font-bold hover:bg-zinc-800 transition-colors">
            Create Account
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-zinc-600 dark:text-zinc-400">
          Already have an account?{' '}
          <Link href="/login" className="text-blue-600 font-bold hover:underline">
            Log In
          </Link>
        </p>
      </div>
    </div>
  );
}
```

**Step 2: Commit**

```bash
git add app/signup/page.tsx
git commit -m "feat(ui): add signup page"
```

---

### Task 4: Re-enable Middleware Protection

**Files:**
- Modify: `middleware.ts`

**Step 1: Re-enable the redirect logic**

```typescript
// middleware.ts

// ... existing code ...

  const { data: { user } } = await supabase.auth.getUser()

  // Protect dashboard and settings routes
  const isProtectedRoute = 
    request.nextUrl.pathname.startsWith('/dashboard') || 
    request.nextUrl.pathname.startsWith('/settings')

  if (isProtectedRoute && !user) {
    const url = request.nextUrl.clone()
    url.pathname = '/login'
    return NextResponse.redirect(url)
  }

  return response
}
```

**Step 2: Commit**

```bash
git add middleware.ts
git commit -m "security: re-enable middleware auth protection"
```
