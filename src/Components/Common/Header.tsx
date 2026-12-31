import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import BrandMark from './BrandMark';

interface HeaderProps {
  title?: string;
  action?: ReactNode;
}

export default function Header({ title = 'Ekvaro', action }: HeaderProps) {
  return (
    <header className="topbar">
      <Link to="/" className="brand">
        <span className="brand-mark"><BrandMark /></span>
        <span>{title}</span>
      </Link>
      <div className="topbar-action">{action}</div>
    </header>
  );
}
