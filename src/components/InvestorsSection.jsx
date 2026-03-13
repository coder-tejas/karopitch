const investors = [
  { name: "Sequoia Capital",       logo: "https://logo.clearbit.com/sequoiacap.com" },
  { name: "Accel",                 logo: "https://logo.clearbit.com/accel.com" },
  { name: "Y Combinator",          logo: "https://logo.clearbit.com/ycombinator.com" },
  { name: "Lightspeed Ventures",   logo: "https://logo.clearbit.com/lightspeedvp.com" },
  { name: "Tiger Global",          logo: "https://logo.clearbit.com/tigerglobal.com" },
  { name: "SoftBank Vision Fund",  logo: "https://logo.clearbit.com/softbank.com" },
  { name: "Andreessen Horowitz",   logo: "https://logo.clearbit.com/a16z.com" },
  { name: "Matrix Partners",       logo: "https://logo.clearbit.com/matrixpartners.com" },
  { name: "Kalaari Capital",       logo: "https://logo.clearbit.com/kalaari.com" },
  { name: "Nexus Venture Partners",logo: "https://logo.clearbit.com/nexusvp.com" },
];

function InvestorPill({ investor }) {
  return (
    <div className="inv-pill">
      <div className="inv-pill-logo">
        <img
          src={investor.logo}
          alt={investor.name}
          onError={(e) => {
            e.target.style.display = "none";
            e.target.nextSibling.style.display = "flex";
          }}
        />
        <span className="inv-pill-fallback">{investor.name[0]}</span>
      </div>
      <span className="inv-pill-name">{investor.name}</span>
    </div>
  );
}

export default function InvestorsSection() {
  const doubled = [...investors, ...investors];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');

        /* ── Section ── */
        .inv-section {
          position: relative;
          padding: 7rem 0;
          background: #FAFAFA;
          overflow: hidden;
        }

        /* grid bg */
        .inv-section::before {
          content: '';
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(0,0,0,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,0,0,0.03) 1px, transparent 1px);
          background-size: 40px 40px;
          mask-image: radial-gradient(ellipse 90% 80% at 50% 50%, black 30%, transparent 100%);
          pointer-events: none;
        }

        /* pink glow */
        .inv-section::after {
          content: '';
          position: absolute;
          width: 600px; height: 600px; border-radius: 50%;
          background: radial-gradient(circle, rgba(232,0,111,0.05) 0%, transparent 70%);
          top: 50%; left: 50%; transform: translate(-50%, -50%);
          pointer-events: none;
        }

        /* ── Heading ── */
        .inv-heading {
          text-align: center;
          padding: 0 1.5rem;
          margin-bottom: 4rem;
          position: relative; z-index: 1;
          animation: invFadeUp 0.6s ease forwards;
        }
        .inv-eyebrow {
          display: inline-block;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.72rem; font-weight: 700;
          letter-spacing: 0.12em; text-transform: uppercase;
          color: #E8006F;
          margin-bottom: 0.85rem;
        }
        .inv-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(1.8rem, 4.5vw, 2.8rem);
          font-weight: 800;
          color: #0D0D0D;
          letter-spacing: -0.03em;
          line-height: 1.15;
          margin-bottom: 0.75rem;
          max-width: 640px;
          margin-left: auto; margin-right: auto;
        }
        .inv-sub {
          font-family: 'DM Sans', sans-serif;
          font-size: 1rem;
          color: #999;
          font-weight: 400;
        }

        /* ── Marquee track ── */
        .inv-marquee-wrap {
          position: relative; z-index: 1;
          display: flex; flex-direction: column; gap: 1rem;
        }

        /* fade masks on left/right edges */
        .inv-marquee-wrap::before,
        .inv-marquee-wrap::after {
          content: '';
          position: absolute; top: 0; bottom: 0;
          width: 180px; z-index: 2;
          pointer-events: none;
        }
        .inv-marquee-wrap::before {
          left: 0;
          background: linear-gradient(to right, #FAFAFA 0%, transparent 100%);
        }
        .inv-marquee-wrap::after {
          right: 0;
          background: linear-gradient(to left, #FAFAFA 0%, transparent 100%);
        }

        .inv-track {
          display: flex;
          gap: 0.875rem;
          width: max-content;
        }
        .inv-track.left  { animation: invLeft  38s linear infinite; }
        .inv-track.right { animation: invRight 38s linear infinite; }

        .inv-track:hover { animation-play-state: paused; }

        /* ── Pill ── */
        .inv-pill {
          display: inline-flex; align-items: center; gap: 0.6rem;
          background: #FFFFFF;
          border: 1.5px solid rgba(0,0,0,0.07);
          border-radius: 100px;
          padding: 0.55rem 1.1rem 0.55rem 0.55rem;
          white-space: nowrap;
          box-shadow: 0 2px 10px rgba(0,0,0,0.04);
          transition: border-color 0.2s, box-shadow 0.2s, transform 0.2s;
          cursor: default;
        }
        .inv-pill:hover {
          border-color: rgba(232,0,111,0.2);
          box-shadow: 0 4px 20px rgba(232,0,111,0.08);
          transform: translateY(-2px);
        }

        .inv-pill-logo {
          width: 30px; height: 30px;
          border-radius: 50%;
          background: #F4F4F4;
          border: 1px solid rgba(0,0,0,0.06);
          display: flex; align-items: center; justify-content: center;
          overflow: hidden; flex-shrink: 0;
        }
        .inv-pill-logo img {
          width: 18px; height: 18px;
          object-fit: contain;
        }
        .inv-pill-fallback {
          display: none;
          align-items: center; justify-content: center;
          width: 100%; height: 100%;
          font-family: 'Syne', sans-serif;
          font-size: 0.75rem; font-weight: 800;
          color: #E8006F;
          background: rgba(232,0,111,0.08);
        }

        .inv-pill-name {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.875rem; font-weight: 500;
          color: #333;
        }

        /* ── Bottom CTA ── */
        .inv-cta {
          display: flex; align-items: center; justify-content: center;
          gap: 1.5rem;
          flex-wrap: wrap;
          margin-top: 4rem;
          padding: 0 1.5rem;
          position: relative; z-index: 1;
          animation: invFadeUp 0.5s ease 0.5s both;
        }
        .inv-cta-text {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.95rem;
          color: #999;
          font-weight: 400;
        }
        .inv-cta-text strong {
          color: #0D0D0D;
          font-weight: 600;
        }
        .inv-cta-btn {
          display: inline-flex; align-items: center; gap: 0.5rem;
          padding: 0.7rem 1.5rem;
          background: #E8006F;
          color: #FFFFFF;
          border: none; border-radius: 10px;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.9rem; font-weight: 600;
          cursor: pointer;
          transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
          box-shadow: 0 4px 20px rgba(232,0,111,0.25);
        }
        .inv-cta-btn:hover {
          background: #FF2D87;
          transform: translateY(-2px);
          box-shadow: 0 8px 28px rgba(232,0,111,0.35);
        }
        .inv-cta-btn:active { transform: translateY(0); }

        /* ── Animations ── */
        @keyframes invLeft {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        @keyframes invRight {
          from { transform: translateX(-50%); }
          to   { transform: translateX(0); }
        }
        @keyframes invFadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <section className="inv-section">

        {/* Heading */}
        <div className="inv-heading">
          <span className="inv-eyebrow">Our investor network</span>
          <h2 className="inv-title">Meet Investors Looking for the Next Big Startup</h2>
          <p className="inv-sub">Leading VC firms and angel investors attend Karo Pitch events.</p>
        </div>

        {/* Marquee rows */}
        <div className="inv-marquee-wrap">

          <div className="inv-track left">
            {doubled.map((inv, i) => <InvestorPill key={i} investor={inv} />)}
          </div>

          <div className="inv-track right">
            {doubled.map((inv, i) => <InvestorPill key={i} investor={inv} />)}
          </div>

        </div>

        {/* CTA */}
        <div className="inv-cta">
          <p className="inv-cta-text">
            <strong>380+ investors</strong> actively sourcing deals on Karo Pitch
          </p>
          <button className="inv-cta-btn">
            Explore Investors
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
              <path d="M3 7.5H12M8.5 4L12 7.5L8.5 11" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

      </section>
    </>
  );
}