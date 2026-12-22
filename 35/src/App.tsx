import { useState } from "react";
import { Header } from "./components/Header";
import { Sidebar } from "./components/Sidebar";
import { Main } from "./components/Main";
import { Footer } from "./components/Footer";
import type { MenuItem, ProductItem, UserProfile } from "./types";

const menuItems: MenuItem[] = [
  { id: "home", label: "Головна", link: "#home" },
  { id: "catalog", label: "Каталог", link: "#catalog" },
  { id: "contacts", label: "Контакти", link: "#contacts" },
];

const products: ProductItem[] = [
  { id: "bottle", title: "Пляшка", price: 390, description: "Пів літра води завжди під рукою.", isSale: true, stockCount: 5 },
  { id: "bag", title: "Рюкзак", price: 1190, description: "Легкий рюкзак на 18 літрів.", isSale: false, isNew: true, stockCount: 3 },
  { id: "lamp", title: "Ліхтарик", price: 640, description: "Налобний ліхтарик для вечірніх прогулянок.", isSale: false, stockCount: 0 },
  { id: "thermos", title: "Термос", price: 780, description: "Компактний термос для чаю.", isSale: true, stockCount: 2 },
];

export function App() {
  const [isLoggedIn, setLoggedIn] = useState(true);
  const user: UserProfile = { username: "Тимур", isLoggedIn, isOnline: isLoggedIn };

  return (
    <>
      <Header menuItems={menuItems} user={user} onToggle={() => setLoggedIn(!isLoggedIn)} />
      <div className="layout">
        <Sidebar user={user} message={isLoggedIn ? "Ти увійшов у демонстраційний профіль." : undefined} />
        <Main products={products} />
      </div>
      <Footer year={2026} email="hello@stezhka.example" />
    </>
  );
}