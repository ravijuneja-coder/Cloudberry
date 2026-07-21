import useReveal from '../hooks/useReveal';

const reasons = [
  {
    bg: '#FFF3D6',
    icon: '🛡️',
    title: 'Safety-tested, always',
    body: "Every product is independently lab-tested for materials, edges, and small parts — certified for the age it's made for.",
  },
  {
    bg: '#E4F8FF',
    icon: '🌿',
    title: 'Kind to little hands & the planet',
    body: "Non-toxic finishes, responsibly sourced wood and fabric, and packaging that's fully recyclable.",
  },
  {
    bg: '#F1E7FF',
    icon: '🎓',
    title: 'Designed with child experts',
    body: 'Every collection is developed alongside early-childhood educators to support real developmental milestones.',
  },
];

export default function WhyUs() {
  const headRef = useReveal();
  const gridRef = useReveal();

  return (
    <section className="section-pad why-section" id="about">
      <div className="wrap">
        <div className="section-head reveal" ref={headRef}>
          <span className="eyebrow"><span className="dot"></span>The Cloudberry promise</span>
          <h2>Premium, on purpose.</h2>
          <p>Every toy passes through the same three checkpoints before it ever reaches a nursery shelf.</p>
        </div>
        <div className="why-grid reveal" ref={gridRef}>
          {reasons.map((r) => (
            <div className="why-card" key={r.title}>
              <div className="why-icon" style={{ background: r.bg }}>{r.icon}</div>
              <h3>{r.title}</h3>
              <p>{r.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
