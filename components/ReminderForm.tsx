'use client';

import { useActionState, useEffect, useRef } from 'react';
import { createReminder, type AccountState } from '@/app/actions/account-actions';

const inputClass = 'w-full rounded-md border border-slate-300 px-3 py-2';

export function ReminderForm({ defaultDate }: { defaultDate: string }) {
  const [state, formAction, isPending] = useActionState<AccountState, FormData>(createReminder, {});
  const ref = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.ok) ref.current?.reset();
  }, [state]);

  const err = (k: string) => state.errors?.[k]?.map((e) => <p key={e} className="mt-1 text-sm text-red-600">{e}</p>);

  return (
    <form ref={ref} action={formAction} className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div>
        <label htmlFor="title" className="mb-1 block text-sm font-semibold text-slate-700">Reminder</label>
        <input id="title" name="title" required placeholder="e.g. Ask Brother Dlamini to give the opening prayer" className={inputClass} />
        {err('title')}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="dueDate" className="mb-1 block text-sm font-semibold text-slate-700">Date</label>
          <input id="dueDate" name="dueDate" type="date" required defaultValue={defaultDate} className={inputClass} />
          {err('dueDate')}
        </div>
        <div>
          <label htmlFor="dueTime" className="mb-1 block text-sm font-semibold text-slate-700">Time (optional)</label>
          <input id="dueTime" name="dueTime" type="time" className={inputClass} />
        </div>
      </div>
      <div>
        <label htmlFor="notes" className="mb-1 block text-sm font-semibold text-slate-700">Notes (optional)</label>
        <textarea id="notes" name="notes" rows={2} className={inputClass} />
        {err('notes')}
      </div>
      <button disabled={isPending} className="rounded-md bg-sky-800 px-4 py-2 font-semibold text-white hover:bg-sky-900 disabled:opacity-70">
        {isPending ? 'Saving…' : 'Add reminder'}
      </button>
      {state.message ? (
        <p role="status" className={`text-sm ${state.ok ? 'text-emerald-700' : 'text-amber-800'}`}>{state.message}</p>
      ) : null}
    </form>
  );
}
