'use client';

import Modal from '@/components/Modal/Modal';
import type { Note } from '@/types/note';

export default function NotePreview({ note }: { note: Note }) {
  return (
    <Modal>
      <h2>{note.title}</h2>
      <p>{note.content}</p>
      <span>{note.tag}</span>
    </Modal>
  );
}
