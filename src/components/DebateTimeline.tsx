import { useRef, useEffect, useState } from 'react';
import debatesData from '../data/debates.json';
import photoManifest from '../data/photoManifest.json';
import './DebateTimeline.css';

export function DebateTimeline() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const handleScroll = () => {
      const center = el.scrollLeft + el.clientWidth / 2;
      const cards = el.querySelectorAll('.timeline__card');
      let closest = 0;
      let closestDist = Infinity;
      cards.forEach((card, i) => {
        const rect = card.getBoundingClientRect();
        const dist = Math.abs(rect.left + rect.width / 2 - window.innerWidth / 2);
        if (dist < closestDist) {
          closestDist = dist;
          closest = i;
        }
      });
      setActiveIndex(closest);
    };
    el.addEventListener('scroll', handleScroll, { passive: true });
    return () => el.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="debate-timeline">
      <h2 className="debate-timeline__title">Debate Timeline</h2>
      <p className="debate-timeline__subtitle">Swipe or scroll to explore all five debates</p>
      <div ref={scrollRef} className="debate-timeline__track">
        {debatesData.debates.map((debate, i) => {
          const manifest = photoManifest[debate.id as keyof typeof photoManifest];
          const winnerSide = debate.winner.position === 'FOR' ? 'for' : 'against';
          return (
            <a
              key={debate.id}
              href={`#results/${debate.id}`}
              className={`debate-timeline__card ${activeIndex === i ? 'debate-timeline__card--active' : ''}`}
            >
              {manifest?.groupPhoto && (
                <div className="debate-timeline__card-image">
                  <img src={manifest.groupPhoto} alt={debate.topic} loading="lazy" />
                  <div className="debate-timeline__card-image-overlay">
                    <span className="debate-timeline__card-number">Ch. {debate.id.replace('0', '')}</span>
                  </div>
                </div>
              )}
              <div className="debate-timeline__card-content">
                <span className="debate-timeline__card-label">Debate {debate.id.replace('0', '')}</span>
                <h3 className="debate-timeline__card-topic">{debate.topic}</h3>
                <div className="debate-timeline__card-participants">
                  <span className={`debate-timeline__card-p ${winnerSide === 'for' ? 'debate-timeline__card-p--winner' : ''}`}>
                    {debate.participants.for.name}
                  </span>
                  <span className="debate-timeline__card-vs">vs</span>
                  <span className={`debate-timeline__card-p ${winnerSide === 'against' ? 'debate-timeline__card-p--winner' : ''}`}>
                    {debate.participants.against.name}
                  </span>
                </div>
                <div className="debate-timeline__card-winner">
                  <span className="debate-timeline__card-winner-badge">{debate.winner.name}</span>
                </div>
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
}
