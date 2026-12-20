'use client';

import type { Note } from '@/types/note';

export default function NoteDetailsClient({ note }: { note: Note }) {
  return (
    <div>
      <h1>{note.title}</h1>
      <p>{note.content}</p>
      <span>{note.tag}</span>
    </div>
  );
}
