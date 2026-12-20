import { Suspense } from 'react';
import { fetchNotes } from '@/lib/api/notes';
import NoteList from '@/components/NoteList/NoteList';
import css from './page.module.css';

export const dynamic = 'force-dynamic';

interface Props {
  params: Promise<{ slug: string[] }>;
}

async function NotesList({ filterTag }: { filterTag?: string }) {
  const data = await fetchNotes({ perPage: 12, ...(filterTag ? { tag: filterTag } : {}) });
  return <NoteList notes={data.notes} />;
}

export default async function FilterPage({ params }: Props) {
  const { slug } = await params;
  const tag = slug?.[0];
  const filterTag = tag && tag !== 'all' ? tag : undefined;

  return (
    <div>
      <h1 className={css.title}>Notes{filterTag ? ' - ' + filterTag : ''}</h1>
      <Suspense fallback={<p>Loading...</p>}>
        <NotesList filterTag={filterTag} />
      </Suspense>
    </div>
  );
}
