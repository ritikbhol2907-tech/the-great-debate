import { useScrollReveal } from '../hooks/useScrollReveal';
import './Results.css';
import debatesData from '../data/debates.json';

export function Results() {
  const { ref, visible } = useScrollReveal({ threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
  const debates = debatesData.debates;

  return (
    <section id="results" ref={ref} className="results-section">
      <div className="results-section__inner">
        {/* Section label */}
        <div className={`results-section__label ${visible ? 'reveal-fade-in-up-slight' : ''} ${visible ? 'revealed' : ''}`}>
          <span className="results-section__label-line"></span>
          <span className="results-section__label-text text-uppercase text-small">
            The Results
          </span>
        </div>

        {/* Main heading */}
        <h2 className={`results-section__title ${visible ? 'reveal-fade-in-up-slight' : ''} ${visible ? 'revealed' : ''}`}>
          Five Debates.
          <br />
          <span className="results-section__title-accent">One Verdict.</span>
        </h2>

        {/* Divider */}
        <div className={`results-section__divider ${visible ? 'reveal-fade-in-up-slight' : ''} ${visible ? 'revealed' : ''}`}>
          <span className="results-section__diamond"></span>
        </div>

        {/* Results cards — rendered from JSON source */}
        <div className={`results-section__cards ${visible ? 'reveal-fade-in-up' : ''} ${visible ? 'revealed' : ''}`}>
          {debates.map((debate, index) => (
            <a
              key={debate.id}
              href={`#results/${debate.id}`}
              className="results-card"
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              {/* Debate number */}
              <span className="results-card__number">
                <span className="results-card__number-label">Debate</span>
                <span className="results-card__number-value">
                  {debate.id.replace('0', '')}
                </span>
              </span>

              {/* Topic */}
              <h3 className="results-card__topic">{debate.topic}</h3>

              {/* Participants */}
              <div className="results-card__participants">
                {/* For participant */}
                <div className={`results-card__participant ${debate.winner.position === 'FOR' ? 'results-card__participant--winner' : ''}`}>
                  <span className="results-card__position">FOR</span>
                  <span className="results-card__participant-name">{debate.participants.for.name}</span>
                  <span className="results-card__participant-meta">{debate.participants.for.class}, Sem. {debate.participants.for.semester}</span>
                </div>

                <span className="results-card__vs">VS</span>

                {/* Against participant */}
                <div className={`results-card__participant ${debate.winner.position === 'AGAINST' ? 'results-card__participant--winner' : ''}`}>
                  <span className="results-card__position">AGAINST</span>
                  <span className="results-card__participant-name">{debate.participants.against.name}</span>
                  <span className="results-card__participant-meta">{debate.participants.against.class}, Sem. {debate.participants.against.semester}</span>
                </div>
              </div>

              {/* Winner */}
              <div className="results-card__winner">
                <span className="results-card__winner-label">Winner</span>
                <span className="results-card__winner-name">{debate.winner.name}</span>
                <span className="results-card__winner-position">{debate.winner.position}</span>
              </div>

              {/* View details */}
              <span className="results-card__navigate">
                View details
                <span className="results-card__arrow">→</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
