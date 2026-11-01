import { useSound } from '../context/SoundContext';
import type { MouseEvent, TouchEvent } from 'react';

interface SoundButtonProps {
  children: React.ReactNode;
  onClick?: (e: MouseEvent | TouchEvent) => void;
  className?: string;
  style?: React.CSSProperties;
  as?: 'button' | 'a';
  href?: string;
  [key: string]: any;
}

export function SoundButton({ children, onClick, className, style, as = 'button', href, ...props }: SoundButtonProps) {
  const { playClick } = useSound();

  const handleClick = (e: MouseEvent | TouchEvent) => {
    playClick();
    onClick?.(e);
  };

  if (as === 'a') {
    return (
      <a
        href={href}
        onClick={handleClick as any}
        className={className}
        style={style}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      onClick={handleClick}
      className={className}
      style={style}
      {...props}
    >
      {children}
    </button>
  );
}
