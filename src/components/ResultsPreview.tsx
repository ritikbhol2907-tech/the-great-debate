import { useRef, useEffect, useState, useCallback } from 'react';
import './ResultsPreview.css';

export function ResultsPreview() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  const handleIntersect = useCallback((entries: IntersectionObserverEntry[]) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        setVisible(true);
      }
    });
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(handleIntersect, {
      threshold: 0.1,
      rootMargin: '0px 0px -30px 0px',
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [handleIntersect]);

  return (
    <section id="results" ref={ref} className="results-section">
      <div className="results-section__inner">
        {/* Section label */}
        <div className={`results-section__label ${visible ? 'animate-fade-in-up delay-1' : ''}`}>
          <span className="results-section__label-line"></span>
          <span className="results-section__label-text text-uppercase text-small">
            The Results
          </span>
        </div>

        {/* Main heading */}
        <h2 className={`results-section__title ${visible ? 'animate-fade-in-up delay-2' : ''}`}>
          Five Debates.
          <br />
          <span className="results-section__title-accent">One Verdict.</span>
        </h2>

        {/* Divider */}
        <div className={`results-section__divider ${visible ? 'animate-fade delay-3' : ''}`}>
          <span className="results-section__diamond"></span>
        </div>

        {/* Quote */}
        <blockquote className={`results-section__quote ${visible ? 'animate-fade-in-up delay-4' : ''}`}>
          <span className="results-section__quote-mark">"</span>
          <p className="results-section__quote-text editorial-heading">
            The limits of my language mean the limits of my world.
          </p>
          <cite className="results-section__quote-attribution text-small">
            Ludwig Wittgenstein
          </cite>
        </blockquote>

        {/* Coming soon message */}
        <div className={`results-section__coming-soon ${visible ? 'animate-fade-in-up delay-5' : ''}`}>
          <div className="results-section__coming-line"></div>
          <p className="results-section__coming-text">
            Detailed results for each debate will be published soon.
          </p>
          <p className="results-section__coming-subtext text-small text-sand">
            Individual debate pages are in preparation.
          </p>
          <div className="results-section__coming-line"></div>
        </div>
      </div>
    </section>
  );
}
