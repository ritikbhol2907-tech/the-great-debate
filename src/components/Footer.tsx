import './Footer.css';

export function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="footer__inner">
        {/* Top decorative line */}
        <div className="footer__decorative-line">
          <span className="footer__gold-bar"></span>
        </div>

        {/* Logos row */}
        <div className="footer__logos">
          <img
            src="/Literature_and_public_speaking_division_logo.png"
            alt="Literature and Public Speaking Division"
            className="footer__footer-logo footer__footer-logo--lps"
          />
          <div className="footer__logo-separator">
            <span className="footer__logo-diamond"></span>
          </div>
          <img
            src="/nfsu logo.webp"
            alt="NFSU Tripura Campus"
            className="footer__footer-logo footer__footer-logo--nfsu"
          />
        </div>

        {/* Text content */}
        <div className="footer__text">
          <p className="footer__event-name">The Great Debate — Results 2026</p>
          <p className="footer__organizer">
            Organized by the Literature and Public Speaking Division, Cultural Club,
            National Forensic Sciences University, Tripura Campus.
          </p>
        </div>

        {/* Bottom line */}
        <div className="footer__bottom-line">
          <span className="footer__copyright text-small">
            © 2026 NFSU TC. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}
