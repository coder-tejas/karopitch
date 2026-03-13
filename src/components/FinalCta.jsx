export default function FinalCTA() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');

        .cta-section {
          position: relative;
          padding: 8rem 1.5rem;
          background: #0A0A0A;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* grid bg */
        .cta-section::before {
          content: '';
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px);
          background-size: 40px 40px;
          mask-image: radial-gradient(ellipse 80% 70% at 50% 50%, black 30%, transparent 100%);
          pointer-events: none;
        }

        /* large pink radial — hero-style */
        .cta-glow {
          position: absolute;
          width: 700px; height: 700px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(232,0,111,0.12) 0%, transparent 65%);
          top: 50%; left: 50%;
          transform: translate(-50%, -50%);
          pointer-events: none;
          animation: ctaPulse 5s ease-in-out infinite alternate;
        }

        /* decorative ring */
        .cta-ring {
          position: absolute;
          width: 520px; height: 520px;
          border-radius: 50%;
          border: 1px solid rgba(232,0,111,0.08);
          top: 50%; left: 50%;
          transform: translate(-50%, -50%);
          pointer-events: none;
          animation: ctaSpin 28s linear infinite;
        }
        .cta-ring-2 {
          position: absolute;
          width: 340px; height: 340px;
          border-radius: 50%;
          border: 1px dashed rgba(232,0,111,0.06);
          top: 50%; left: 50%;
          transform: translate(-50%, -50%);
          pointer-events: none;
          animation: ctaSpin 18s linear infinite reverse;
        }

        /* ── Inner content ── */
        .cta-inner {
          position: relative; z-index: 1;
          max-width: 680px;
          width: 100%;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0;
          animation: ctaFadeUp 0.7s ease forwards;
        }

        .cta-eyebrow {
          display: inline-block;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.72rem; font-weight: 700;
          letter-spacing: 0.12em; text-transform: uppercase;
          color: #E8006F;
          margin-bottom: 1.25rem;
        }

        .cta-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(2.2rem, 6vw, 3.8rem);
          font-weight: 800;
          color: #FFFFFF;
          letter-spacing: -0.03em;
          line-height: 1.1;
          margin-bottom: 1.25rem;
        }
        .cta-title .cta-accent {
          position: relative;
          display: inline-block;
          color: #E8006F;
        }
        .cta-title .cta-accent::after {
          content: '';
          position: absolute;
          left: 0; right: 0; bottom: 2px;
          height: 3px;
          background: linear-gradient(90deg, #E8006F, #FF2D87);
          border-radius: 2px;
          transform: scaleX(0); transform-origin: left;
          animation: ctaUnderline 0.5s ease 0.6s forwards;
        }

        .cta-sub {
          font-family: 'DM Sans', sans-serif;
          font-size: 1.05rem;
          color: rgba(255,255,255,0.4);
          line-height: 1.7;
          font-weight: 400;
          max-width: 480px;
          margin-bottom: 2.75rem;
          animation: ctaFadeUp 0.7s ease 0.15s both;
        }

        /* ── Buttons ── */
        .cta-buttons {
          display: flex;
          align-items: center;
          gap: 0.875rem;
          flex-wrap: wrap;
          justify-content: center;
          animation: ctaFadeUp 0.7s ease 0.28s both;
        }

        .cta-btn-primary {
          display: inline-flex; align-items: center; gap: 0.5rem;
          padding: 0.9rem 2rem;
          background: #E8006F;
          color: #FFFFFF;
          border: none; border-radius: 10px;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.95rem; font-weight: 600;
          cursor: pointer;
          transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
          box-shadow: 0 4px 24px rgba(232,0,111,0.35);
        }
        .cta-btn-primary:hover {
          background: #FF2D87;
          transform: translateY(-2px);
          box-shadow: 0 10px 36px rgba(232,0,111,0.45);
        }
        .cta-btn-primary:active { transform: translateY(0); }

        .cta-btn-secondary {
          display: inline-flex; align-items: center; gap: 0.5rem;
          padding: 0.9rem 2rem;
          background: transparent;
          color: rgba(255,255,255,0.8);
          border: 1.5px solid rgba(255,255,255,0.12);
          border-radius: 10px;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.95rem; font-weight: 600;
          cursor: pointer;
          transition: border-color 0.2s, color 0.2s, background 0.2s, transform 0.15s;
        }
        .cta-btn-secondary:hover {
          border-color: rgba(255,255,255,0.3);
          color: #FFFFFF;
          background: rgba(255,255,255,0.05);
          transform: translateY(-2px);
        }
        .cta-btn-secondary:active { transform: translateY(0); }

        /* ── Trust strip ── */
        .cta-trust {
          display: flex;
          align-items: center;
          gap: 1.75rem;
          flex-wrap: wrap;
          justify-content: center;
          margin-top: 3.5rem;
          padding-top: 2.5rem;
          border-top: 1px solid rgba(255,255,255,0.06);
          width: 100%;
          animation: ctaFadeUp 0.7s ease 0.42s both;
        }
        .cta-trust-item {
          display: flex; align-items: center; gap: 0.5rem;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.82rem; font-weight: 500;
          color: rgba(255,255,255,0.3);
        }
        .cta-trust-dot {
          width: 5px; height: 5px; border-radius: 50%;
          background: #E8006F; opacity: 0.6; flex-shrink: 0;
        }

        /* ── Footer strip ── */
        .cta-footer {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          padding: 1.25rem 2rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 0.5rem;
          border-top: 1px solid rgba(255,255,255,0.05);
          z-index: 1;
        }
        .cta-footer-logo {
          font-family: 'Syne', sans-serif;
          font-size: 1rem; font-weight: 800;
          color: rgba(255,255,255,0.6);
          letter-spacing: -0.02em;
        }
        .cta-footer-logo span { color: #E8006F; }
        .cta-footer-copy {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.75rem;
          color: rgba(255,255,255,0.2);
        }

        /* ── Animations ── */
        @keyframes ctaFadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes ctaUnderline {
          to { transform: scaleX(1); }
        }
        @keyframes ctaPulse {
          from { opacity: 0.8; transform: translate(-50%, -50%) scale(1); }
          to   { opacity: 1;   transform: translate(-50%, -50%) scale(1.08); }
        }
        @keyframes ctaSpin {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to   { transform: translate(-50%, -50%) rotate(360deg); }
        }
      `}</style>

      <section className="cta-section">

        {/* Decorative bg */}
        <div className="cta-glow" />
        <div className="cta-ring" />
        <div className="cta-ring-2" />

        {/* Content */}
        <div className="cta-inner">

          <span className="cta-eyebrow">The next step</span>

          <h2 className="cta-title">
            Ready to Pitch Your<br />
            <span className="cta-accent">Startup?</span>
          </h2>

          <p className="cta-sub">
            Join thousands of founders across India who are raising
            funding, finding mentors, and scaling their businesses on Karo Pitch.
          </p>

          <div className="cta-buttons">
            <button className="cta-btn-primary">
              Apply Now
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8H13M9 4L13 8L9 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button className="cta-btn-secondary">
              Partner With Us
              <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
                <path d="M2 7.5C2 4.46 4.46 2 7.5 2S13 4.46 13 7.5 10.54 13 7.5 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
                <path d="M10 7.5H5M7.5 5L5 7.5L7.5 10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>

          {/* Trust strip */}
          <div className="cta-trust">
            {[
              "Free to apply",
              "2,400+ founders onboard",
              "380+ active investors",
              "18 cities across India",
            ].map((item, i) => (
              <div key={i} className="cta-trust-item">
                <div className="cta-trust-dot" />
                {item}
              </div>
            ))}
          </div>

        </div>

        {/* Footer strip */}
        <div className="cta-footer">
          <div className="cta-footer-logo">Karo<span>Pitch</span></div>
          <span className="cta-footer-copy">© 2025 KaroPitch. All rights reserved.</span>
        </div>

      </section>
    </>
  );
}