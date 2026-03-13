import { useState, useEffect } from "react";

const startups = [
  {
    founder: "Harsh Nigam",
    startup: "Propulsion AI",
    category: "AI SaaS",
    desc: "AI analytics platform helping companies automate decision making.",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&q=80",
  },
  {
    founder: "Sarah Chen",
    startup: "GreenCart",
    category: "D2C",
    desc: "Sustainable grocery delivery platform focused on eco products.",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&q=80",
  },
  {
    founder: "Daniel Roberts",
    startup: "Finlytics",
    category: "Fintech",
    desc: "Financial intelligence platform for startups and SMBs.",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80",
  },
  {
    founder: "Aarav Patel",
    startup: "AgroLink",
    category: "Bharat Startup",
    desc: "Connecting rural farmers directly with wholesale buyers.",
    img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&q=80",
  },
  {
    founder: "Olivia Walker",
    startup: "HealthBridge",
    category: "HealthTech",
    desc: "Telemedicine platform improving healthcare access in small towns.",
    img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&q=80",
  },
  {
    founder: "Lucas Martin",
    startup: "Manufacto",
    category: "Manufacturing",
    desc: "Smart automation tools for Indian manufacturing units.",
    img: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=600&q=80",
  },
  {
    founder: "Riya Kapoor",
    startup: "EduSpark",
    category: "EdTech",
    desc: "AI-powered learning tools for students across India.",
    img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&q=80",
  },
  {
    founder: "James Carter",
    startup: "RetailIQ",
    category: "Retail Tech",
    desc: "Data intelligence platform for offline retail stores.",
    img: "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?w=600&q=80",
  },
  {
    founder: "Neha Sharma",
    startup: "EcoBuild",
    category: "ClimateTech",
    desc: "Sustainable construction materials for modern infrastructure.",
    img: "https://images.unsplash.com/photo-1554151228-14d9def656e4?w=600&q=80",
  },
];

export default function FeaturedStartups() {
  const [index, setIndex] = useState(0);
  const [cols, setCols] = useState(3);
  const [animDir, setAnimDir] = useState(null); // "left" | "right"
  const [visible, setVisible] = useState(true);

  // Responsive: update visible col count
  useEffect(() => {
    const update = () => {
      if (window.innerWidth < 640) setCols(1);
      else if (window.innerWidth < 960) setCols(2);
      else setCols(3);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const maxIndex = startups.length - cols;

  const go = (dir) => {
    const next = dir === "next"
      ? Math.min(index + 1, maxIndex)
      : Math.max(index - 1, 0);
    if (next === index) return;

    setAnimDir(dir === "next" ? "left" : "right");
    setVisible(false);
    setTimeout(() => {
      setIndex(next);
      setVisible(true);
      setAnimDir(null);
    }, 220);
  };

  const canPrev = index > 0;
  const canNext = index < maxIndex;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');

        .fs-section {
          position: relative;
          padding: 7rem 1.5rem;
          background: #0A0A0A;
          overflow: hidden;
        }
        .fs-section::before {
          content: '';
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px);
          background-size: 40px 40px;
          mask-image: radial-gradient(ellipse 90% 80% at 50% 50%, black 30%, transparent 100%);
          pointer-events: none;
        }
        .fs-section::after {
          content: '';
          position: absolute;
          width: 600px; height: 600px; border-radius: 50%;
          background: radial-gradient(circle, rgba(232,0,111,0.06) 0%, transparent 70%);
          top: 50%; left: 50%; transform: translate(-50%, -50%);
          pointer-events: none;
        }

        /* ── Heading ── */
        .fs-heading {
          text-align: center;
          margin-bottom: 4rem;
          position: relative; z-index: 1;
          animation: fsFadeUp 0.6s ease forwards;
        }
        .fs-eyebrow {
          display: inline-block;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.72rem; font-weight: 700;
          letter-spacing: 0.12em; text-transform: uppercase;
          color: #E8006F; margin-bottom: 0.85rem;
        }
        .fs-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(2rem, 5vw, 3rem);
          font-weight: 800;
          color: #FFFFFF;
          letter-spacing: -0.03em;
          line-height: 1.15;
          margin-bottom: 0.75rem;
        }
        .fs-sub {
          font-family: 'DM Sans', sans-serif;
          font-size: 1rem;
          color: rgba(255,255,255,0.4);
          font-weight: 400;
        }

        /* ── Carousel wrapper ── */
        .fs-carousel {
          position: relative;
          max-width: 1020px;
          margin: 0 auto;
          z-index: 1;
        }

        /* ── Cards grid ── */
        .fs-grid {
          display: grid;
          gap: 1rem;
          transition: opacity 0.22s ease, transform 0.22s ease;
        }
        .fs-grid[data-cols="3"] { grid-template-columns: repeat(3, 1fr); }
        .fs-grid[data-cols="2"] { grid-template-columns: repeat(2, 1fr); }
        .fs-grid[data-cols="1"] { grid-template-columns: 1fr; }

        .fs-grid.hidden {
          opacity: 0;
          transform: translateX(var(--slide-offset, -16px));
        }
        .fs-grid.visible {
          opacity: 1;
          transform: translateX(0);
        }

        /* ── Card ── */
        .fs-card {
          position: relative;
          border-radius: 16px;
          overflow: hidden;
          height: 400px;
          cursor: default;
          border: 1px solid rgba(255,255,255,0.06);
          box-shadow: 0 4px 24px rgba(0,0,0,0.4);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .fs-card:hover {
          transform: translateY(-5px) scale(1.01);
          box-shadow: 0 16px 48px rgba(0,0,0,0.6), 0 0 0 1px rgba(232,0,111,0.15);
        }

        .fs-card img {
          width: 100%; height: 100%;
          object-fit: cover;
          object-position: top;
          display: block;
          transition: transform 0.5s ease;
        }
        .fs-card:hover img { transform: scale(1.04); }

        .fs-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(
            to top,
            rgba(0,0,0,0.92) 0%,
            rgba(0,0,0,0.55) 45%,
            rgba(0,0,0,0.1) 100%
          );
          padding: 1.5rem;
          display: flex; flex-direction: column; justify-content: flex-end;
        }

        .fs-category {
          display: inline-block;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.68rem; font-weight: 700;
          letter-spacing: 0.08em; text-transform: uppercase;
          color: #E8006F;
          background: rgba(232,0,111,0.12);
          border: 1px solid rgba(232,0,111,0.25);
          padding: 0.2rem 0.6rem;
          border-radius: 100px;
          margin-bottom: 0.7rem;
          width: fit-content;
        }

        .fs-startup-name {
          font-family: 'Syne', sans-serif;
          font-size: 1.15rem; font-weight: 800;
          color: #FFFFFF;
          letter-spacing: -0.02em;
          line-height: 1.2;
          margin-bottom: 0.4rem;
        }

        .fs-startup-desc {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.82rem;
          color: rgba(255,255,255,0.6);
          line-height: 1.55;
          font-weight: 400;
          margin-bottom: 0.75rem;
        }

        .fs-founder-row {
          display: flex; align-items: center; gap: 0.5rem;
          padding-top: 0.7rem;
          border-top: 1px solid rgba(255,255,255,0.1);
        }
        .fs-founder-dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: #E8006F; flex-shrink: 0;
        }
        .fs-founder-name {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.78rem; font-weight: 500;
          color: rgba(255,255,255,0.45);
        }

        /* ── Nav buttons ── */
        .fs-nav {
          display: flex; align-items: center; justify-content: center;
          gap: 0.75rem;
          margin-top: 2.5rem;
        }

        .fs-nav-btn {
          width: 42px; height: 42px;
          border-radius: 50%;
          background: rgba(255,255,255,0.05);
          border: 1.5px solid rgba(255,255,255,0.1);
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          color: rgba(255,255,255,0.5);
          transition: background 0.2s, border-color 0.2s, color 0.2s, transform 0.15s;
        }
        .fs-nav-btn:hover:not(:disabled) {
          background: rgba(232,0,111,0.12);
          border-color: rgba(232,0,111,0.3);
          color: #E8006F;
          transform: scale(1.08);
        }
        .fs-nav-btn:disabled {
          opacity: 0.25;
          cursor: not-allowed;
        }

        /* progress dots */
        .fs-dots {
          display: flex; gap: 0.4rem; align-items: center;
        }
        .fs-dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: rgba(255,255,255,0.15);
          transition: background 0.2s, width 0.2s;
          cursor: pointer;
        }
        .fs-dot.active {
          background: #E8006F;
          width: 20px;
          border-radius: 3px;
        }

        @keyframes fsFadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <section className="fs-section">

        {/* Heading */}
        <div className="fs-heading">
          <span className="fs-eyebrow">Pitching now</span>
          <h2 className="fs-title">Featured Startups</h2>
          <p className="fs-sub">Meet founders building the next generation of startups.</p>
        </div>

        {/* Carousel */}
        <div className="fs-carousel">

          <div
            className={`fs-grid ${visible ? "visible" : "hidden"}`}
            data-cols={cols}
            style={{ "--slide-offset": animDir === "left" ? "-16px" : "16px" }}
          >
            {startups.slice(index, index + cols).map((s, i) => (
              <div key={s.startup} className="fs-card">
                <img src={s.img} alt={s.startup} />
                <div className="fs-overlay">
                  <span className="fs-category">{s.category}</span>
                  <div className="fs-startup-name">{s.startup}</div>
                  <p className="fs-startup-desc">{s.desc}</p>
                  <div className="fs-founder-row">
                    <div className="fs-founder-dot" />
                    <span className="fs-founder-name">Founded by {s.founder}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Nav */}
          <div className="fs-nav">
            <button className="fs-nav-btn" onClick={() => go("prev")} disabled={!canPrev}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M10 3L5 8L10 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            <div className="fs-dots">
              {Array.from({ length: maxIndex + 1 }).map((_, i) => (
                <div
                  key={i}
                  className={`fs-dot${i === index ? " active" : ""}`}
                  onClick={() => {
                    setAnimDir(i > index ? "left" : "right");
                    setVisible(false);
                    setTimeout(() => { setIndex(i); setVisible(true); setAnimDir(null); }, 220);
                  }}
                />
              ))}
            </div>

            <button className="fs-nav-btn" onClick={() => go("next")} disabled={!canNext}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M6 3L11 8L6 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>

        </div>

      </section>
    </>
  );
}