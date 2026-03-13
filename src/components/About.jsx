import { useState, useRef, useEffect, useCallback } from "react";

const cards = [
  {
    title: "What is Karo Pitch?",
    description:
      "A curated platform where early-stage founders present their startups directly to investors through structured pitch events and a discovery platform.",
    label: "Platform",
    icon: "◈",
  },
  {
    title: "Why It Exists",
    description:
      "Thousands of founders across Tier-2 and Tier-3 cities build strong businesses but lack access to investor networks and startup ecosystems.",
    label: "Problem",
    icon: "⌖",
  },
  {
    title: "Connecting Founders & Investors",
    description:
      "Karo Pitch bridges the gap by bringing founders and investors together through curated pitch events and startup discovery.",
    label: "Bridge",
    icon: "⇌",
  },
  {
    title: "Built For Bharat",
    description:
      "We focus on founders across Bharat — from consumer brands and MSMEs to manufacturing and technology startups.",
    label: "Focus",
    icon: "◎",
  },
  {
    title: "Access to Opportunity",
    description:
      "Founders gain visibility, mentorship, and the opportunity to secure funding to grow their businesses.",
    label: "Opportunity",
    icon: "↗",
  },
  {
    title: "Mission",
    description:
      "Our mission is to empower ambitious founders across India by giving them access to capital, mentorship, and startup networks.",
    label: "Vision",
    icon: "✦",
  },
];

/* ── Particle star that floats inside a card ── */
function Star({ x, y, size, opacity, delay }) {
  return (
    <div
      style={{
        position: "absolute",
        left: `${x}%`,
        top: `${y}%`,
        width: size,
        height: size,
        borderRadius: "50%",
        background: "rgba(232,0,111,0.7)",
        opacity,
        animation: `starFloat 3s ease-in-out ${delay}s infinite alternate`,
        pointerEvents: "none",
        boxShadow: "0 0 4px rgba(232,0,111,0.5)",
      }}
    />
  );
}

/* ── Individual bento card ── */
function BentoCard({ card, index }) {
  const cardRef = useRef(null);
  const [spotlight, setSpotlight] = useState({ x: -999, y: -999 });
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [active, setActive] = useState(false);
  const [clicked, setClicked] = useState(false);

  // Stable random stars per card
  const stars = useRef(
    Array.from({ length: 10 }, (_, i) => ({
      x: Math.random() * 90 + 5,
      y: Math.random() * 85 + 5,
      size: Math.random() * 3 + 1.5,
      opacity: Math.random() * 0.4 + 0.15,
      delay: Math.random() * 2,
    }))
  ).current;

  const handleMouseMove = useCallback((e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setSpotlight({ x, y });

    // Tilt: map mouse to ±12deg
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    setTilt({
      rx: ((y - cy) / cy) * -10,
      ry: ((x - cx) / cx) * 10,
    });
  }, []);

  const handleMouseEnter = () => setActive(true);
  const handleMouseLeave = () => {
    setActive(false);
    setSpotlight({ x: -999, y: -999 });
    setTilt({ rx: 0, ry: 0 });
  };

  const handleClick = () => {
    setClicked(true);
    setTimeout(() => setClicked(false), 320);
  };

  const delay = index * 0.08;

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      style={{
        position: "relative",
        borderRadius: 16,
        padding: "1.75rem",
        cursor: "default",
        overflow: "hidden",
        background: "#111111",
        border: "1px solid rgba(255,255,255,0.07)",
        transform: active
          ? `perspective(700px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${clicked ? 0.97 : 1.02})`
          : clicked
          ? "scale(0.97)"
          : "perspective(700px) rotateX(0deg) rotateY(0deg) scale(1)",
        transition: active
          ? "transform 0.08s linear, box-shadow 0.3s ease, border-color 0.3s ease"
          : "transform 0.5s cubic-bezier(.23,1,.32,1), box-shadow 0.5s ease, border-color 0.5s ease",
        boxShadow: active
          ? "0 20px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(232,0,111,0.18)"
          : "0 4px 20px rgba(0,0,0,0.4)",
        borderColor: active ? "rgba(232,0,111,0.25)" : "rgba(255,255,255,0.07)",
        opacity: 0,
        animation: `bentoIn 0.55s cubic-bezier(.23,1,.32,1) ${delay}s forwards`,
      }}
    >
      {/* Spotlight overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: 16,
          pointerEvents: "none",
          background: active
            ? `radial-gradient(400px circle at ${spotlight.x}px ${spotlight.y}px, rgba(232,0,111,0.09) 0%, transparent 70%)`
            : "transparent",
          transition: "background 0.1s",
        }}
      />

      {/* Border glow on hover */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: 16,
          pointerEvents: "none",
          background: active
            ? `radial-gradient(300px circle at ${spotlight.x}px ${spotlight.y}px, rgba(232,0,111,0.15) 0%, transparent 60%)`
            : "transparent",
          opacity: active ? 1 : 0,
          transition: "opacity 0.3s",
          maskImage: "linear-gradient(black, black)",
          WebkitMaskImage: "linear-gradient(black,black)",
          // Paint only on border edge
          WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
          padding: 1,
          background: active
            ? `radial-gradient(300px circle at ${spotlight.x}px ${spotlight.y}px, rgba(232,0,111,0.5), transparent 70%)`
            : "transparent",
        }}
      />

      {/* Stars */}
      {active && stars.map((s, i) => <Star key={i} {...s} />)}

      {/* Click ripple */}
      {clicked && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: 16,
            background: "rgba(232,0,111,0.08)",
            animation: "ripple 0.32s ease-out forwards",
            pointerEvents: "none",
          }}
        />
      )}

      {/* Content */}
      <div style={{ position: "relative", zIndex: 1 }}>
        {/* Label + icon row */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.1rem" }}>
          <span
            style={{
              fontSize: "0.7rem",
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#E8006F",
              background: "rgba(232,0,111,0.1)",
              padding: "0.25rem 0.65rem",
              borderRadius: 100,
              border: "1px solid rgba(232,0,111,0.2)",
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            {card.label}
          </span>
          <span
            style={{
              fontSize: "1.3rem",
              color: "rgba(255,255,255,0.2)",
              lineHeight: 1,
              transition: "color 0.3s",
              ...(active ? { color: "rgba(232,0,111,0.5)" } : {}),
            }}
          >
            {card.icon}
          </span>
        </div>

        <h3
          style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: "1.05rem",
            fontWeight: 700,
            color: "#FFFFFF",
            letterSpacing: "-0.02em",
            lineHeight: 1.3,
            marginBottom: "0.75rem",
          }}
        >
          {card.title}
        </h3>

        <p
          style={{
            fontSize: "0.875rem",
            lineHeight: 1.65,
            color: "rgba(255,255,255,0.45)",
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 400,
          }}
        >
          {card.description}
        </p>
      </div>
    </div>
  );
}

/* ── About Bento section ── */
export default function AboutBento() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=DM+Sans:wght@300;400;500&display=swap');

        @keyframes bentoIn {
          from { opacity: 0; transform: translateY(24px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes starFloat {
          from { transform: translateY(0px) scale(1); }
          to   { transform: translateY(-6px) scale(1.2); }
        }
        @keyframes ripple {
          from { opacity: 1; transform: scale(1); }
          to   { opacity: 0; transform: scale(1.04); }
        }
        @keyframes headingIn {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <section
        style={{
          width: "100%",
          padding: "7rem 2rem",
          background: "#0A0A0A",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* Section heading */}
        <div
          style={{
            textAlign: "center",
            maxWidth: 560,
            marginBottom: "4rem",
            animation: "headingIn 0.6s ease forwards",
          }}
        >
          <span
            style={{
              display: "inline-block",
              fontSize: "0.72rem",
              fontWeight: 700,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#E8006F",
              marginBottom: "1rem",
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            Who we are
          </span>
          <h2
            style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: "clamp(2rem, 5vw, 3rem)",
              fontWeight: 800,
              color: "#FFFFFF",
              letterSpacing: "-0.03em",
              lineHeight: 1.15,
              marginBottom: "1rem",
            }}
          >
            About Karo Pitch
          </h2>
          <p
            style={{
              fontSize: "1rem",
              lineHeight: 1.7,
              color: "rgba(255,255,255,0.4)",
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 400,
            }}
          >
            Connecting ambitious founders across India with investors,
            mentorship, and the opportunities they need to scale.
          </p>
        </div>

        {/* Bento grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: "1rem",
            width: "100%",
            maxWidth: 1000,
          }}
        >
          {cards.map((card, i) => (
            <BentoCard key={card.label} card={card} index={i} />
          ))}
        </div>
      </section>
    </>
  );
}