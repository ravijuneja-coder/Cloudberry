import useReveal from '../hooks/useReveal';

const categories = [
  { icon: '🛴', name: 'Scooters', meta: '3 designs', cls: 'cat1' },
  { icon: '🚙', name: 'Ride-On Cars', meta: '3 designs', cls: 'cat2' },
  { icon: '🚲', name: 'Tricycles', meta: '2 designs', cls: 'cat3' },
  { icon: '✨', name: 'New Arrivals', meta: 'Fresh this month', cls: 'cat4' },
];

export default function Categories() {
  const headRef = useReveal();
  const gridRef = useReveal();

  return (
    <section className="section-pad" id="categories">
      <div className="wrap">
        <div className="section-head reveal" ref={headRef}>
          <span className="eyebrow"><span className="dot"></span>Shop by world</span>
          <h2>Every child finds<br />their favorite corner.</h2>
          <p>Four collections, each built around a different kind of play — pick the one that matches today's mood.</p>
        </div>
        <div className="cat-grid reveal" ref={gridRef}>
          {categories.map((c) => (
            <a href="#" className={`cat-card ${c.cls}`} key={c.name}>
              <span className="icon">{c.icon}</span>
              <h3>{c.name}</h3>
              <span>{c.meta}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
