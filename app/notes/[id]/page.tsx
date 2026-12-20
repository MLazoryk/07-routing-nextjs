import { Suspense } from 'react';
import { fetchNoteById } from '@/lib/api/notes';
import css from './page.module.css';

export const dynamic = 'force-dynamic';

interface Props {
  params: Promise<{ id: string }>;
}

async function NoteDetail({ id }: { id: string }) {
  const note = await fetchNoteById(id);
  return (
    <div className={css.container}>
      <h1>{note.title}</h1>
      <p>{note.content}</p>
      <span>{note.tag}</span>
    </div>
  );
}

export default async function NoteDetailPage({ params }: Props) {
  const { id } = await params;
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <NoteDetail id={id} />
    </Suspense>
  );
}
