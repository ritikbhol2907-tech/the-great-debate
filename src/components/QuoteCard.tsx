import { useRef, useEffect, useState } from 'react';
import './QuoteCard.css';

interface QuoteCardProps {
  quote: string;
  speaker: string;
  position: string;
  delay?: number;
}

export function QuoteCard({ quote, speaker, position, delay = 0 }: QuoteCardProps) {
  const [visible, setVisible] = useState(false);
  const [typedText, setTypedText] = useState('');
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  useEffect(() => {
    if (!visible) return;
    let i = 0;
    const interval = setInterval(() => {
      setTypedText(quote.slice(0, i + 1));
      i++;
      if (i >= quote.length) clearInterval(interval);
    }, 30);
    return () => clearInterval(interval);
  }, [visible, quote]);

  return (
    <div ref={ref} className={`quote-card ${visible ? 'quote-card--visible' : ''}`}>
      <span className="quote-card__mark">"</span>
      <p className="quote-card__text">{typedText}<span className="quote-card__cursor" style={{ opacity: visible ? undefined : 0 }}></span></p>
      <div className="quote-card__attribution">
        <span className="quote-card__name">{speaker}</span>
        <span className="quote-card__separator">·</span>
        <span className="quote-card__position">{position}</span>
      </div>
    </div>
  );
}
