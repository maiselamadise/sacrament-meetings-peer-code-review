import { ensureSchema, getSql } from '@/lib/sql';

export type Reminder = {
  id: number;
  title: string;
  notes: string;
  dueDate: string; // YYYY-MM-DD
  dueTime: string | null; // HH:MM
  completed: boolean;
};

const fields = `id, title, notes, to_char(due_date, 'YYYY-MM-DD') AS "dueDate", due_time AS "dueTime", completed`;

export async function getReminders(userEmail: string): Promise<Reminder[]> {
  await ensureSchema();
  const rows = await getSql().query(
    `SELECT ${fields} FROM reminders WHERE user_email = $1 ORDER BY completed ASC, due_date ASC, due_time ASC NULLS LAST`,
    [userEmail],
  );
  return rows as unknown as Reminder[];
}

export async function addReminder(userEmail: string, r: { title: string; notes: string; dueDate: string; dueTime: string | null }) {
  await ensureSchema();
  await getSql().query(
    'INSERT INTO reminders (user_email, title, notes, due_date, due_time) VALUES ($1, $2, $3, $4, $5)',
    [userEmail, r.title, r.notes, r.dueDate, r.dueTime],
  );
}

export async function setReminderCompleted(userEmail: string, id: number, completed: boolean) {
  await ensureSchema();
  await getSql().query('UPDATE reminders SET completed = $1 WHERE id = $2 AND user_email = $3', [completed, id, userEmail]);
}

export async function deleteReminder(userEmail: string, id: number) {
  await ensureSchema();
  await getSql().query('DELETE FROM reminders WHERE id = $1 AND user_email = $2', [id, userEmail]);
}
