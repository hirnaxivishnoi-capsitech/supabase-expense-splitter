interface HeaderProps {
  title?: string;
}

export default function Header({ title = 'Expense Splitter' }: HeaderProps) {
  return (
    <header style={{
      height: '64px',
      display: 'flex',
      alignItems: 'center',
      padding: '0 24px',
      background: '#ffffff',
      borderBottom: '1px solid #e5e5e5',
      fontSize: '20px',
      fontWeight: 700,
      boxSizing: 'border-box',
    }}>
      {title}
    </header>
  );
}