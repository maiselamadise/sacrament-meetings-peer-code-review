// components/login-form.tsx
"use client";

import { useState } from 'react';
import Link from 'next/link';
import { signIn } from 'next-auth/react';

const inputClass =
  'block w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200';

export function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsPending(true);
    setErrorMessage(null);
    try {
      const res = await signIn('credentials', { redirect: false, email: email.trim(), password });
      if (!res || res.error) {
        setErrorMessage('Invalid email or password.');
        setIsPending(false);
        return;
      }
      // Full navigation so the header and server components pick up the new session cookie.
      window.location.assign('/dashboard');
    } catch {
      setErrorMessage('Something went wrong. Please try again.');
      setIsPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-2">
        <label htmlFor="email" className="block text-sm font-medium text-slate-700">Email</label>
        <input id="email" type="email" name="email" autoComplete="email" value={email}
          onChange={(e) => setEmail(e.target.value)} required className={inputClass} />
      </div>
      <div className="space-y-2">
        <label htmlFor="password" className="block text-sm font-medium text-slate-700">Password</label>
        <input id="password" type="password" name="password" autoComplete="current-password" value={password}
          onChange={(e) => setPassword(e.target.value)} minLength={6} required className={inputClass} />
      </div>
      <button disabled={isPending} type="submit"
        className="inline-flex w-full justify-center rounded-2xl bg-sky-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-sky-800 disabled:cursor-not-allowed disabled:opacity-60">
        {isPending ? 'Signing in...' : 'Sign In'}
      </button>
      {errorMessage && (
        <p role="alert" className="rounded-2xl bg-rose-100 px-4 py-3 text-sm text-rose-700">{errorMessage}</p>
      )}
      <p className="text-center text-sm text-slate-600">
        New here?{' '}
        <Link href="/signup" className="font-semibold text-sky-800 underline">Create an account</Link>
      </p>
    </form>
  );
}
