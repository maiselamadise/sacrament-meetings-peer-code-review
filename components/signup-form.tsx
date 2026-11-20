"use client";

import { useActionState, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { signIn } from 'next-auth/react';
import { registerUser, type AccountState } from '@/app/actions/account-actions';

const inputClass =
  'block w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200';

function Field({ id, label, type = 'text', auto, errors }: { id: string; label: string; type?: string; auto?: string; errors?: string[] }) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-medium text-slate-700">{label}</label>
      <input id={id} name={id} type={type} autoComplete={auto} required className={inputClass} />
      {errors?.map((e) => <p key={e} className="text-sm text-red-600">{e}</p>)}
    </div>
  );
}

export function SignupForm() {
  const [state, formAction, isPending] = useActionState<AccountState, FormData>(registerUser, {});
  const formRef = useRef<HTMLFormElement>(null);
  const [signingIn, setSigningIn] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  // After the account is saved, sign in automatically.
  useEffect(() => {
    if (!state.ok || !formRef.current) return;
    const data = new FormData(formRef.current);
    setSigningIn(true);
    signIn('credentials', { redirect: false, email: String(data.get('email')).trim(), password: String(data.get('password')) })
      .then((res) => {
        if (res?.error) {
          setLoginError('Account created, but automatic sign-in failed. Please sign in.');
          setSigningIn(false);
        } else {
          window.location.assign('/dashboard');
        }
      })
      .catch(() => {
        setLoginError('Account created, but automatic sign-in failed. Please sign in.');
        setSigningIn(false);
      });
  }, [state.ok]);

  const busy = isPending || signingIn;

  return (
    <form ref={formRef} action={formAction} className="space-y-5">
      <Field id="name" label="Full name" auto="name" errors={state.errors?.name} />
      <Field id="email" label="Email" type="email" auto="email" errors={state.errors?.email} />
      <Field id="password" label="Password (min. 6 characters)" type="password" auto="new-password" errors={state.errors?.password} />
      <Field id="confirm" label="Confirm password" type="password" auto="new-password" errors={state.errors?.confirm} />
      <button disabled={busy} type="submit"
        className="inline-flex w-full justify-center rounded-2xl bg-sky-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-sky-800 disabled:cursor-not-allowed disabled:opacity-60">
        {busy ? 'Creating account...' : 'Create account'}
      </button>
      {(state.message && !state.ok) || loginError ? (
        <p role="alert" className="rounded-2xl bg-rose-100 px-4 py-3 text-sm text-rose-700">{loginError ?? state.message}</p>
      ) : null}
      <p className="text-center text-sm text-slate-600">
        Already have an account?{' '}
        <Link href="/login" className="font-semibold text-sky-800 underline">Sign in</Link>
      </p>
    </form>
  );
}
