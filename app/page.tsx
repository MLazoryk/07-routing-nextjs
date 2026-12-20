import Link from 'next/link';
import css from './home.module.css';

export default function Home() {
  return (
    <main className={css.main}>
      <h1>NoteHub</h1>
      <Link href="/notes/filter/all">Go to Notes</Link>
    </main>
  );
}
