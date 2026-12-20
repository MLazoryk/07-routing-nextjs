import Link from 'next/link';
import type { Note } from '@/types/note';
import css from './NoteList.module.css';

export default function NoteList({ notes }: { notes: Note[] }) {
  return (
    <ul className={css.list}>
      {notes.map((note) => (
        <li key={note.id} className={css.item}>
          <Link href={'/notes/' + note.id}>
            <h3>{note.title}</h3>
            <p>{note.content}</p>
            <span>{note.tag}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
