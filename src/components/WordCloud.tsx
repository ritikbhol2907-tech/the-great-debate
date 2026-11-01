import { useRef, useEffect, useState, useCallback } from 'react';
import './WordCloud.css';

const WORDS = [
  'TRUTH', 'DEBATE', 'VOICE', 'IDEA', 'ARGUE',
  'DEMOCRACY', 'PRIVACY', 'RIGHT', 'EQUAL',
  'PASSION', 'REASON', 'FORUM', 'CONVICT',
  'ELOQUENCE', 'LOGIC', 'MIND', 'DISCOURSE',
  'FEMINISM', 'CONFIDENCE', 'SAFETY', 'FREEDOM',
  'DIALOGUE', 'CHALLENGE', 'PERSPECTIVE',
];

interface WordCloudProps {
  active: boolean;
}

interface Word {
  text: string;
  x: number;
  y: number;
  size: number;
  opacity: number;
  speed: number;
  drift: number;
  color: string;
}

export function WordCloud({ active }: WordCloudProps) {
  const [words, setWords] = useState<Word[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  const generateWords = useCallback(() => {
    if (!containerRef.current) return;
    const { width, height } = containerRef.current.getBoundingClientRect();
    const newWords: Word[] = [];
    const colorPalette = ['rgba(181,138,80,0.15)', 'rgba(121,45,53,0.12)', 'rgba(213,199,175,0.12)', 'rgba(201,166,110,0.1)'];

    for (let i = 0; i < 15; i++) {
      newWords.push({
        text: WORDS[Math.floor(Math.random() * WORDS.length)],
        x: Math.random() * (width - 80),
        y: Math.random() * (height - 30),
        size: 12 + Math.random() * 18,
        opacity: 0.03 + Math.random() * 0.06,
        speed: 0.2 + Math.random() * 0.4,
        drift: (Math.random() - 0.5) * 0.3,
        color: colorPalette[Math.floor(Math.random() * colorPalette.length)],
      });
    }
    return newWords;
  }, []);

  useEffect(() => {
    if (!active) {
      setWords([]);
      return;
    }
    const w = generateWords();
    if (w) setWords(w);
  }, [active, generateWords]);

  return (
    <div ref={containerRef} className="word-cloud">
      {words.map((word, i) => (
        <span
          key={i}
          className="word-cloud__word"
          style={{
            left: `${word.x}px`,
            top: `${word.y}px`,
            fontSize: `${word.size}px`,
            opacity: word.opacity,
            color: word.color,
            '--drift-x': `${word.drift}px`,
            '--drift-y': `${-word.speed}px`,
            animationDuration: `${10 + i * 2}s`,
            animationDelay: `${i * 0.5}s`,
          } as React.CSSProperties}
        >
          {word.text}
        </span>
      ))}
    </div>
  );
}
