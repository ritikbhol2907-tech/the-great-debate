import { useMagnetic } from '../hooks/useMagnetic';
import type { ReactNode, MouseEvent, TouchEvent } from 'react';

interface MagneticButtonProps {
  children: ReactNode;
  onClick?: (e: MouseEvent | TouchEvent) => void;
  className?: string;
  style?: React.CSSProperties;
  as?: 'button' | 'a' | 'div' | 'span';
  href?: string;
  [key: string]: any;
}

export function MagneticButton({
  children,
  onClick,
  className,
  style,
  as = 'div',
  href,
  ...props
}: MagneticButtonProps) {
  const magneticRef = useMagnetic({ strength: 0.3 });

  const handleClick = (e: MouseEvent | TouchEvent) => {
    onClick?.(e);
  };

  const baseStyle: React.CSSProperties = {
    transition: 'transform 0.3s cubic-bezier(0.22, 1, 0.36, 1)',
    transform: 'translate(0, 0)',
    ...style,
  };

  if (as === 'a') {
    return (
      <a
        ref={magneticRef as any}
        href={href}
        onClick={handleClick as any}
        className={className}
        style={baseStyle}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <div
      ref={magneticRef as any}
      onClick={handleClick}
      className={className}
      style={baseStyle}
      {...props}
    >
      {children}
    </div>
  );
}
