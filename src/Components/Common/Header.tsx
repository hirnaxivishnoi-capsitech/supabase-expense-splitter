import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface HeaderProps {
  title?: string;
  action?: ReactNode;
}

export default function Header({ title = 'Ekvaro', action }: HeaderProps) {
  return (
    <header className="topbar">
      <Link to="/" className="brand">
        <span className="brand-mark" aria-hidden="true">↗</span>
        <span>{title}</span>
      </Link>
      <div className="topbar-action">{action}</div>
    </header>
  );
}
