import type { UserProfile } from "../types";
import { Alert } from "./Alert";
import { Section } from "./Section";

type Props = { user: UserProfile; message?: string };

export function Sidebar({ user, message }: Props) {
  const { role = "user" } = user;

  return (
    <aside>
      <Section title="Профіль">
        <span className={`status status--${user.isOnline ? "online" : "offline"}`}>
          {user.isOnline ? "Онлайн" : "Офлайн"}
        </span>
        <p>{user.isLoggedIn && role !== "guest" ? "Користувач" : "Гість"}</p>
        <Alert type="info" message={message} />
      </Section>
    </aside>
  );
}