export default function HowItWorksTimeline() {

  const steps = [
    {
      title: "Apply with your pitch deck",
      desc: "Submit your startup pitch deck and company details to Karo Pitch.",
      icon: "◈",
    },
    {
      title: "Get shortlisted",
      desc: "The KaroPitch team reviews applications and selects promising startups.",
      icon: "⌖",
    },
    {
      title: "Pitch live to investors",
      desc: "Shortlisted founders present their startup to investors during live pitch sessions.",
      icon: "⇌",
    },
    {
      title: "Raise funding & scale",
      desc: "Secure funding, mentorship, and scale your startup across India.",
      icon: "✦",
    },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');

        .hiw-section {
          position: relative;
          padding: 7rem 1.5rem;
          background: #FAFAFA;
          overflow: hidden;
        }

        /* faint grid bg matching hero */
        .hiw-section::before {
          content: '';
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(0,0,0,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,0,0,0.03) 1px, transparent 1px);
          background-size: 40px 40px;
          mask-image: radial-gradient(ellipse 90% 80% at 50% 50%, black 30%, transparent 100%);
          pointer-events: none;
        }

        /* pink ambient glow */
        .hiw-section::after {
          content: '';
          position: absolute;
          width: 500px; height: 500px; border-radius: 50%;
          background: radial-gradient(circle, rgba(232,0,111,0.05) 0%, transparent 70%);
          top: 50%; left: 50%; transform: translate(-50%, -50%);
          pointer-events: none;
        }

        /* ── Heading ── */
        .hiw-heading {
          text-align: center;
          margin-bottom: 5rem;
          position: relative; z-index: 1;
          animation: fadeUp 0.6s ease forwards;
        }
        .hiw-eyebrow {
          display: inline-block;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.72rem; font-weight: 700;
          letter-spacing: 0.12em; text-transform: uppercase;
          color: #E8006F;
          margin-bottom: 0.85rem;
        }
        .hiw-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(2rem, 5vw, 3rem);
          font-weight: 800;
          color: #0D0D0D;
          letter-spacing: -0.03em;
          line-height: 1.15;
          margin-bottom: 0.75rem;
        }
        .hiw-sub {
          font-family: 'DM Sans', sans-serif;
          font-size: 1rem;
          color: #999;
          font-weight: 400;
        }

        /* ── Timeline wrapper ── */
        .hiw-timeline {
          position: relative;
          max-width: 860px;
          margin: 0 auto;
          z-index: 1;
        }

        /* Vertical center line — desktop only */
        .hiw-line {
          position: absolute;
          left: 50%;
          top: 0; bottom: 0;
          width: 2px;
          transform: translateX(-50%);
          background: linear-gradient(to bottom,
            transparent,
            rgba(232,0,111,0.25) 8%,
            rgba(232,0,111,0.25) 92%,
            transparent
          );
        }
        @media (max-width: 640px) { .hiw-line { display: none; } }

        /* ── Each row ── */
        .hiw-row {
          display: flex;
          align-items: center;
          width: 100%;
          margin-bottom: 3.5rem;
          opacity: 0;
        }
        .hiw-row:last-child { margin-bottom: 0; }

        /* Staggered entrance — offset by 1 because hiw-line div is :nth-child(1) */
        .hiw-row:nth-child(2) { animation: fadeUp 0.55s ease 0.1s forwards; }
        .hiw-row:nth-child(3) { animation: fadeUp 0.55s ease 0.22s forwards; }
        .hiw-row:nth-child(4) { animation: fadeUp 0.55s ease 0.34s forwards; }
        .hiw-row:nth-child(5) { animation: fadeUp 0.55s ease 0.46s forwards; }

        /* Even rows: card left, spacer right */
        .hiw-row.even { flex-direction: row; }
        /* Odd rows: spacer left, card right */
        .hiw-row.odd  { flex-direction: row-reverse; }

        /* Mobile: stack everything */
        @media (max-width: 640px) {
          .hiw-row.even,
          .hiw-row.odd {
            flex-direction: column;
            align-items: flex-start;
          }
        }

        /* ── Card half ── */
        .hiw-card-half {
          width: calc(50% - 32px);
          display: flex;
        }
        .hiw-row.even .hiw-card-half { justify-content: flex-end; }
        .hiw-row.odd  .hiw-card-half { justify-content: flex-start; }

        @media (max-width: 640px) {
          .hiw-card-half {
            width: 100%;
            justify-content: flex-start !important;
            margin-left: 48px;
          }
        }

        /* ── Card ── */
        .hiw-card {
          background: #FFFFFF;
          border: 1.5px solid rgba(0,0,0,0.07);
          border-radius: 14px;
          padding: 1.5rem 1.6rem;
          max-width: 340px;
          width: 100%;
          box-shadow: 0 2px 16px rgba(0,0,0,0.05);
          transition: border-color 0.25s, box-shadow 0.25s, transform 0.25s;
          cursor: default;
        }
        .hiw-card:hover {
          border-color: rgba(232,0,111,0.2);
          box-shadow: 0 8px 32px rgba(232,0,111,0.08);
          transform: translateY(-3px);
        }

        .hiw-card-label {
          display: inline-flex; align-items: center; gap: 0.4rem;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.7rem; font-weight: 700;
          letter-spacing: 0.08em; text-transform: uppercase;
          color: #E8006F;
          background: rgba(232,0,111,0.08);
          border: 1px solid rgba(232,0,111,0.15);
          padding: 0.22rem 0.6rem;
          border-radius: 100px;
          margin-bottom: 0.9rem;
        }

        .hiw-card-title {
          font-family: 'Syne', sans-serif;
          font-size: 1rem; font-weight: 700;
          color: #0D0D0D;
          letter-spacing: -0.02em;
          line-height: 1.3;
          margin-bottom: 0.5rem;
        }

        .hiw-card-desc {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.875rem;
          color: #888;
          line-height: 1.65;
          font-weight: 400;
        }

        /* ── Center node ── */
        .hiw-node {
          flex-shrink: 0;
          width: 64px;
          display: flex; align-items: center; justify-content: center;
          position: relative;
          z-index: 2;
        }
        .hiw-dot-wrap {
          width: 40px; height: 40px;
          border-radius: 50%;
          background: #FFFFFF;
          border: 2px solid rgba(232,0,111,0.2);
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 0 0 6px rgba(232,0,111,0.06);
          transition: border-color 0.25s, box-shadow 0.25s;
        }
        .hiw-card:hover ~ .hiw-node .hiw-dot-wrap,
        .hiw-row:hover .hiw-dot-wrap {
          border-color: #E8006F;
          box-shadow: 0 0 0 8px rgba(232,0,111,0.1);
        }
        .hiw-dot-num {
          font-family: 'Syne', sans-serif;
          font-size: 0.75rem; font-weight: 800;
          color: #E8006F;
        }
        .hiw-dot-icon {
          font-size: 1rem;
          color: rgba(232,0,111,0.5);
        }

        /* Mobile: node sits to the left of the card as an inline marker */
        @media (max-width: 640px) {
          .hiw-node {
            position: absolute;
            left: 0; top: 0;
            width: 40px; height: 40px;
          }
          .hiw-row {
            position: relative;
            padding-top: 0;
          }
          /* vertical line for mobile — left-aligned */
          .hiw-row::before {
            content: '';
            position: absolute;
            left: 19px; top: 40px; bottom: -3.5rem;
            width: 2px;
            background: rgba(232,0,111,0.15);
          }
          .hiw-row:last-child::before { display: none; }
        }

        /* ── Spacer half ── */
        .hiw-spacer {
          width: calc(50% - 32px);
        }
        @media (max-width: 640px) { .hiw-spacer { display: none; } }

        /* ── Shared animation ── */
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <section className="hiw-section">

        {/* Heading */}
        <div className="hiw-heading">
          <span className="hiw-eyebrow">The process</span>
          <h2 className="hiw-title">How It Works</h2>
          <p className="hiw-sub">The journey from application to investment</p>
        </div>

        {/* Timeline */}
        <div className="hiw-timeline">
          <div className="hiw-line" />

          {steps.map((step, i) => (
            <div key={i} className={`hiw-row ${i % 2 === 0 ? "even" : "odd"}`}>

              {/* Card */}
              <div className="hiw-card-half">
                <div className="hiw-card">
                  <div className="hiw-card-label">
                    Step {i + 1}
                  </div>
                  <div className="hiw-card-title">{step.title}</div>
                  <p className="hiw-card-desc">{step.desc}</p>
                </div>
              </div>

              {/* Center node */}
              <div className="hiw-node">
                <div className="hiw-dot-wrap">
                  <span className="hiw-dot-num">{i + 1}</span>
                </div>
              </div>

              {/* Spacer */}
              <div className="hiw-spacer" />

            </div>
          ))}
        </div>

      </section>
    </>
  );
}