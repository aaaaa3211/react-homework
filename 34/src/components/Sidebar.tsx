type Props = { title: string };

export function Sidebar({ title }: Props) {
  return (
    <aside>
      <h2>{title}</h2>
      <a href="#route">Опис маршруту</a>
      <a href="#packing">Що взяти з собою</a>
    </aside>
  );
}