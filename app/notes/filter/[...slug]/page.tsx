import { fetchNotes } from '@/lib/api/notes';
import NoteList from '@/components/NoteList/NoteList';
import css from './page.module.css';

interface Props {
  params: Promise<{ slug: string[] }>;
}

export default async function FilterPage({ params }: Props) {
  const { slug } = await params;
  const tag = slug?.[0];
  const filterTag = tag && tag !== 'all' ? tag : undefined;
  const data = await fetchNotes({ perPage: 12, ...(filterTag ? { tag: filterTag } : {}) });

  return (
    <div>
      <h1 className={css.title}>Notes{filterTag ? ' - ' + filterTag : ''}</h1>
      <NoteList notes={data.notes} />
    </div>
  );
}
