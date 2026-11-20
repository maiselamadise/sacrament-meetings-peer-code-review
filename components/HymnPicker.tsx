'use client';

import { useState } from 'react';
import { allHymns, findHymnByNumber, findHymnByTitle } from '@/lib/hymns';

type Props = {
  idPrefix: string; // e.g. "openingHymn" -> fields openingHymnNumber / openingHymnTitle
  label: string;
  defaultNumber?: number;
  defaultTitle?: string;
  numberErrors?: string[];
  titleErrors?: string[];
};

const inputClass = 'w-full rounded-md border border-slate-300 px-3 py-2';

export function HymnPicker({ idPrefix, label, defaultNumber, defaultTitle, numberErrors, titleErrors }: Props) {
  const [number, setNumber] = useState(defaultNumber ? String(defaultNumber) : '');
  const [title, setTitle] = useState(defaultTitle ?? '');
  const listId = `${idPrefix}-hymns`;

  function onNumber(value: string) {
    setNumber(value);
    const match = findHymnByNumber(Number(value));
    if (match) setTitle(match.title);
  }
  function onTitle(value: string) {
    setTitle(value);
    const match = findHymnByTitle(value);
    if (match) setNumber(String(match.number));
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div>
        <label className="mb-1 block text-sm font-semibold text-slate-700" htmlFor={`${idPrefix}Number`}>
          {label} hymn number
        </label>
        <input id={`${idPrefix}Number`} name={`${idPrefix}Number`} type="number" min="1" value={number}
          onChange={(e) => onNumber(e.target.value)} className={inputClass} />
        {numberErrors?.map((e) => <p key={e} className="mt-1 text-sm text-red-600">{e}</p>)}
      </div>
      <div>
        <label className="mb-1 block text-sm font-semibold text-slate-700" htmlFor={`${idPrefix}Title`}>
          {label} hymn title
        </label>
        <input id={`${idPrefix}Title`} name={`${idPrefix}Title`} type="text" list={listId} value={title}
          onChange={(e) => onTitle(e.target.value)} placeholder="Start typing to search the hymn book" className={inputClass} />
        <datalist id={listId}>
          {allHymns.map((h) => <option key={h.number} value={h.title}>{`#${h.number}`}</option>)}
        </datalist>
        {titleErrors?.map((e) => <p key={e} className="mt-1 text-sm text-red-600">{e}</p>)}
      </div>
    </div>
  );
}
