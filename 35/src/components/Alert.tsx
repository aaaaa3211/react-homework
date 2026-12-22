import type { AlertType } from "../types";

type Props = { type: AlertType; message?: string };

export function Alert({ type, message = "" }: Props) {
  if (!message.trim()) return null;
  return <p className={`alert alert--${type}`} role="status">{message}</p>;
}