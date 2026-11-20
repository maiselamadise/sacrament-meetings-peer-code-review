import Link from 'next/link';
import { auth } from '@/auth';
import { getReminders } from '@/lib/reminders-db';

export default async function DashboardPage() {
  const session = await auth();
  const user = session?.user;
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Johannesburg' }).format(new Date());

  let due: Awaited<ReturnType<typeof getReminders>> = [];
  try {
    const all = await getReminders(user?.email?.toLowerCase() ?? '');
    due = all.filter((r) => !r.completed && r.dueDate <= today);
  } catch (error) {
    console.error(error);
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="eyebrow">Soweto Ward</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">Welcome, {user?.name}!</h1>
      </div>

      <section aria-labelledby="due-heading" className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 id="due-heading" className="text-xl font-bold text-slate-900">Reminders due</h2>
        {due.length > 0 ? (
          <ul className="mt-3 space-y-2">
            {due.map((r) => (
              <li key={r.id} className="flex justify-between gap-3 text-slate-700">
                <span>{r.title}</span>
                <span className={r.dueDate < today ? 'font-semibold text-rose-700' : 'font-semibold text-amber-800'}>
                  {r.dueDate < today ? `Overdue (${r.dueDate})` : 'Today'}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-slate-600">Nothing due. You&apos;re all caught up.</p>
        )}
        <div className="mt-4 flex flex-wrap gap-3">
          <Link className="button-primary" href="/reminders">Manage reminders</Link>
          <Link className="button-secondary" href="/meetings/new">Create a meeting</Link>
          <Link className="button-secondary" href="/hymns">Browse hymns</Link>
        </div>
      </section>
    </div>
  );
}
