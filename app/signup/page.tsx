import { SignupForm } from '@/components/signup-form';

export default function SignupPage() {
  return (
    <div className="flex items-center justify-center px-4 py-6">
      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-lg shadow-slate-200/80">
        <p className="eyebrow">Leader account</p>
        <h1 className="mt-3 text-3xl font-bold text-slate-900">Create your login</h1>
        <p className="mt-2 mb-6 text-sm text-slate-600">Your details are saved so you can sign in any time to manage meetings and reminders.</p>
        <SignupForm />
      </div>
    </div>
  );
}
