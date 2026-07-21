import useReveal from '../hooks/useReveal';

export default function Stats() {
  const ref = useReveal();
  return (
    <section className="section-pad" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="stats-bar reveal" ref={ref}>
          <div className="stat"><strong>10+</strong><span>Years designing joy</span></div>
          <div className="stat"><strong>1,200+</strong><span>Toys in the collection</span></div>
          <div className="stat"><strong>4.9/5</strong><span>Average parent rating</span></div>
          <div className="stat"><strong>100%</strong><span>Non-toxic materials</span></div>
        </div>
      </div>
    </section>
  );
}
