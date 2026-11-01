import './Button.css';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'gold' | 'burgundy' | 'ghost';
  size?: 'sm' | 'md';
  href?: string;
  onClick?: () => void;
  className?: string;
  ariaLabel?: string;
}

export function Button({
  children,
  variant = 'gold',
  size = 'md',
  href,
  onClick,
  className = '',
  ariaLabel,
}: ButtonProps) {
  const colorClass = `button--${variant}`;
  const sizeClass = `button--${size}`;

  const baseClasses = `button ${colorClass} ${sizeClass} ${className}`.trim();

  if (href) {
    return (
      <a href={href} className={baseClasses} aria-label={ariaLabel}>
        {children}
      </a>
    );
  }

  return (
    <button className={baseClasses} onClick={onClick} aria-label={ariaLabel}>
      {children}
    </button>
  );
}
