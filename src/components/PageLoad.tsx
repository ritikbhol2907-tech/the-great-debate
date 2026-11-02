import { useEffect, useState } from 'react';
import './PageLoad.css';

interface PageLoadProps {
  onComplete: () => void;
}

export function PageLoad({ onComplete }: PageLoadProps) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setHidden(true);
      setTimeout(onComplete, 400);
    }, 600);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className={`page-load ${hidden ? 'page-load--hidden' : ''}`}>
      <div className="page-load__line-wrapper">
        <div className="page-load__line"></div>
      </div>
      <div className="page-load__text">The Great</div>
      <div className="page-load__sub-text">Est. 2026</div>
    </div>
  );
}
