import useReveal from '../hooks/useReveal';

const testimonials = [
  {
    quote: "The build quality is unlike anything else we've bought — and my daughter hasn't put the rocket set down in three weeks.",
    avatarBg: 'var(--coral)',
    initial: 'A',
    name: 'Amara O.',
    role: 'Parent of one, Lagos',
  },
  {
    quote: "Finally a toy brand that thinks about the parent's experience too — the packaging alone made it feel like a gift.",
    avatarBg: 'var(--sky)',
    initial: 'R',
    name: 'Ravi K.',
    role: 'Parent of two, Dubai',
  },
  {
    quote: "We've replaced almost every plastic toy in the house with Cloudberry pieces. They just get played with more.",
    avatarBg: 'var(--mint)',
    initial: 'S',
    name: 'Sofia M.',
    role: 'Parent of one, Milan',
  },
];

export default function Testimonials() {
  const headRef = useReveal();
  const gridRef = useReveal();

  return (
    <section className="section-pad">
      <div className="wrap">
        <div className="section-head reveal" ref={headRef}>
          <span className="eyebrow"><span className="dot"></span>What parents say</span>
          <h2>Notes from the nursery.</h2>
        </div>
        <div className="testi-grid reveal" ref={gridRef}>
          {testimonials.map((t) => (
            <div className="testi-card" key={t.name}>
              <div className="stars">★★★★★</div>
              <p>"{t.quote}"</p>
              <div className="testi-who">
                <div className="testi-avatar" style={{ background: t.avatarBg }}>{t.initial}</div>
                <div>
                  <div className="testi-name">{t.name}</div>
                  <div className="testi-role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
