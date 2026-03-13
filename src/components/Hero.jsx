import { useState, useEffect } from "react";

const NAV_LINKS = [
  { label: "Platform", hasDropdown: true },
  { label: "Pricing" },
  { label: "For Investors" },
  { label: "Resources", hasDropdown: true },
];

const FOUNDERS = [
  { initials: "AK", color: "#FF6B6B" },
  { initials: "MS", color: "#4ECDC4" },
  { initials: "RV", color: "#45B7D1" },
  { initials: "PS", color: "#96CEB4" },
  { initials: "TG", color: "#FFEAA7" },
];

export default function Hero() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Clash+Display:wght@400;500;600;700&family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --pink: #E8006F;
          --pink-light: #FF2D87;
          --pink-muted: rgba(232, 0, 111, 0.08);
          --dark: #0D0D0D;
          --gray-900: #111111;
          --gray-600: #666;
          --gray-400: #999;
          --gray-100: #F7F7F7;
          --white: #FFFFFF;
          --border: rgba(0,0,0,0.07);
          --nav-blur: rgba(255,255,255,0.85);
        }

        body { background: var(--white); font-family: 'DM Sans', sans-serif; }

        /* ─── NAVBAR ─── */
        .navbar {
          position: fixed; top: 0; left: 0; right: 0; z-index: 100;
          padding: 0 2rem;
          height: 64px;
          display: flex; align-items: center; justify-content: space-between;
          background: var(--nav-blur);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-bottom: 1px solid var(--border);
          transition: box-shadow 0.3s ease;
        }
        .navbar.scrolled { box-shadow: 0 2px 24px rgba(0,0,0,0.06); }

        .nav-logo {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: 1.3rem;
          color: var(--dark);
          letter-spacing: -0.02em;
          cursor: pointer;
          display: flex; align-items: center; gap: 0.4rem;
        }
        .nav-logo span { color: var(--pink); }

        .nav-links {
          display: flex; align-items: center; gap: 0.25rem;
          list-style: none;
        }
        @media (max-width: 768px) { .nav-links { display: none; } }

        .nav-link {
          display: flex; align-items: center; gap: 0.3rem;
          padding: 0.5rem 0.85rem;
          border-radius: 8px;
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--gray-600);
          cursor: pointer;
          transition: color 0.2s, background 0.2s;
          border: none; background: none;
          font-family: 'DM Sans', sans-serif;
        }
        .nav-link:hover { color: var(--dark); background: var(--gray-100); }
        .nav-link svg { opacity: 0.5; }

        .nav-actions { display: flex; align-items: center; gap: 0.75rem; }

        .btn-ghost {
          padding: 0.5rem 1.1rem;
          border: 1.5px solid var(--border);
          border-radius: 8px;
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--dark);
          background: transparent;
          cursor: pointer;
          transition: border-color 0.2s, background 0.2s;
          font-family: 'DM Sans', sans-serif;
        }
        .btn-ghost:hover { border-color: var(--pink); color: var(--pink); }

        .btn-primary {
          display: inline-flex; align-items: center; gap: 0.4rem;
          padding: 0.5rem 1.2rem;
          border-radius: 8px;
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--white);
          background: var(--pink);
          border: none; cursor: pointer;
          transition: background 0.2s, transform 0.15s;
          font-family: 'DM Sans', sans-serif;
          white-space: nowrap;
        }
        .btn-primary:hover { background: var(--pink-light); transform: translateY(-1px); }
        .btn-primary:active { transform: translateY(0); }

        .hamburger {
          display: none;
          flex-direction: column; gap: 5px;
          cursor: pointer; padding: 4px;
          border: none; background: none;
        }
        @media (max-width: 768px) { .hamburger { display: flex; } }
        .hamburger span {
          display: block; width: 22px; height: 2px;
          background: var(--dark); border-radius: 2px;
          transition: all 0.25s ease;
        }
        .hamburger.open span:nth-child(1) { transform: rotate(45deg) translate(5px, 5px); }
        .hamburger.open span:nth-child(2) { opacity: 0; }
        .hamburger.open span:nth-child(3) { transform: rotate(-45deg) translate(5px, -5px); }

        .mobile-menu {
          display: none;
          position: fixed; top: 64px; left: 0; right: 0;
          background: var(--white);
          border-bottom: 1px solid var(--border);
          padding: 1rem 2rem 1.5rem;
          flex-direction: column; gap: 0.25rem;
          z-index: 99;
        }
        .mobile-menu.open { display: flex; }
        .mobile-link {
          padding: 0.75rem 0; font-size: 0.95rem; font-weight: 500;
          color: var(--gray-600); cursor: pointer; border-bottom: 1px solid var(--border);
        }

        /* ─── HERO ─── */
        .hero {
          min-height: 100vh;
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          padding: 120px 2rem 80px;
          position: relative; overflow: hidden;
          background: #FAFAFA;
        }

        /* Subtle grid bg */
        .hero::before {
          content: '';
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(0,0,0,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,0,0,0.03) 1px, transparent 1px);
          background-size: 40px 40px;
          mask-image: radial-gradient(ellipse 80% 70% at 50% 40%, black 40%, transparent 100%);
          pointer-events: none;
        }

        /* Pink radial glow */
        .hero::after {
          content: '';
          position: absolute;
          width: 600px; height: 600px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(232,0,111,0.06) 0%, transparent 70%);
          top: 50%; left: 50%; transform: translate(-50%, -60%);
          pointer-events: none;
        }

        .hero-inner {
          position: relative; z-index: 1;
          max-width: 780px; width: 100%;
          display: flex; flex-direction: column; align-items: center;
          text-align: center;
          gap: 0;
        }

        /* Social proof pill */
        .social-pill {
          display: inline-flex; align-items: center; gap: 0.6rem;
          background: var(--white);
          border: 1px solid var(--border);
          border-radius: 100px;
          padding: 0.35rem 0.85rem 0.35rem 0.35rem;
          margin-bottom: 2rem;
          box-shadow: 0 2px 12px rgba(0,0,0,0.05);
          opacity: 0; animation: fadeUp 0.6s ease 0.1s forwards;
        }
        .avatar-stack {
          display: flex;
        }
        .avatar {
          width: 28px; height: 28px;
          border-radius: 50%;
          border: 2px solid var(--white);
          display: flex; align-items: center; justify-content: center;
          font-size: 0.6rem; font-weight: 700; color: var(--dark);
          margin-left: -8px;
          overflow: hidden;
        }
        .avatar:first-child { margin-left: 0; }
        .pill-text {
          font-size: 0.8rem; font-weight: 500; color: var(--gray-600);
        }
        .pill-text strong { color: var(--dark); }

        /* Headline */
        .hero-headline {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: clamp(2.4rem, 6vw, 4rem);
          line-height: 1.1;
          letter-spacing: -0.03em;
          color: var(--dark);
          margin-bottom: 1.25rem;
          opacity: 0; animation: fadeUp 0.7s ease 0.2s forwards;
        }
        .hero-headline .accent {
          position: relative; display: inline-block;
          color: var(--pink);
        }
        .hero-headline .accent::after {
          content: '';
          position: absolute; left: 0; bottom: 2px; right: 0;
          height: 3px;
          background: linear-gradient(90deg, var(--pink), var(--pink-light));
          border-radius: 2px;
          transform: scaleX(0); transform-origin: left;
          animation: underlineIn 0.5s ease 0.8s forwards;
        }

        .hero-sub {
          font-size: 1.05rem;
          line-height: 1.65;
          color: var(--gray-400);
          max-width: 500px;
          margin-bottom: 2.5rem;
          font-weight: 400;
          opacity: 0; animation: fadeUp 0.7s ease 0.35s forwards;
        }

        /* CTA buttons */
        .cta-group {
          display: flex; align-items: center; gap: 0.875rem;
          flex-wrap: wrap; justify-content: center;
          opacity: 0; animation: fadeUp 0.7s ease 0.45s forwards;
        }

        .btn-cta-primary {
          display: inline-flex; align-items: center; gap: 0.5rem;
          padding: 0.8rem 1.8rem;
          background: var(--pink);
          color: var(--white);
          border: none; border-radius: 10px;
          font-size: 0.95rem; font-weight: 600;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
          box-shadow: 0 4px 20px rgba(232, 0, 111, 0.25);
        }
        .btn-cta-primary:hover {
          background: var(--pink-light);
          transform: translateY(-2px);
          box-shadow: 0 8px 28px rgba(232, 0, 111, 0.35);
        }
        .btn-cta-primary:active { transform: translateY(0); }

        .btn-cta-secondary {
          display: inline-flex; align-items: center; gap: 0.5rem;
          padding: 0.8rem 1.8rem;
          background: var(--white);
          color: var(--dark);
          border: 1.5px solid rgba(0,0,0,0.12);
          border-radius: 10px;
          font-size: 0.95rem; font-weight: 600;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          transition: border-color 0.2s, background 0.2s, transform 0.15s;
        }
        .btn-cta-secondary:hover {
          border-color: var(--dark);
          background: var(--gray-100);
          transform: translateY(-2px);
        }
        .btn-cta-secondary:active { transform: translateY(0); }

        /* Stats row */
        .stats-row {
          display: flex; align-items: center; gap: 2.5rem;
          margin-top: 4rem;
          padding-top: 2rem;
          border-top: 1px solid var(--border);
          width: 100%;
          justify-content: center;
          opacity: 0; animation: fadeUp 0.7s ease 0.6s forwards;
          flex-wrap: wrap;
        }
        .stat { text-align: center; }
        .stat-num {
          font-family: 'Syne', sans-serif;
          font-size: 1.6rem; font-weight: 800;
          color: var(--dark); letter-spacing: -0.03em;
          line-height: 1;
        }
        .stat-num span { color: var(--pink); }
        .stat-label {
          font-size: 0.78rem; font-weight: 500;
          color: var(--gray-400); margin-top: 0.25rem;
          text-transform: uppercase; letter-spacing: 0.06em;
        }
        .stat-divider {
          width: 1px; height: 36px;
          background: var(--border);
        }

        /* Animations */
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes underlineIn {
          to { transform: scaleX(1); }
        }
      `}</style>

      {/* NAVBAR */}
      <nav className={`navbar${scrolled ? " scrolled" : ""}`}>
        <div className="nav-logo">
          Karo<span>Pitch</span>
        </div>

        <ul className="nav-links">
          {NAV_LINKS.map((l) => (
            <li key={l.label}>
              <button className="nav-link">
                {l.label}
                {l.hasDropdown && (
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
              </button>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <button className="btn-ghost">Log in</button>
          <button className="btn-primary">
            Apply to Pitch
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M3 7H11M8 4L11 7L8 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <button
            className={`hamburger${menuOpen ? " open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span/><span/><span/>
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <div className={`mobile-menu${menuOpen ? " open" : ""}`}>
        {NAV_LINKS.map((l) => (
          <div key={l.label} className="mobile-link">{l.label}</div>
        ))}
      </div>

      {/* HERO */}
      <section className="hero">
        <div className="hero-inner">

          {/* Social proof */}
          <div className="social-pill">
            <div className="avatar-stack">
              {FOUNDERS.map((f, i) => (
                <div key={i} className="avatar" style={{ background: f.color }}>
                  {f.initials}
                </div>
              ))}
            </div>
            <span className="pill-text">
              <strong>2,400+</strong> founders raising with KaroPitch 🤝
            </span>
          </div>

          {/* Headline */}
          <h1 className="hero-headline">
            Pitch Your Startup to<br />
            India's <span className="accent">Top Investors.</span>
          </h1>

          {/* Subtext */}
          <p className="hero-sub">
            KaroPitch is the platform where founders from across India pitch their startups, 
            connect with the right investors, and raise the funding they need — simply and transparently.
          </p>

          {/* CTAs */}
          <div className="cta-group">
            <button className="btn-cta-primary">
              Apply to Pitch
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8H13M9 4L13 8L9 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button className="btn-cta-secondary">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.6"/>
                <path d="M6 5.5L10.5 8L6 10.5V5.5Z" fill="currentColor"/>
              </svg>
              Explore Startups
            </button>
          </div>

          {/* Stats */}
          <div className="stats-row">
            <div className="stat">
              <div className="stat-num">₹<span>42</span>Cr+</div>
              <div className="stat-label">Raised via platform</div>
            </div>
            <div className="stat-divider"/>
            <div className="stat">
              <div className="stat-num"><span>380</span>+</div>
              <div className="stat-label">Active investors</div>
            </div>
            <div className="stat-divider"/>
            <div className="stat">
              <div className="stat-num"><span>18</span> cities</div>
              <div className="stat-label">Across India</div>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}