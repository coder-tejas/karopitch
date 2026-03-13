import { ShoppingBag, Users, Factory, Cpu, Package, Globe } from "lucide-react";

const items = [
  {
    icon: ShoppingBag,
    title: "D2C Brands",
    desc: "Direct-to-consumer brands building products for modern Indian markets.",
    label: "Consumer",
  },
  {
    icon: Users,
    title: "Consumer Startups",
    desc: "Startups solving everyday problems for millions of users across India.",
    label: "Startups",
  },
  {
    icon: Package,
    title: "MSMEs",
    desc: "Small and medium businesses looking to scale with the right funding.",
    label: "Business",
  },
  {
    icon: Cpu,
    title: "SaaS Startups",
    desc: "Technology startups building scalable software platforms for Bharat.",
    label: "Tech",
  },
  {
    icon: Factory,
    title: "Manufacturing",
    desc: "Innovative product and manufacturing companies operating across India.",
    label: "Industry",
  },
  {
    icon: Globe,
    title: "Bharat-focused",
    desc: "Startups solving real problems across Tier-2 and Tier-3 India.",
    label: "Bharat",
  },
];

export default function WhoCanApply() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');

        .wca-section {
          position: relative;
          padding: 7rem 1.5rem;
          background: #0A0A0A;
          overflow: hidden;
        }

        /* subtle noise texture overlay */
        .wca-section::before {
          content: '';
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px);
          background-size: 40px 40px;
          mask-image: radial-gradient(ellipse 90% 80% at 50% 50%, black 30%, transparent 100%);
          pointer-events: none;
        }

        /* pink radial glow */
        .wca-section::after {
          content: '';
          position: absolute;
          width: 600px; height: 600px; border-radius: 50%;
          background: radial-gradient(circle, rgba(232,0,111,0.07) 0%, transparent 70%);
          top: 50%; left: 50%; transform: translate(-50%, -50%);
          pointer-events: none;
        }

        /* ── Heading ── */
        .wca-heading {
          text-align: center;
          margin-bottom: 4rem;
          position: relative; z-index: 1;
          animation: wcaFadeUp 0.6s ease forwards;
        }
        .wca-eyebrow {
          display: inline-block;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.72rem; font-weight: 700;
          letter-spacing: 0.12em; text-transform: uppercase;
          color: #E8006F;
          margin-bottom: 0.85rem;
        }
        .wca-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(2rem, 5vw, 3rem);
          font-weight: 800;
          color: #FFFFFF;
          letter-spacing: -0.03em;
          line-height: 1.15;
          margin-bottom: 0.75rem;
        }
        .wca-sub {
          font-family: 'DM Sans', sans-serif;
          font-size: 1rem;
          color: rgba(255,255,255,0.4);
          font-weight: 400;
          max-width: 480px;
          margin: 0 auto;
          line-height: 1.65;
        }

        /* ── Grid ── */
        .wca-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
          max-width: 1000px;
          margin: 0 auto;
          position: relative; z-index: 1;
        }

        @media (max-width: 900px) {
          .wca-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 560px) {
          .wca-grid { grid-template-columns: 1fr; }
        }

        /* ── Card ── */
        .wca-card {
          position: relative;
          background: #111111;
          border: 1.5px solid rgba(255,255,255,0.07);
          border-radius: 16px;
          padding: 1.6rem;
          overflow: hidden;
          cursor: default;
          transition: border-color 0.25s, box-shadow 0.25s, transform 0.25s;
          opacity: 0;
        }
        .wca-card:hover {
          border-color: rgba(232,0,111,0.25);
          box-shadow: 0 12px 40px rgba(232,0,111,0.08), 0 2px 12px rgba(0,0,0,0.4);
          transform: translateY(-4px);
        }

        /* card entrance stagger */
        .wca-card:nth-child(1) { animation: wcaFadeUp 0.5s ease 0.10s forwards; }
        .wca-card:nth-child(2) { animation: wcaFadeUp 0.5s ease 0.18s forwards; }
        .wca-card:nth-child(3) { animation: wcaFadeUp 0.5s ease 0.26s forwards; }
        .wca-card:nth-child(4) { animation: wcaFadeUp 0.5s ease 0.34s forwards; }
        .wca-card:nth-child(5) { animation: wcaFadeUp 0.5s ease 0.42s forwards; }
        .wca-card:nth-child(6) { animation: wcaFadeUp 0.5s ease 0.50s forwards; }

        /* top-right glow on hover via pseudo */
        .wca-card::after {
          content: '';
          position: absolute;
          top: -60px; right: -60px;
          width: 160px; height: 160px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(232,0,111,0.12) 0%, transparent 70%);
          opacity: 0;
          transition: opacity 0.3s;
          pointer-events: none;
        }
        .wca-card:hover::after { opacity: 1; }

        /* ── Icon box ── */
        .wca-icon-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1.1rem;
        }
        .wca-icon-box {
          width: 44px; height: 44px;
          border-radius: 10px;
          background: rgba(232,0,111,0.08);
          border: 1px solid rgba(232,0,111,0.15);
          display: flex; align-items: center; justify-content: center;
          color: #E8006F;
          flex-shrink: 0;
          transition: background 0.25s, border-color 0.25s;
        }
        .wca-card:hover .wca-icon-box {
          background: rgba(232,0,111,0.14);
          border-color: rgba(232,0,111,0.3);
        }

        .wca-label {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.68rem; font-weight: 700;
          letter-spacing: 0.09em; text-transform: uppercase;
          color: rgba(255,255,255,0.2);
          transition: color 0.25s;
        }
        .wca-card:hover .wca-label { color: rgba(232,0,111,0.5); }

        .wca-card-title {
          font-family: 'Syne', sans-serif;
          font-size: 1rem; font-weight: 700;
          color: #FFFFFF;
          letter-spacing: -0.02em;
          line-height: 1.3;
          margin-bottom: 0.5rem;
        }

        .wca-card-desc {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.875rem;
          color: rgba(255,255,255,0.4);
          line-height: 1.65;
          font-weight: 400;
        }

        /* ── CTA row ── */
        .wca-cta {
          display: flex;
          justify-content: center;
          margin-top: 3.5rem;
          position: relative; z-index: 1;
          animation: wcaFadeUp 0.5s ease 0.6s forwards;
          opacity: 0;
        }
        .wca-btn {
          display: inline-flex; align-items: center; gap: 0.5rem;
          padding: 0.8rem 1.8rem;
          background: #E8006F;
          color: #FFFFFF;
          border: none; border-radius: 10px;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.95rem; font-weight: 600;
          cursor: pointer;
          transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
          box-shadow: 0 4px 20px rgba(232,0,111,0.3);
        }
        .wca-btn:hover {
          background: #FF2D87;
          transform: translateY(-2px);
          box-shadow: 0 8px 28px rgba(232,0,111,0.4);
        }
        .wca-btn:active { transform: translateY(0); }

        @keyframes wcaFadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <section className="wca-section">

        {/* Heading */}
        <div className="wca-heading">
          <span className="wca-eyebrow">Who we serve</span>
          <h2 className="wca-title">Who Can Apply</h2>
          <p className="wca-sub">
            Karo Pitch welcomes founders from multiple industries building
            impactful businesses across India.
          </p>
        </div>

        {/* Grid */}
        <div className="wca-grid">
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <div key={i} className="wca-card">
                <div className="wca-icon-row">
                  <div className="wca-icon-box">
                    <Icon size={20} strokeWidth={1.8} />
                  </div>
                  <span className="wca-label">{item.label}</span>
                </div>
                <div className="wca-card-title">{item.title}</div>
                <p className="wca-card-desc">{item.desc}</p>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="wca-cta">
          <button className="wca-btn">
            Apply to Pitch
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8H13M9 4L13 8L9 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

      </section>
    </>
  );
}