import type { MenuItem, UserProfile } from "../types";

type Props = { menuItems: MenuItem[]; user: UserProfile };

export function Header({ menuItems, user }: Props) {
  return (
    <header>
      <a className="logo" href="#home">Стежка</a>
      <nav aria-label="Основне меню">
        {menuItems.map((item) => <a key={item.id} href={item.link}>{item.label}</a>)}
      </nav>
      <div className="account">
        {user.isLoggedIn ? <><span>Вітаємо, {user.username}!</span><button type="button">Вийти</button></>
          : <button type="button">Увійти</button>}
      </div>
    </header>
  );
}