import css from './layout.module.css';

export default function FilterLayout({
  children,
  sidebar,
}: {
  children: React.ReactNode;
  sidebar: React.ReactNode;
}) {
  return (
    <div className={css.container}>
      <aside>{sidebar}</aside>
      <main>{children}</main>
    </div>
  );
}
