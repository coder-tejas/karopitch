import { useState } from "react";

const faqs = [
  {
    q: "Who can apply to Karo Pitch?",
    a: "Any early-stage founder building a startup in India can apply — whether you're in D2C, SaaS, HealthTech, AgriTech, Manufacturing, or any other sector. We especially welcome founders from Tier-2 and Tier-3 cities.",
  },
  {
    q: "Is it free to apply?",
    a: "Yes, applying to Karo Pitch is completely free for founders. There are no hidden charges or commissions taken from any funding you raise through the platform.",
  },
  {
    q: "What stage should my startup be at?",
    a: "We primarily work with pre-seed and seed stage startups. You don't need revenue, but you should have a clear problem statement, a working prototype or MVP, and an understanding of your target market.",
  },
  {
    q: "How are startups selected for pitch events?",
    a: "The Karo Pitch team reviews every application and shortlists startups based on the strength of the idea, founder background, market size, and early traction. Selected founders are notified within 7–10 business days.",
  },
  {
    q: "What kind of investors attend Karo Pitch events?",
    a: "Our network includes angel investors, family offices, micro-VCs, and institutional venture capital firms actively looking for early-stage deals in India. All investors are verified before being granted access to our platform.",
  },
  {
    q: "How can investors or partners collaborate with Karo Pitch?",
    a: "Investors and corporate partners can reach out through the Partner With Us page. We offer deal flow access, co-branded pitch events, and custom scouting programs tailored to your thesis.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(null);

  const toggle = (i) => setOpen(open === i ? null : i);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');

        .faq-section {
          position: relative;
          padding: 7rem 1.5rem;
          background: #FAFAFA;
          overflow: hidden;
        }
        .faq-section::before {
          content: '';
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(0,0,0,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,0,0,0.03) 1px, transparent 1px);
          background-size: 40px 40px;
          mask-image: radial-gradient(ellipse 90% 80% at 50% 50%, black 30%, transparent 100%);
          pointer-events: none;
        }
        .faq-section::after {
          content: '';
          position: absolute;
          width: 600px; height: 600px; border-radius: 50%;
          background: radial-gradient(circle, rgba(232,0,111,0.05) 0%, transparent 70%);
          top: 50%; left: 50%; transform: translate(-50%, -50%);
          pointer-events: none;
        }

        /* ── Heading ── */
        .faq-heading {
          text-align: center;
          margin-bottom: 4rem;
          position: relative; z-index: 1;
          animation: faqFade 0.6s ease forwards;
        }
        .faq-eyebrow {
          display: inline-block;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.72rem; font-weight: 700;
          letter-spacing: 0.12em; text-transform: uppercase;
          color: #E8006F; margin-bottom: 0.85rem;
        }
        .faq-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(2rem, 5vw, 3rem);
          font-weight: 800;
          color: #0D0D0D;
          letter-spacing: -0.03em;
          line-height: 1.15;
          margin-bottom: 0.75rem;
        }
        .faq-sub {
          font-family: 'DM Sans', sans-serif;
          font-size: 1rem;
          color: #999;
          font-weight: 400;
        }

        /* ── List ── */
        .faq-list {
          max-width: 720px;
          margin: 0 auto;
          position: relative; z-index: 1;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        /* ── Item ── */
        .faq-item {
          background: #FFFFFF;
          border: 1.5px solid rgba(0,0,0,0.07);
          border-radius: 14px;
          overflow: hidden;
          transition: border-color 0.25s, box-shadow 0.25s;
          opacity: 0;
        }
        .faq-item.open {
          border-color: rgba(232,0,111,0.2);
          box-shadow: 0 6px 28px rgba(232,0,111,0.07);
        }

        .faq-item:nth-child(1) { animation: faqFade 0.5s ease 0.08s forwards; }
        .faq-item:nth-child(2) { animation: faqFade 0.5s ease 0.16s forwards; }
        .faq-item:nth-child(3) { animation: faqFade 0.5s ease 0.24s forwards; }
        .faq-item:nth-child(4) { animation: faqFade 0.5s ease 0.32s forwards; }
        .faq-item:nth-child(5) { animation: faqFade 0.5s ease 0.40s forwards; }
        .faq-item:nth-child(6) { animation: faqFade 0.5s ease 0.48s forwards; }

        /* ── Question row (button) ── */
        .faq-q {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          padding: 1.25rem 1.5rem;
          background: none;
          border: none;
          cursor: pointer;
          text-align: left;
        }

        .faq-q-text {
          font-family: 'Syne', sans-serif;
          font-size: 0.975rem;
          font-weight: 700;
          color: #0D0D0D;
          letter-spacing: -0.015em;
          line-height: 1.4;
        }
        .faq-item.open .faq-q-text { color: #E8006F; }

        /* Icon circle */
        .faq-icon {
          width: 28px; height: 28px;
          border-radius: 50%;
          border: 1.5px solid rgba(0,0,0,0.1);
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
          transition: background 0.25s, border-color 0.25s, transform 0.3s;
          color: #999;
        }
        .faq-item.open .faq-icon {
          background: #E8006F;
          border-color: #E8006F;
          color: #FFFFFF;
          transform: rotate(45deg);
        }

        /* ── Answer ── */
        .faq-a-wrap {
          display: grid;
          grid-template-rows: 0fr;
          transition: grid-template-rows 0.32s cubic-bezier(.23,1,.32,1);
        }
        .faq-item.open .faq-a-wrap {
          grid-template-rows: 1fr;
        }
        .faq-a-inner {
          overflow: hidden;
        }
        .faq-a {
          padding: 0 1.5rem 1.4rem;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.9rem;
          color: #666;
          line-height: 1.75;
          font-weight: 400;
          border-top: 1px solid rgba(0,0,0,0.05);
          padding-top: 1rem;
          margin: 0 1.5rem;
          margin-bottom: 1.4rem;
        }

        /* ── Bottom nudge ── */
        .faq-bottom {
          text-align: center;
          margin-top: 3rem;
          position: relative; z-index: 1;
          animation: faqFade 0.5s ease 0.55s both;
        }
        .faq-bottom-text {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.9rem;
          color: #999;
          margin-bottom: 1rem;
        }
        .faq-bottom-text strong { color: #0D0D0D; font-weight: 600; }
        .faq-contact-btn {
          display: inline-flex; align-items: center; gap: 0.45rem;
          padding: 0.65rem 1.4rem;
          background: transparent;
          color: #E8006F;
          border: 1.5px solid rgba(232,0,111,0.3);
          border-radius: 10px;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.875rem; font-weight: 600;
          cursor: pointer;
          transition: background 0.2s, border-color 0.2s, transform 0.15s;
        }
        .faq-contact-btn:hover {
          background: rgba(232,0,111,0.06);
          border-color: #E8006F;
          transform: translateY(-1px);
        }

        @keyframes faqFade {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <section className="faq-section">

        {/* Heading */}
        <div className="faq-heading">
          <span className="faq-eyebrow">Got questions?</span>
          <h2 className="faq-title">Frequently Asked Questions</h2>
          <p className="faq-sub">Everything you need to know before applying.</p>
        </div>

        {/* Accordion */}
        <div className="faq-list">
          {faqs.map((faq, i) => (
            <div key={i} className={`faq-item${open === i ? " open" : ""}`}>

              <button className="faq-q" onClick={() => toggle(i)}>
                <span className="faq-q-text">{faq.q}</span>
                <span className="faq-icon">
                  {/* Plus icon — rotates to × when open */}
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M6 1V11M1 6H11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                  </svg>
                </span>
              </button>

              <div className="faq-a-wrap">
                <div className="faq-a-inner">
                  <p className="faq-a">{faq.a}</p>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Bottom nudge */}
        <div className="faq-bottom">
          <p className="faq-bottom-text">
            Still have questions? <strong>We're happy to help.</strong>
          </p>
          <button className="faq-contact-btn">
            Contact Us
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2.5 7H11.5M8.5 4L11.5 7L8.5 10" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

      </section>
    </>
  );
}