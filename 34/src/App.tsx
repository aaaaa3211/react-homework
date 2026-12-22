import { Header } from "./components/Header";
import { Sidebar } from "./components/Sidebar";
import { Main } from "./components/Main";
import { Footer } from "./components/Footer";

export function App() {
  const menu = [
    { label: "Головна", href: "#home" },
    { label: "Маршрут", href: "#route" },
    { label: "Контакти", href: "#contacts" },
  ];

  return (
    <>
      <Header name="Стежка" menu={menu} />
      <div className="layout">
        <Sidebar title="Перед виходом" />
        <Main title="Вихідні на стежці" />
      </div>
      <Footer year={2026} email="hello@stezhka.example" />
    </>
  );
}