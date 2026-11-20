import { auth } from '@/auth';
import { getReminders, type Reminder } from '@/lib/reminders-db';
import { ReminderForm } from '@/components/ReminderForm';
import { removeReminder, toggleReminder } from '@/app/actions/account-actions';

function todayInJohannesburg() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Johannesburg' }).format(new Date());
}

function status(r: Reminder, today: string) {
  if (r.completed) return { label: 'Done', cls: 'bg-slate-100 text-slate-600' };
  if (r.dueDate < today) return { label: 'Overdue', cls: 'bg-rose-100 text-rose-700' };
  if (r.dueDate === today) return { label: 'Today', cls: 'bg-amber-100 text-amber-800' };
  return { label: 'Upcoming', cls: 'bg-sky-100 text-sky-800' };
}

export default async function RemindersPage() {
  const session = await auth();
  const email = session?.user?.email?.toLowerCase() ?? '';
  let reminders: Reminder[] = [];
  let loadError = false;
  try {
    reminders = await getReminders(email);
  } catch (error) {
    console.error(error);
    loadError = true;
  }
  const today = todayInJohannesburg();

  return (
    <div className="grid gap-8 md:grid-cols-[0.9fr_1.1fr]">
      <div>
        <p className="eyebrow">Soweto Ward</p>
        <h1 className="mt-2 text-4xl font-bold text-slate-900">Reminders</h1>
        <p className="mt-3 mb-6 text-slate-600">Keep track of prayers to arrange, speakers to invite and hymns to choose.</p>
        <ReminderForm defaultDate={today} />
      </div>
      <section aria-labelledby="reminder-list">
        <h2 id="reminder-list" className="text-xl font-bold text-slate-900">Your reminders</h2>
        {loadError ? <p className="mt-4 rounded-lg bg-rose-50 p-4 text-rose-700">Reminders could not be loaded right now.</p> : null}
        {!loadError && reminders.length === 0 ? <p className="mt-4 rounded-lg bg-white p-5 text-slate-600 shadow-sm">No reminders yet. Add your first one.</p> : null}
        <ul className="mt-4 space-y-3">
          {reminders.map((r) => {
            const st = status(r, today);
            return (
              <li key={r.id} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className={`font-semibold text-slate-900 ${r.completed ? 'line-through opacity-60' : ''}`}>{r.title}</p>
                    <p className="text-sm text-slate-600">{r.dueDate}{r.dueTime ? ` at ${r.dueTime}` : ''}</p>
                    {r.notes ? <p className="mt-1 text-sm text-slate-600">{r.notes}</p> : null}
                  </div>
                  <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-bold ${st.cls}`}>{st.label}</span>
                </div>
                <div className="mt-3 flex gap-2">
                  <form action={toggleReminder}>
                    <input type="hidden" name="id" value={r.id} />
                    <input type="hidden" name="completed" value={String(!r.completed)} />
                    <button className="rounded-md border border-slate-300 px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                      {r.completed ? 'Mark not done' : 'Mark done'}
                    </button>
                  </form>
                  <form action={removeReminder}>
                    <input type="hidden" name="id" value={r.id} />
                    <button className="rounded-md px-3 py-1.5 text-sm font-semibold text-rose-700 hover:bg-rose-50">Delete</button>
                  </form>
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
