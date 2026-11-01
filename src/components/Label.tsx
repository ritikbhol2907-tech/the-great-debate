import './Label.css';

interface LabelProps {
  children: React.ReactNode;
  variant?: 'gold' | 'burgundy' | 'sand';
  size?: 'sm' | 'md';
}

export function Label({ children, variant = 'gold', size = 'md' }: LabelProps) {
  const colorClass = `label--${variant}`;
  const sizeClass = `label--${size}`;

  return (
    <span className={`label ${colorClass} ${sizeClass}`}>
      {children}
    </span>
  );
}
