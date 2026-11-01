import { useScrollReveal } from '../hooks/useScrollReveal';
import './EventInfo.css';

export function EventInfo() {
  const { ref, visible } = useScrollReveal({ threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

  return (
    <section id="event" ref={ref} className="event-section">
      <div className="event-section__inner">
        {/* Left column: LPS Logo */}
        <div className={`event-section__logo-col ${visible ? 'reveal-slide-right' : ''} ${visible ? 'revealed' : ''}`}>
          <img
            src="/Literature_and_public_speaking_division_logo.png"
            alt="Literature and Public Speaking Division"
            className="event-section__division-logo"
          />
        </div>

        {/* Right column: Content */}
        <div className="event-section__content-col">
          {/* Section label */}
          <div className={`event-section__label ${visible ? 'reveal-fade-in-up-slight' : ''} ${visible ? 'revealed' : ''}`}>
            <span className="event-section__label-line"></span>
            <span className="event-section__label-text text-uppercase text-small">
              About the Event
            </span>
          </div>

          {/* Title */}
          <h2 className={`event-section__title ${visible ? 'reveal-fade-in-up-slight' : ''} ${visible ? 'revealed' : ''}`}>
            The Great Debate
          </h2>

          {/* Divider */}
          <div className={`event-section__divider ${visible ? 'reveal-fade-in-up-slight' : ''} ${visible ? 'revealed' : ''}`}>
            <span className="event-section__gold-line"></span>
            <span className="event-section__diamond"></span>
            <span className="event-section__gold-line"></span>
          </div>

          {/* Description */}
          <div className={`event-section__description ${visible ? 'reveal-fade-in-up-slight' : ''} ${visible ? 'revealed' : ''}`}>
            <p className="event-section__description-text">
              The Literature and Public Speaking Division of the Cultural Club at
              National Forensic Sciences University, Tripura Campus, presented a
              formidable one-on-one debate competition — a test of eloquence,
              critical thinking, and intellectual rigour.
            </p>
            <p className="event-section__description-text">
              Across five intense matchups, ten debaters engaged in a rigorous
              exchange of ideas on topics ranging from democracy and public safety
              to feminism and individual privacy.
            </p>
          </div>

          {/* Stats row */}
          <div className={`event-section__stats ${visible ? 'reveal-fade-in-up-slight' : ''} ${visible ? 'revealed' : ''}`}>
            <div className="event-section__stat">
              <span className="event-section__stat-number">5</span>
              <span className="event-section__stat-label text-uppercase text-small">Debates</span>
            </div>
            <div className="event-section__stat-divider"></div>
            <div className="event-section__stat">
              <span className="event-section__stat-number">10</span>
              <span className="event-section__stat-label text-uppercase text-small">Voices</span>
            </div>
            <div className="event-section__stat-divider"></div>
            <div className="event-section__stat">
              <span className="event-section__stat-number">1</span>
              <span className="event-section__stat-label text-uppercase text-small">Stage</span>
            </div>
          </div>

          {/* Date badge */}
          <div className={`event-section__date-badge ${visible ? 'reveal-fade-in-up-slight' : ''} ${visible ? 'revealed' : ''}`}>
            <span className="event-section__date-text text-uppercase text-small">28 October 2026</span>
          </div>
        </div>
      </div>
    </section>
  );
}
