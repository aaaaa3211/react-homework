type Props = { year: number; email: string };

export function Footer({ year, email }: Props) {
  return (
    <footer id="contacts" className="site-footer">
      <span>© {year} Стежка</span>
      <a href={`mailto:${email}`}>{email}</a>
    </footer>
  );
}