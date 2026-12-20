'use client';

import NoteList from '@/components/NoteList/NoteList';
import type { Note } from '@/types/note';

export default function NotesClient({ notes }: { notes: Note[] }) {
  return <NoteList notes={notes} />;
}
