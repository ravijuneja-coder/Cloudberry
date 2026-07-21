import { useRef, useState } from 'react';
import useReveal from '../hooks/useReveal';
import { burstConfetti } from '../utils/confetti';

export default function Newsletter() {
  const ref = useReveal();
  const bandRef = useRef(null);
  const [joined, setJoined] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setJoined(true);
    burstConfetti(bandRef.current);
  }

  return (
    <section className="section-pad">
      <div className="wrap">
        <div
          className="cta-band reveal"
          id="cta-band"
          ref={(el) => {
            ref.current = el;
            bandRef.current = el;
          }}
        >
          <div className="float-shape star" style={{ top: '14%', left: '10%', fontSize: 20, color: 'var(--sun)' }}>✦</div>
          <div className="float-shape star" style={{ bottom: '16%', right: '14%', fontSize: 16, color: 'var(--coral)', animationDelay: '1s' }}>✦</div>
          <span className="eyebrow"><span className="dot"></span>Stay in the loop</span>
          <h2 style={{ marginTop: 12 }}>Get first look at new designs.</h2>
          <p>One friendly email a month — new toy designs, behind-the-scenes looks, and playtime ideas. No spam, ever.</p>
          <form className="cta-form" id="newsletter-form" onSubmit={handleSubmit}>
            <label htmlFor="email" style={{ position: 'absolute', left: -9999 }}>Email address</label>
            <input className="cta-input" id="email" type="email" placeholder="you@email.com" required />
            <button type="submit" className="btn btn-primary" id="join-btn" style={{ position: 'relative' }}>
              {joined ? "You're in! 🎉" : 'Stay Updated ✨'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
