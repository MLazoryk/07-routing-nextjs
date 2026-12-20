import { Suspense } from 'react';
import { fetchNoteById } from '@/lib/api/notes';
import NotePreview from '@/components/NotePreview/NotePreview';

export const dynamic = 'force-dynamic';

interface Props {
  params: Promise<{ id: string }>;
}

async function ModalNote({ id }: { id: string }) {
  const note = await fetchNoteById(id);
  return <NotePreview note={note} />;
}

export default async function ModalPage({ params }: Props) {
  const { id } = await params;
  return (
    <Suspense fallback={null}>
      <ModalNote id={id} />
    </Suspense>
  );
}
