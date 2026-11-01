import { useState, useEffect } from 'react';
import debatesData from '../data/debates.json';
import './StatsTicker.css';

const totalDebates = debatesData.debates.length;
const forWins = debatesData.debates.filter(d => d.winner.position === 'FOR').length;
const againstWins = totalDebates - forWins;

export function StatsTicker() {
  const [stats, setStats] = useState({ forWins: 0, againstWins: 0, total: 0, ratio: 0 });

  useEffect(() => {
    const duration = 2000;
    const startTime = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setStats({
        forWins: Math.round(eased * forWins),
        againstWins: Math.round(eased * againstWins),
        total: Math.round(eased * totalDebates),
        ratio: Math.round(eased * 60),
      });
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }, []);

  return (
    <div className="stats-ticker">
      <div className="stats-ticker__inner">
        <div className="stats-ticker__stat">
          <span className="stats-ticker__number">{stats.total}</span>
          <span className="stats-ticker__label">Debates</span>
        </div>
        <div className="stats-ticker__divider"></div>
        <div className="stats-ticker__stat stats-ticker__stat--for">
          <span className="stats-ticker__number">{stats.forWins}</span>
          <span className="stats-ticker__label">For Wins</span>
        </div>
        <div className="stats-ticker__divider"></div>
        <div className="stats-ticker__stat stats-ticker__stat--against">
          <span className="stats-ticker__number">{stats.againstWins}</span>
          <span className="stats-ticker__label">Against Wins</span>
        </div>
        <div className="stats-ticker__divider"></div>
        <div className="stats-ticker__stat stats-ticker__stat--ratio">
          <span className="stats-ticker__number">{stats.ratio}%</span>
          <span className="stats-ticker__label">FOR Win Rate</span>
        </div>
      </div>
    </div>
  );
}
