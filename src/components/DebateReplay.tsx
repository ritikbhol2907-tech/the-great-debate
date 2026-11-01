import { useState } from 'react';
import debatesData from '../data/debates.json';
import './DebateReplay.css';

interface DebateReplayProps {
  debateId: string;
}

// Sample arguments for each debate (user can expand these)
const ARGUMENTS: Record<string, { forArgs: string[]; againstArgs: string[] }> = {
  '01': {
    forArgs: [
      'Truth is the foundation of trust in any relationship',
      'Suppressing truth causes deeper harm when revealed later',
      'A society built on lies cannot sustain genuine connection',
    ],
    againstArgs: [
      'Compassion sometimes requires withholding painful truths',
      'The intent behind honesty matters more than honesty itself',
      'Unnecessary truth can be a weapon disguised as virtue',
    ],
  },
  '02': {
    forArgs: [
      'Democracy gives every voice equal weight and dignity',
      'Self-correction through elections is unmatched by any system',
      'Democracy protects minority rights through institutional safeguards',
    ],
    againstArgs: [
      'Democracy prioritizes popularity over competence',
      'Voter apathy and manipulation undermine democratic ideals',
      'Technocratic systems could make faster, better decisions',
    ],
  },
  '03': {
    forArgs: [
      'Feminism seeks equality, not superiority — it is fundamentally just',
      'The movement has dismantled centuries of institutional barriers',
      'Intersectional feminism amplifies voices across all identities',
    ],
    againstArgs: [
      'The movement has evolved beyond its original egalitarian purpose',
      'Modern feminism often frames equality as competition',
      'True equality does not need ideological battlegrounds',
    ],
  },
  '04': {
    forArgs: [
      'Collective safety enables individual freedom to thrive',
      'Privacy must be balanced against real threats to communities',
      'Surveillance, when regulated, saves lives and prevents crime',
    ],
    againstArgs: [
      'Privacy is the cornerstone of personal liberty',
      'Government overreach in the name of safety is a slippery slope',
      'Security theater creates false comfort while eroding rights',
    ],
  },
  '05': {
    forArgs: [
      'Makeup is a form of self-expression that builds genuine confidence',
      'The choice to wear it empowers individuals on their terms',
      'Critiquing makeup reinforces patriarchal beauty standards',
    ],
    againstArgs: [
      'Confidence should not be dependent on external appearance',
      'Society pressures women to perform beauty labor',
      'True confidence comes from within, not from a foundation',
    ],
  },
};

export function DebateReplay({ debateId }: DebateReplayProps) {
  const debate = debatesData.debates.find(d => d.id === debateId);
  const [activeTab, setActiveTab] = useState<'for' | 'against'>('for');
  const args = ARGUMENTS[debateId];

  if (!debate || !args) return null;

  return (
    <div className="debate-replay">
      <h2 className="debate-replay__title">Replay the Arguments</h2>
      <p className="debate-replay__subtitle">{debate.topic}</p>

      <div className="debate-replay__tabs">
        <button
          className={`debate-replay__tab ${activeTab === 'for' ? 'debate-replay__tab--active' : ''}`}
          onClick={() => setActiveTab('for')}
        >
          <span className="debate-replay__tab-icon">▲</span>
          <span>For the Motion</span>
        </button>
        <button
          className={`debate-replay__tab ${activeTab === 'against' ? 'debate-replay__tab--active' : ''}`}
          onClick={() => setActiveTab('against')}
        >
          <span className="debate-replay__tab-icon">▼</span>
          <span>Against the Motion</span>
        </button>
      </div>

      <div className={`debate-replay__arguments debate-replay__arguments--${activeTab}`}>
        {args[`${activeTab}Args`].map((arg, i) => (
          <div key={i} className={`debate-replay__argument ${activeTab === 'for' ? 'debate-replay__argument--for' : 'debate-replay__argument--against'}`}
               style={{ animationDelay: `${i * 0.15}s` }}
          >
            <span className="debate-replay__argument-number">{String(i + 1).padStart(2, '0')}</span>
            <p className="debate-replay__argument-text">{arg}</p>
          </div>
        ))}
      </div>

      <div className="debate-replay__verdict">
        <span className="debate-replay__verdict-label">The Verdict</span>
        <span className="debate-replay__verdict-winner">{debate.winner.name} wins in the <strong>{debate.winner.position}</strong> position</span>
      </div>
    </div>
  );
}
