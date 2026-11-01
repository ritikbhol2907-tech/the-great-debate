import { useScrollReveal } from '../hooks/useScrollReveal';
import './About.css';

export function About() {
  const { ref, visible } = useScrollReveal({ threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

  return (
    <section id="about" ref={ref} className="about-section">
      <div className="about-section__inner">
        {/* Left decorative stripe */}
        <div className={`about-section__stripe ${visible ? 'reveal-slide-right' : ''} ${visible ? 'revealed' : ''}`}>
          <span className="about-section__stripe-accent"></span>
        </div>

        <div className="about-section__content">
          {/* Label */}
          <div className={`about-section__label ${visible ? 'reveal-fade-in-up-slight' : ''} ${visible ? 'revealed' : ''}`}>
            <span className="about-section__label-text text-uppercase text-small">
              About the Division
            </span>
          </div>

          {/* Title */}
          <h3 className={`about-section__title ${visible ? 'reveal-fade-in-up-slight' : ''} ${visible ? 'revealed' : ''}`}>
            Literature and Public Speaking Division
          </h3>

          {/* Body */}
          <div className={`about-section__body ${visible ? 'reveal-fade-in-up-slight' : ''} ${visible ? 'revealed' : ''}`}>
            <p className="about-section__paragraph">
              The Literature and Public Speaking Division of the Cultural Club at
              National Forensic Sciences University, Tripura Campus, serves as a
              platform for students to develop their rhetorical abilities, critical
              thinking, and argumentative skills.
            </p>
            <p className="about-section__paragraph">
              Through debates, discussions, and literary events, the division fosters
              a culture of intellectual discourse and respectful engagement with
              diverse perspectives.
            </p>
          </div>

          {/* Bottom accent line */}
          <div className={`about-section__accent ${visible ? 'reveal-fade-in-up-slight' : ''} ${visible ? 'revealed' : ''}`}>
            <span className="about-section__accent-gold"></span>
            <span className="about-section__accent-line"></span>
          </div>
        </div>
      </div>
    </section>
  );
}
