'use client';

import { useActionState, useRef, useState } from 'react';
import { createMeeting, updateMeeting, type State } from '@/app/lib/actions';
import type { SacramentMeeting } from '@/lib/types';
import { HymnPicker } from '@/components/HymnPicker';

type MeetingFormProps = {
  mode: 'create' | 'edit';
  meetingId?: number;
  initialValues?: SacramentMeeting;
};

type SpeakerRow = {
  id: number;
  type: 'speaker' | 'musical-number';
  name: string;
  topic: string;
};

const initialState: State = {
  message: null,
  errors: {},
};

function ErrorList({ errors }: { errors?: string[] }) {
  if (!errors?.length) {
    return null;
  }

  return (
    <div aria-live="polite" className="mt-1 text-sm text-red-600">
      {errors.map((error) => (
        <p key={error}>{error}</p>
      ))}
    </div>
  );
}

export function MeetingForm({ mode, meetingId, initialValues }: MeetingFormProps) {
  const action =
    mode === 'edit' && meetingId
      ? async (prevState: State, formData: FormData) => updateMeeting(prevState, String(meetingId), formData)
      : createMeeting;

  const [state, formAction, isPending] = useActionState<State, FormData>(action, initialState);

  const [speakers, setSpeakers] = useState<SpeakerRow[]>(() =>
    (initialValues?.speakers ?? []).map((s, index) => ({
      id: index,
      type: s.type === 'musical-number' ? 'musical-number' : 'speaker',
      name: s.name ?? '',
      topic: s.topic ?? '',
    })),
  );
  const nextId = useRef(initialValues?.speakers?.length ?? 0);

  const addSpeaker = () => {
    const id = nextId.current++;
    setSpeakers((rows) => [...rows, { id, type: 'speaker', name: '', topic: '' }]);
  };

  const removeSpeaker = (id: number) => {
    setSpeakers((rows) => rows.filter((row) => row.id !== id));
  };

  return (
    <form action={formAction} className="mx-auto max-w-3xl space-y-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm" noValidate>
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-slate-900">
          {mode === 'edit' ? 'Edit meeting' : 'Create meeting'}
        </h1>
        <p className="text-sm text-slate-600">
          {mode === 'edit'
            ? 'Update the meeting details below and keep the archive accurate.'
            : 'Fill in the meeting details below to add a new sacrament meeting record.'}
        </p>
      </div>

      {state.message ? (
        <p className="rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-800">
          {state.message}
        </p>
      ) : null}

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-semibold text-slate-700" htmlFor="date">
            Meeting date
          </label>
          <input
            id="date"
            name="date"
            type="date"
            defaultValue={initialValues?.date ?? ''}
            className="w-full rounded-md border border-slate-300 px-3 py-2"
            aria-describedby="date-error"
            required
          />
          <div id="date-error" aria-live="polite">
            <ErrorList errors={state.errors?.date} />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm font-semibold text-slate-700" htmlFor="meetingType">
            Meeting type
          </label>
          <select
            id="meetingType"
            name="meetingType"
            defaultValue={initialValues?.meetingType ?? 'regular'}
            className="w-full rounded-md border border-slate-300 px-3 py-2"
            aria-describedby="meetingType-error"
            required
          >
            <option value="regular">Regular</option>
            <option value="stake">Stake</option>
            <option value="general">General</option>
            <option value="special">Special</option>
            <option value="testimony">Testimony</option>
          </select>
          <div id="meetingType-error" aria-live="polite">
            <ErrorList errors={state.errors?.meetingType} />
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-semibold text-slate-700" htmlFor="presiding">
            Presiding leader
          </label>
          <input
            id="presiding"
            name="presiding"
            type="text"
            defaultValue={initialValues?.presiding ?? ''}
            className="w-full rounded-md border border-slate-300 px-3 py-2"
            aria-describedby="presiding-error"
            required
          />
          <div id="presiding-error" aria-live="polite">
            <ErrorList errors={state.errors?.presiding} />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm font-semibold text-slate-700" htmlFor="conducting">
            Conducting leader
          </label>
          <input
            id="conducting"
            name="conducting"
            type="text"
            defaultValue={initialValues?.conducting ?? ''}
            className="w-full rounded-md border border-slate-300 px-3 py-2"
            aria-describedby="conducting-error"
            required
          />
          <div id="conducting-error" aria-live="polite">
            <ErrorList errors={state.errors?.conducting} />
          </div>
        </div>
      </div>

      <div>
        <label className="mb-1 block text-sm font-semibold text-slate-700" htmlFor="announcements">
          Announcements
        </label>
        <textarea
          id="announcements"
          name="announcements"
          rows={3}
          defaultValue={initialValues?.announcements?.join('\n') ?? ''}
          className="w-full rounded-md border border-slate-300 px-3 py-2"
          aria-describedby="announcements-error"
        />
        <div id="announcements-error" aria-live="polite">
          <ErrorList errors={state.errors?.announcements} />
        </div>
      </div>

      <div>
        <label className="mb-1 block text-sm font-semibold text-slate-700" htmlFor="wardBusiness">
          Ward business
        </label>
        <textarea
          id="wardBusiness"
          name="wardBusiness"
          rows={3}
          defaultValue={initialValues?.wardBusiness?.join('\n') ?? ''}
          placeholder="One item per line (releases, sustainings, ordinations…)"
          className="w-full rounded-md border border-slate-300 px-3 py-2"
          aria-describedby="wardBusiness-error"
        />
        <div id="wardBusiness-error" aria-live="polite">
          <ErrorList errors={state.errors?.wardBusiness} />
        </div>
      </div>

      <div>
        <label className="mb-1 block text-sm font-semibold text-slate-700" htmlFor="stakeBusiness">
          Stake business
        </label>
        <textarea
          id="stakeBusiness"
          name="stakeBusiness"
          rows={3}
          defaultValue={Array.isArray(initialValues?.stakeBusiness) ? initialValues.stakeBusiness.join('\n') : ''}
          placeholder="One item per line"
          className="w-full rounded-md border border-slate-300 px-3 py-2"
          aria-describedby="stakeBusiness-error"
        />
        <div id="stakeBusiness-error" aria-live="polite">
          <ErrorList errors={state.errors?.stakeBusiness} />
        </div>
      </div>

      <HymnPicker
        idPrefix="openingHymn"
        label="Opening"
        defaultNumber={initialValues?.openingHymn?.number}
        defaultTitle={initialValues?.openingHymn?.title}
        numberErrors={state.errors?.openingHymnNumber}
        titleErrors={state.errors?.openingHymnTitle}
      />

      <HymnPicker
        idPrefix="sacramentHymn"
        label="Sacrament"
        defaultNumber={initialValues?.sacramentHymn?.number}
        defaultTitle={initialValues?.sacramentHymn?.title}
        numberErrors={state.errors?.sacramentHymnNumber}
        titleErrors={state.errors?.sacramentHymnTitle}
      />

      <fieldset className="space-y-3 rounded-md border border-slate-200 p-4">
        <legend className="px-1 text-sm font-semibold text-slate-700">
          Speakers and musical numbers
        </legend>

        <p className="text-sm text-slate-600">
          Add speakers and musical numbers in the order they will appear in the meeting.
          Choose &quot;Musical number&quot; for special musical items. The topic is optional,
          and rows with no name are ignored when you save.
        </p>

        {speakers.length === 0 && (
          <p className="text-sm text-slate-500">No speakers added yet.</p>
        )}

        {speakers.map((row, index) => (
          <div key={row.id} className="grid gap-2 md:grid-cols-[10rem_1fr_1fr_auto]">
            <select
              name="speakerType"
              defaultValue={row.type}
              aria-label={`Type for item ${index + 1}`}
              className="rounded-md border border-slate-300 px-3 py-2"
            >
              <option value="speaker">Speaker</option>
              <option value="musical-number">Musical number</option>
            </select>
            <input
              name="speakerName"
              type="text"
              defaultValue={row.name}
              placeholder="Name"
              aria-label={`Name for item ${index + 1}`}
              className="rounded-md border border-slate-300 px-3 py-2"
            />
            <input
              name="speakerTopic"
              type="text"
              defaultValue={row.topic}
              placeholder="Topic (optional)"
              aria-label={`Topic for item ${index + 1}`}
              className="rounded-md border border-slate-300 px-3 py-2"
            />
            <button
              type="button"
              onClick={() => removeSpeaker(row.id)}
              className="rounded-md border border-red-300 px-3 py-2 text-sm font-semibold text-red-700 hover:bg-red-50"
            >
              Remove
            </button>
          </div>
        ))}

        <button
          type="button"
          onClick={addSpeaker}
          className="rounded-md border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
        >
          + Add speaker
        </button>
        <ErrorList errors={state.errors?.speakers} />
      </fieldset>

      <HymnPicker
        idPrefix="closingHymn"
        label="Closing"
        defaultNumber={initialValues?.closingHymn?.number}
        defaultTitle={initialValues?.closingHymn?.title}
        numberErrors={state.errors?.closingHymnNumber}
        titleErrors={state.errors?.closingHymnTitle}
      />

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-semibold text-slate-700" htmlFor="openingPrayer">
            Opening prayer
          </label>
          <input
            id="openingPrayer"
            name="openingPrayer"
            type="text"
            defaultValue={initialValues?.openingPrayer ?? ''}
            className="w-full rounded-md border border-slate-300 px-3 py-2"
            aria-describedby="openingPrayer-error"
            required
          />
          <div id="openingPrayer-error" aria-live="polite">
            <ErrorList errors={state.errors?.openingPrayer} />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm font-semibold text-slate-700" htmlFor="closingPrayer">
            Closing prayer
          </label>
          <input
            id="closingPrayer"
            name="closingPrayer"
            type="text"
            defaultValue={initialValues?.closingPrayer ?? ''}
            className="w-full rounded-md border border-slate-300 px-3 py-2"
            aria-describedby="closingPrayer-error"
            required
          />
          <div id="closingPrayer-error" aria-live="polite">
            <ErrorList errors={state.errors?.closingPrayer} />
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          className="rounded-md bg-sky-800 px-4 py-2 font-semibold text-white transition hover:bg-sky-900 disabled:cursor-not-allowed disabled:opacity-70"
          disabled={isPending}
        >
          {isPending ? 'Saving…' : mode === 'edit' ? 'Save changes' : 'Create meeting'}
        </button>
      </div>
    </form>
  );
}
