import { hymnBooks } from '@/lib/hymns';

interface Props { searchParams: Promise<{ query?: string | string[] }>; }

export const metadata = { title: 'Hymn book · Soweto Ward' };

export default async function HymnsPage({ searchParams }: Props) {
  const { query } = await searchParams;
  const q = (Array.isArray(query) ? query[0] : query ?? '').trim().toLowerCase();

  return (
    <div>
      <p className="eyebrow">Music</p>
      <h1 className="mt-2 text-4xl font-bold text-slate-900">Hymn book</h1>
      <p className="mt-3 max-w-2xl text-slate-600">
        Look up hymns by number or title. When you plan a meeting, the hymn fields autocomplete from this list.
      </p>
      <form className="mt-6 max-w-xl" role="search">
        <label htmlFor="hymn-search" className="block text-sm font-bold text-slate-700">Search hymns</label>
        <div className="mt-2 flex gap-2">
          <input id="hymn-search" name="query" type="search" defaultValue={q} placeholder="Number or title"
            className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 shadow-sm" />
          <button className="button-primary">Search</button>
        </div>
      </form>

      {hymnBooks.map((book) => {
        const list = book.hymns.filter((h) => !q || String(h.number) === q || h.title.toLowerCase().includes(q));
        return (
          <section key={book.id} className="mt-8" aria-labelledby={`book-${book.id}`}>
            <h2 id={`book-${book.id}`} className="text-xl font-bold text-slate-900">{book.name}</h2>
            {list.length ? (
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {list.map((h) => (
                  <li key={h.number} className="flex gap-3 rounded-lg border border-slate-200 bg-white px-4 py-2 shadow-sm">
                    <span className="w-10 shrink-0 font-bold text-sky-800">#{h.number}</span>
                    <span className="text-slate-800">{h.title}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 rounded-lg bg-white p-4 text-slate-600 shadow-sm">No hymns match your search.</p>
            )}
          </section>
        );
      })}
      <p className="mt-8 text-sm text-slate-500">
        This is a starter selection. For the complete hymn book see{' '}
        <a className="underline" href="https://www.churchofjesuschrist.org/media/music" target="_blank" rel="noreferrer">churchofjesuschrist.org</a>.
        You can type any hymn manually in the meeting form.
      </p>
    </div>
  );
}
