import { Twitter } from "lucide-react";

const tweets = [
  {
    name: "Janice Taylor",
    role: "Founder, AI Healing",
    avatar: "https://i.pravatar.cc/100?img=5",
    text: "Absolutely loving KaroPitch, so intuitive and has made searching investors easier. Every founder should check it out!",
  },
  {
    name: "Alex Macdonald",
    role: "Serial Investor",
    avatar: "https://i.pravatar.cc/100?img=12",
    text: "More than half the deals my syndicate reviewed came from startups we discovered through KaroPitch.",
  },
  {
    name: "Justin Ahn",
    role: "Founder, Quidi Protocol",
    avatar: "https://i.pravatar.cc/100?img=8",
    text: "We found one of our seed round investors via the KaroPitch network. Couldn't have done it any other way.",
  },
  {
    name: "Gabby Cazeau",
    role: "Principal, Capital",
    avatar: "https://i.pravatar.cc/100?img=15",
    text: "The platform is incredibly helpful for founders searching for investors by stage and sector. Highly recommend.",
  },
  {
    name: "Christian Lecorps",
    role: "Founder, Atlas Prime",
    avatar: "https://i.pravatar.cc/100?img=21",
    text: "KaroPitch is one of the best things that happened to me as a founder so far. The reach is unmatched.",
  },
  {
    name: "Kenny Burks",
    role: "Founder, CarKenny",
    avatar: "https://i.pravatar.cc/100?img=33",
    text: "Started using KaroPitch recently to find mobility investors. Game changer for Bharat-focused startups.",
  },
];

export default function TwitterTestimonials() {
  // Split into two columns for a masonry-like stagger
  const col1 = tweets.filter((_, i) => i % 2 === 0);
  const col2 = tweets.filter((_, i) => i % 2 !== 0);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');

        .tt-section {
          position: relative;
          padding: 7rem 1.5rem;
          background: #FAFAFA;
          overflow: hidden;
        }
        .tt-section::before {
          content: '';
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(0,0,0,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,0,0,0.03) 1px, transparent 1px);
          background-size: 40px 40px;
          mask-image: radial-gradient(ellipse 90% 80% at 50% 50%, black 30%, transparent 100%);
          pointer-events: none;
        }
        .tt-section::after {
          content: '';
          position: absolute;
          width: 600px; height: 600px; border-radius: 50%;
          background: radial-gradient(circle, rgba(232,0,111,0.05) 0%, transparent 70%);
          top: 50%; left: 50%; transform: translate(-50%, -50%);
          pointer-events: none;
        }

        /* ── Heading ── */
        .tt-heading {
          text-align: center;
          margin-bottom: 4rem;
          position: relative; z-index: 1;
          animation: ttFade 0.6s ease forwards;
        }
        .tt-eyebrow {
          display: inline-block;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.72rem; font-weight: 700;
          letter-spacing: 0.12em; text-transform: uppercase;
          color: #007ce8; margin-bottom: 0.85rem;
        }
        .tt-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(2rem, 5vw, 3rem);
          font-weight: 800;
          color: #0D0D0D;
          letter-spacing: -0.03em;
          line-height: 1.15;
          margin-bottom: 0.75rem;
        }
        .tt-sub {
          font-family: 'DM Sans', sans-serif;
          font-size: 1rem;
          color: #999;
          font-weight: 400;
        }

        /* ── Grid ── */
        .tt-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
          max-width: 1000px;
          margin: 0 auto;
          position: relative; z-index: 1;
          align-items: start;
        }
        @media (max-width: 900px) {
          .tt-grid { grid-template-columns: repeat(2, 1fr); }
          .tt-col:nth-child(3) { display: none; }
        }
        @media (max-width: 560px) {
          .tt-grid { grid-template-columns: 1fr; }
          .tt-col:nth-child(2),
          .tt-col:nth-child(3) { display: none; }
        }

        .tt-col {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        /* col2 offset for stagger on desktop */
        @media (min-width: 901px) {
          .tt-col:nth-child(2) { margin-top: 1.75rem; }
          .tt-col:nth-child(3) { margin-top: 3.5rem; }
        }

        /* ── Card ── */
        .tt-card {
          background: #FFFFFF;
          border: 1.5px solid rgba(0,0,0,0.07);
          border-radius: 16px;
          padding: 1.4rem 1.5rem;
          box-shadow: 0 2px 14px rgba(0,0,0,0.04);
          transition: border-color 0.25s, box-shadow 0.25s, transform 0.25s;
          cursor: default;
          opacity: 0;
        }
        .tt-card:hover {
          border-color: rgba(232,0,111,0.18);
          box-shadow: 0 8px 32px rgba(232,0,111,0.07);
          transform: translateY(-3px);
        }

        /* stagger per card */
        .tt-card:nth-child(1) { animation: ttFade 0.5s ease 0.10s forwards; }
        .tt-card:nth-child(2) { animation: ttFade 0.5s ease 0.22s forwards; }
        .tt-card:nth-child(3) { animation: ttFade 0.5s ease 0.34s forwards; }

        /* ── Card header ── */
        .tt-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1rem;
        }
        .tt-person {
          display: flex;
          align-items: center;
          gap: 0.65rem;
        }
        .tt-avatar {
          width: 38px; height: 38px;
          border-radius: 50%;
          object-fit: cover;
          border: 2px solid rgba(232,0,111,0.12);
          flex-shrink: 0;
        }
        .tt-name {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.875rem; font-weight: 600;
          color: #0D0D0D;
          line-height: 1.2;
        }
        .tt-role {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.75rem; font-weight: 400;
          color: #999;
          margin-top: 0.1rem;
        }
        .tt-x-icon {
          color: #0D0D0D;
          opacity: 0.15;
          flex-shrink: 0;
          transition: opacity 0.2s, color 0.2s;
        }
        .tt-card:hover .tt-x-icon {
          opacity: 0.5;
          color: #007ce8;
        }

        /* ── Tweet text ── */
        .tt-text {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.9rem;
          color: #444;
          line-height: 1.7;
          font-weight: 400;
          padding-top: 0.9rem;
          border-top: 1px solid rgba(0,0,0,0.06);
        }

        @keyframes ttFade {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <section className="tt-section">

        {/* Heading */}
        <div className="tt-heading">
          <span className="tt-eyebrow">Social proof</span>
          <h2 className="tt-title">Why Founders Trust KaroStartup</h2>
          <p className="tt-sub">Don't take our word for it — hear from founders and investors.</p>
        </div>

        {/* Masonry-style 3-col grid */}
        <div className="tt-grid">

          {/* Col 1 — tweets 0, 2, 4 */}
          <div className="tt-col">
            {col1.map((tweet, i) => (
              <TweetCard key={i} tweet={tweet} />
            ))}
          </div>

          {/* Col 2 — tweets 1, 3, 5 (offset down) */}
          <div className="tt-col">
            {col2.map((tweet, i) => (
              <TweetCard key={i} tweet={tweet} />
            ))}
          </div>

          {/* Col 3 — repeat first two for fill on wider screens */}
          <div className="tt-col">
            {[tweets[4], tweets[1]].map((tweet, i) => (
              <TweetCard key={i} tweet={tweet} />
            ))}
          </div>

        </div>

      </section>
    </>
  );
}

function TweetCard({ tweet }) {
  return (
    <div className="tt-card">
      <div className="tt-header">
        <div className="tt-person">
          <img src={tweet.avatar} alt={tweet.name} className="tt-avatar" />
          <div>
            <div className="tt-name">{tweet.name}</div>
            <div className="tt-role">{tweet.role}</div>
          </div>
        </div>
        <Twitter size={16} className="tt-x-icon" />
      </div>
      <p className="tt-text">{tweet.text}</p>
    </div>
  );
}