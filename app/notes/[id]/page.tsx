import { fetchNoteById } from '@/lib/api/notes';
import css from './page.module.css';

interface Props {
  params: Promise<{ id: string }>;
}

export default async function NoteDetailPage({ params }: Props) {
  const { id } = await params;
  const note = await fetchNoteById(id);

  return (
    <div className={css.container}>
      <h1>{note.title}</h1>
      <p>{note.content}</p>
      <span>{note.tag}</span>
    </div>
  );
}
