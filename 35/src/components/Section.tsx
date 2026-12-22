import type { ReactNode } from "react";

type Props = { title: string; children: ReactNode; footer?: ReactNode; className?: string };

export function Section({ title, children, footer, className = "" }: Props) {
  return (
    <section className={`panel ${className}`.trim()}>
      <h2>{title}</h2>
      {children}
      {footer != null && <footer className="section-footer">{footer}</footer>}
    </section>
  );
}