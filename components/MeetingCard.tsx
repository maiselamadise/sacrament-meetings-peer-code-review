import Link from "next/link";
import { deleteMeeting } from "@/app/lib/actions";
import { DeleteMeetingButton } from "@/components/DeleteMeetingButton";
import type { SacramentMeeting } from "@/lib/types";

interface MeetingCardProps {
  meeting: SacramentMeeting;
  /** Show Edit/Delete. Only leaders see these; the server actions re-check the role. */
  canManage?: boolean;
}

function formatDate(date: string): string {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

export default function MeetingCard({ meeting, canManage = false }: MeetingCardProps) {
  const speakers = meeting.speakers ?? [];
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <p className="text-sm font-bold uppercase tracking-wide text-sky-800">
        {meeting.meetingType} meeting
      </p>
      <h2 className="mt-1 text-2xl font-bold text-slate-900">
        {formatDate(meeting.date)}
      </h2>
      <dl className="mt-4 space-y-1 text-sm text-slate-600">
        <div>
          <dt className="inline font-semibold text-slate-700">Conducting: </dt>
          <dd className="inline">{meeting.conducting}</dd>
        </div>
        <div>
          <dt className="inline font-semibold text-slate-700">Presiding: </dt>
          <dd className="inline">{meeting.presiding}</dd>
        </div>
        <div>
          <dt className="inline font-semibold text-slate-700">Opening hymn: </dt>
          <dd className="inline">
            #{meeting.openingHymn.number} {meeting.openingHymn.title}
          </dd>
        </div>
      </dl>
      <div className="mt-4">
        <h3 className="text-sm font-semibold text-slate-700">Speakers</h3>
        {speakers.length > 0 ? (
          <ul className="mt-1 space-y-1 text-sm text-slate-600">
            {speakers.map((item, index) => (
              <li key={`${item.type}-${item.name}-${index}`}>
                {item.type === "musical-number" && (
                  <span className="mr-1 rounded bg-sky-100 px-1.5 py-0.5 text-xs font-semibold text-sky-800">Musical</span>
                )}
                <span className="font-medium text-slate-800">{item.name}</span>
                {item.topic ? ` — ${item.topic}` : ""}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-1 text-sm text-slate-500">No speakers scheduled.</p>
        )}
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <Link
          className="inline-flex rounded-md bg-sky-800 px-3 py-2 text-sm font-bold text-white hover:bg-sky-900"
          href={`/meetings/${meeting.id}`}
        >
          View agenda<span aria-hidden="true"> →</span>
        </Link>
        {canManage && (
          <>
            <Link
              className="inline-flex rounded-md border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
              href={`/meetings/${meeting.id}/edit`}
            >
              Edit
            </Link>
            <form action={deleteMeeting}>
              <input name="meetingId" type="hidden" value={meeting.id} />
              <DeleteMeetingButton />
            </form>
          </>
        )}
      </div>
    </article>
  );
}
