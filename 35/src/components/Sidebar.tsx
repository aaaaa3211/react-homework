import type { UserProfile } from "../types";
import { Alert } from "./Alert";
import { Section } from "./Section";

type Props = { user: UserProfile; message?: string };

export function Sidebar({ user, message }: Props) {


  return (
    <aside>
      <Section title="Профіль">
        <span className={`status status--${user.isOnline ? "online" : "offline"}`}>
          {user.isOnline ? "Онлайн" : "Офлайн"}
        </span>

        <Alert type="info" message={message} />
      </Section>
    </aside>
  );
}