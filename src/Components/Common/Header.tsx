import type { ReactNode } from 'react';

interface HeaderProps {
  title?: string;
  action?: ReactNode;
}

export default function Header({ title = 'Expense Splitter', action }: HeaderProps) {
  return (
    <header className="topbar">
      <div className="brand">
        <span className="brand-mark" aria-hidden="true">↗</span>
        <span>{title}</span>
      </div>
      <div className="topbar-action">{action}</div>
    </header>
  );
}