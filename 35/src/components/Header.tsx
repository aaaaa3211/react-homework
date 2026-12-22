import type { MenuItem, UserProfile } from "../types";

type Props = { menuItems: MenuItem[]; user: UserProfile; onToggle: () => void };

export function Header({ menuItems, user, onToggle }: Props) {
  return (
    <header>
      <a className="logo" href="#home">Стежка</a>
      <nav aria-label="Основне меню">
        {menuItems.map((item) => <a key={item.id} href={item.link}>{item.label}</a>)}
      </nav>
      <div className="account">
        {user.isLoggedIn ? <><span>Вітаємо, {user.username}!</span><button onClick={onToggle}>Вийти</button></>
          : <button onClick={onToggle}>Увійти</button>}
      </div>
    </header>
  );
}