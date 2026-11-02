import { useCallback, useEffect, useRef, useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './DebateDetail.css';
import { DebateReplay } from './DebateReplay';
import { QuoteCard } from './QuoteCard';
import debatesData from '../data/debates.json';
import photoManifest from '../data/photoManifest.json';

interface DebateDetailProps {
  id: string;
}

export function DebateDetail({ id }: DebateDetailProps) {
  const debate = debatesData.debates.find((d) => d.id === id) ?? null;
  const manifest = photoManifest[id as keyof typeof photoManifest];
  const chapter = useScrollReveal({ threshold: 0.1, rootMargin: '0px 0px -80px 0px' });
  const participants = useScrollReveal({ threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
  const verdict = useScrollReveal({ threshold: 0.3, rootMargin: '0px 0px -40px 0px' });
  const photo = useScrollReveal({ threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  // Destructure reveal values to avoid oxlint false positive on react(refs) rule
  // These are plain boolean state values, NOT React refs
  const { revealed: chapterRevealed, ref: chapterRef } = chapter;
  const { revealed: participantsRevealed, ref: participantsRef } = participants;
  const { revealed: verdictRevealed, ref: verdictRef } = verdict;
  const { revealed: photoRevealed, ref: photoRef } = photo;

  const tiltStyle = (cardKey: string) => {
    const state = tiltStates[cardKey];
    if (!state) return { transform: 'none', transition: 'transform 0.5s var(--ease-out-expo)' };
    return {
      transform: state.active ? `perspective(800px) rotateX(${state.x}deg) rotateY(${state.y}deg) scale3d(1.01, 1.01, 1.01)` : 'none',
      transition: state.active ? 'transform 0.15s ease-out' : 'transform 0.5s var(--ease-out-expo)',
    };
  };

  if (!debate) {
    return (
      <section className="debate-detail">
        <div className="debate-detail__inner">
          <p className="debate-detail__error">Debate not found.</p>
          <a href="#results" className="debate-detail__back">
            ← Back to Results
          </a>
        </div>
      </section>
    );
  }

  // Scroll to chapter section when debate detail mounts or debateId changes
  useEffect(() => {
    const chapterEl = document.querySelector('.debate-detail__chapter');
    if (chapterEl) {
      chapterEl.scrollIntoView({ behavior: 'instant', block: 'start' });
    }
  }, [id]);

  const debateIndex = debatesData.debates.findIndex((d) => d.id === id);
  const prevDebate = debateIndex > 0 ? debatesData.debates[debateIndex - 1] : null;
  const nextDebate = debateIndex < debatesData.debates.length - 1 ? debatesData.debates[debateIndex + 1] : null;
  const prevId = prevDebate?.id ?? '';
  const nextId = nextDebate?.id ?? '';

  // Animated counter for chapter number
  const chapterNumber = parseInt(debate.id.replace('0', ''), 10);
  const [displayNumber, setDisplayNumber] = useState(0);
  const counterRef = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!chapterRevealed) return;
    let start = 0;
    const duration = 800;
    const startTime = performance.now();
    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      start = Math.round(eased * chapterNumber);
      setDisplayNumber(start);
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [chapterRevealed, chapterNumber]);

  // 3D tilt effect per participant card — each card manages its own tilt state
  const [tiltStates, setTiltStates] = useState<{ [key: string]: { x: number; y: number; active: boolean } }>({});
  const handleTilt = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const key = e.currentTarget.dataset.tiltKey || '';
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTiltStates(prev => ({ ...prev, [key]: { x: y * -8, y: x * 8, active: true } }));
  }, []);
  const resetTilt = useCallback((key: string) => {
    setTiltStates(prev => ({ ...prev, [key]: { x: 0, y: 0, active: false } }));
  }, []);

  return (
    <section className="debate-detail">
      {/* ═══════════════════════════════════════
          CHAPTER INTRODUCTION — Espresso dark
          ═══════════════════════════════════════ */}
      <div className="debate-detail__chapter">
        <div className="debate-detail__chapter-inner" ref={chapterRef}>
          <a href="#results" className="debate-detail__back">
            ← Back to Results
          </a>

          <div className={`debate-detail__chapter-number ${chapterRevealed ? 'revealed' : ''}`}>
            <span className="debate-detail__chapter-label">Chapter</span>
            <span ref={counterRef} className={`debate-detail__chapter-value reveal-chapter-number ${chapterRevealed ? 'revealed' : ''}`}>
              {displayNumber}
            </span>
          </div>

          <h1 className={`debate-detail__chapter-topic reveal-fade-in-up-slight ${chapterRevealed ? 'revealed' : ''}`}>
            {debate.topic}
          </h1>

          <div className={`debate-detail__chapter-credit reveal-fade-in-up-slight ${chapterRevealed ? 'revealed' : ''}`}>
            <span className="debate-detail__chapter-competition">The Great Debate — {debatesData.competition.year}</span>
            <span className="debate-detail__chapter-separator">·</span>
            <span className="debate-detail__chapter-campus">{debatesData.competition.campus}</span>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════
          PARTICIPANTS — Ivory light editorial
          ═══════════════════════════════════════ */}
      <div className="debate-detail__participants-section">
        <div className="debate-detail__participants-inner">
          <div className={`debate-detail__participants-grid reveal-fade-in-up ${participantsRevealed ? 'revealed' : ''}`} ref={participantsRef}>
            {/* FOR */}
            <div className={`debate-detail__participant reveal-fade-in-up-slight ${participantsRevealed ? 'revealed' : ''} debate-detail__participant--hover`}
              data-tilt-key="for"
              onMouseMove={handleTilt}
              onMouseLeave={() => resetTilt('for')}
              style={tiltStyle('for')}
            >
              <span className="debate-detail__participant-label" style={{ transitionDelay: participantsRevealed ? '100ms' : '0ms' }}>For the Motion</span>
              <div className="debate-detail__participant-portrait debate-detail__participant-tilt">
                {manifest ? (
                  <img
                    src={manifest.forPortrait}
                    alt={`${debate.participants.for.name}, For the Motion, The Great Debate ${debatesData.competition.year}`}
                    className={`debate-detail__portrait-image ${manifest.portraitFormat === 'landscape' ? 'debate-detail__portrait-image--landscape' : ''} ${participantsRevealed ? 'revealed' : ''}`}
                    loading="lazy"
                    width="300"
                    height="400"
                  />
                ) : (
                  <div className="debate-detail__portrait-placeholder">
                    <svg className="debate-detail__portrait-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                    <span className="debate-detail__portrait-text">Portrait</span>
                  </div>
                )}
              </div>
              <span className="debate-detail__participant-position" style={{ transitionDelay: participantsRevealed ? '200ms' : '0ms' }}>FOR</span>
              <h2 className="debate-detail__participant-name" style={{ transitionDelay: participantsRevealed ? '300ms' : '0ms' }}>{debate.participants.for.name}</h2>
              <span className="debate-detail__participant-class" style={{ transitionDelay: participantsRevealed ? '400ms' : '0ms' }}>{debate.participants.for.class}</span>
              <span className="debate-detail__participant-semester" style={{ transitionDelay: participantsRevealed ? '500ms' : '0ms' }}>Semester {debate.participants.for.semester}</span>
            </div>

            {/* VS separator */}
            <div className={`debate-detail__vs-separator ${participantsRevealed ? 'animate-fade delay-3' : ''}`}>
              <span className="debate-detail__vs-symbol">VS</span>
            </div>

            {/* AGAINST */}
            <div className={`debate-detail__participant reveal-fade-in-up-slight ${participantsRevealed ? 'revealed' : ''} debate-detail__participant--hover`}
              data-tilt-key="against"
              onMouseMove={handleTilt}
              onMouseLeave={() => resetTilt('against')}
              style={tiltStyle('against')}
            >
              <span className="debate-detail__participant-label" style={{ transitionDelay: participantsRevealed ? '100ms' : '0ms' }}>Against the Motion</span>
              <div className="debate-detail__participant-portrait">
                {manifest ? (
                  <img
                    src={manifest.againstPortrait}
                    alt={`${debate.participants.against.name}, Against the Motion, The Great Debate ${debatesData.competition.year}`}
                    className={`debate-detail__portrait-image ${participantsRevealed ? 'revealed' : ''}`}
                    loading="lazy"
                    width="300"
                    height="400"
                  />
                ) : (
                  <div className="debate-detail__portrait-placeholder">
                    <svg className="debate-detail__portrait-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                    <span className="debate-detail__portrait-text">Portrait</span>
                  </div>
                )}
              </div>
              <span className="debate-detail__participant-position" style={{ transitionDelay: participantsRevealed ? '200ms' : '0ms' }}>AGAINST</span>
              <h2 className="debate-detail__participant-name" style={{ transitionDelay: participantsRevealed ? '300ms' : '0ms' }}>{debate.participants.against.name}</h2>
              <span className="debate-detail__participant-class" style={{ transitionDelay: participantsRevealed ? '400ms' : '0ms' }}>{debate.participants.against.class}</span>
              <span className="debate-detail__participant-semester" style={{ transitionDelay: participantsRevealed ? '500ms' : '0ms' }}>Semester {debate.participants.against.semester}</span>
            </div>
          </div>

          {/* Elegant editorial divider */}
          <div className={`debate-detail__section-divider reveal-fade-in-up-slight ${participantsRevealed ? 'revealed' : ''} debate-detail__divider--animate`}>
            <div className="debate-detail__divider-line"></div>
            <span className="debate-detail__divider-diamond"></span>
            <div className="debate-detail__divider-line"></div>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════
          THE VERDICT — Burgundy announcement
          ═══════════════════════════════════════ */}
      <div className="debate-detail__verdict-section">
        <div className="debate-detail__verdict-inner" ref={verdictRef}>
          <div className={`debate-detail__verdict-label ${verdictRevealed ? 'revealed' : ''}`}>
            <span className="debate-detail__verdict-rule"></span>
            <span className="debate-detail__verdict-heading">The Verdict</span>
            <span className="debate-detail__verdict-rule"></span>
          </div>

          <div className={`debate-detail__verdict-winner ${verdictRevealed ? 'revealed' : ''}`}>
            <span className="debate-detail__verdict-winner-name" data-winner>{debate.winner.name}</span>
            <span className="debate-detail__verdict-winner-position">Wins in the {debate.winner.position} position</span>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════
          GROUP PHOTO — Original event photograph
          ═══════════════════════════════════════ */}
      <div className="debate-detail__photo-section">
        <div className="debate-detail__photo-inner" ref={photoRef}>
          <h3 className="debate-detail__photo-heading">Group Photograph</h3>
          {manifest?.groupPhoto ? (
            <div className="debate-detail__group-photo-slot">
              <img
                src={manifest.groupPhoto}
                alt={`Group photograph of ${debate.participants.for.name} and ${debate.participants.against.name} — "${debate.topic}", The Great Debate ${debatesData.competition.year}`}
                className={`debate-detail__group-photo-image ${photoRevealed ? 'revealed' : ''}`}
                loading="lazy"
              />
            </div>
          ) : (
            <div className="debate-detail__group-photo-placeholder">
              <svg className="debate-detail__group-photo-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21 15 16 10 5 21" />
              </svg>
              <span className="debate-detail__group-photo-text">Event photograph forthcoming</span>
            </div>
          )}
        </div>
      </div>

      {/* ═══════════════════════════════════════
          DEBATE REPLAY — Argument explorer
          ═══════════════════════════════════════ */}
      <div className="debate-detail__replay-section">
        <div className="debate-detail__replay-inner" ref={photoRef}>
          <DebateReplay debateId={id} />
        </div>
      </div>

      {/* ═══════════════════════════════════════
          QUOTES — Key arguments as pull quotes
          ═══════════════════════════════════════ */}
      <div className="debate-detail__quotes-section">
        <div className="debate-detail__quotes-inner">
          <h3 className="debate-detail__quotes-heading">Key Arguments</h3>
          <div className="debate-detail__quotes-grid">
            <QuoteCard
              quote="Truth is the foundation of trust in any relationship"
              speaker={debate.participants.for.name}
              position="FOR"
              delay={200}
            />
            <QuoteCard
              quote="Compassion sometimes requires withholding painful truths"
              speaker={debate.participants.against.name}
              position="AGAINST"
              delay={500}
            />
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════
          NAVIGATION — Espresso dark footer
          ═══════════════════════════════════════ */}
      <div className="debate-detail__nav">
        <div className="debate-detail__nav-inner">
          <div className="debate-detail__nav-links">
            <a href="#results" className="debate-detail__nav-back">
              Back to All Results
            </a>
          </div>
          <div className="debate-detail__nav-arrows">
            {prevDebate ? (
              <a href={`#results/${prevDebate.id}`} className="debate-detail__nav-link debate-detail__nav-link--prev debate-detail__nav-link--hover" data-debate-nav>
                <span className="debate-detail__nav-link-direction">←</span>
                <span className="debate-detail__nav-link-label">Debate {prevDebate.id.replace('0', '')}</span>
              </a>
            ) : (
              <span className="debate-detail__nav-link debate-detail__nav-link--disabled">
                <span className="debate-detail__nav-link-direction">←</span>
                <span className="debate-detail__nav-link-label">Debate {prevId.replace('0', '')}</span>
              </span>
            )}

            {nextDebate ? (
              <a href={`#results/${nextDebate.id}`} className="debate-detail__nav-link debate-detail__nav-link--next debate-detail__nav-link--hover" data-debate-nav>
                <span className="debate-detail__nav-link-label">Debate {nextDebate.id.replace('0', '')}</span>
                <span className="debate-detail__nav-link-direction">→</span>
              </a>
            ) : (
              <span className="debate-detail__nav-link debate-detail__nav-link--disabled">
                <span className="debate-detail__nav-link-label">Debate {nextId.replace('0', '')}</span>
                <span className="debate-detail__nav-link-direction">→</span>
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
