'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { auth } from '@/auth';
import { createUser, getUserByEmail, normalizeEmail } from '@/lib/data';
import { addReminder, deleteReminder, setReminderCompleted } from '@/lib/reminders-db';

export type AccountState = { ok?: boolean; message?: string | null; errors?: Record<string, string[]> };

const SignupSchema = z
  .object({
    name: z.string().trim().min(2, 'Enter your name.'),
    email: z.string().trim().email('Enter a valid email address.'),
    password: z.string().min(6, 'Password must be at least 6 characters.'),
    confirm: z.string(),
  })
  .refine((d) => d.password === d.confirm, { path: ['confirm'], message: 'Passwords do not match.' });

export async function registerUser(_prev: AccountState, formData: FormData): Promise<AccountState> {
  const parsed = SignupSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    password: formData.get('password'),
    confirm: formData.get('confirm'),
  });
  if (!parsed.success) {
    return { errors: z.flattenError(parsed.error).fieldErrors as Record<string, string[]>, message: 'Please correct the highlighted fields.' };
  }

  try {
    if (await getUserByEmail(parsed.data.email)) {
      return { errors: { email: ['An account with this email already exists.'] }, message: 'Please correct the highlighted fields.' };
    }
    await createUser(parsed.data.name, parsed.data.email, parsed.data.password);
    return { ok: true, message: 'Account created.' };
  } catch (error) {
    console.error(error);
    return { message: 'Unable to create the account right now. Please try again.' };
  }
}

async function requireEmail() {
  const session = await auth();
  const email = session?.user?.email;
  if (!email) throw new Error('Not authenticated');
  return normalizeEmail(email);
}

const ReminderSchema = z.object({
  title: z.string().trim().min(2, 'Give the reminder a title.'),
  notes: z.string().trim().max(500, 'Notes must be 500 characters or fewer.'),
  dueDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Choose a date.'),
  dueTime: z.string().regex(/^\d{2}:\d{2}$/).or(z.literal('')),
});

export async function createReminder(_prev: AccountState, formData: FormData): Promise<AccountState> {
  const email = await requireEmail();
  const parsed = ReminderSchema.safeParse({
    title: formData.get('title'),
    notes: formData.get('notes') ?? '',
    dueDate: formData.get('dueDate'),
    dueTime: formData.get('dueTime') ?? '',
  });
  if (!parsed.success) {
    return { errors: z.flattenError(parsed.error).fieldErrors as Record<string, string[]>, message: 'Please correct the highlighted fields.' };
  }
  try {
    await addReminder(email, { ...parsed.data, dueTime: parsed.data.dueTime || null });
    revalidatePath('/reminders');
    revalidatePath('/dashboard');
    return { ok: true, message: 'Reminder added.' };
  } catch (error) {
    console.error(error);
    return { message: 'Unable to save the reminder right now.' };
  }
}

export async function toggleReminder(formData: FormData): Promise<void> {
  const email = await requireEmail();
  const id = Number(formData.get('id'));
  if (!Number.isInteger(id) || id < 1) return;
  await setReminderCompleted(email, id, formData.get('completed') === 'true');
  revalidatePath('/reminders');
  revalidatePath('/dashboard');
}

export async function removeReminder(formData: FormData): Promise<void> {
  const email = await requireEmail();
  const id = Number(formData.get('id'));
  if (!Number.isInteger(id) || id < 1) return;
  await deleteReminder(email, id);
  revalidatePath('/reminders');
  revalidatePath('/dashboard');
}
