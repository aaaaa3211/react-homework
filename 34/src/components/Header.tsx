type Props = { name: string; menu: { label: string; href: string }[] };

export function Header({ name, menu }: Props) {
  return (
    <header>
      <a className="logo" href="#home">{name}</a>
      <nav aria-label="Основне меню">
        {menu.map(({ label, href }) => <a href={href} key={href}>{label}</a>)}
      </nav>
    </header>
  );
}