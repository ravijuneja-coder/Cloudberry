import useReveal from '../hooks/useReveal';
import scooterAuroraGlow from '../assets/scooter-aurora-glow.jpg';
import scooterStardustExplorer from '../assets/scooter-stardust-explorer.jpg';
import scooterCometRider from '../assets/scooter-comet-rider.jpg';
import rideonMeadowCruiser from '../assets/rideon-meadow-cruiser.jpg';
import rideonCloverBunny from '../assets/rideon-clover-bunny.jpg';
import rideonWhisperElephant from '../assets/rideon-whisper-elephant.jpg';
import trikeMeadow from '../assets/trike-meadow.jpg';
import trikeSunbeam from '../assets/trike-sunbeam.jpg';
import trikeBlossom from '../assets/trike-blossom.jpg';

const products = [
  {
    img: scooterAuroraGlow,
    alt: 'Pink three-wheel LED scooter',
    mediaCls: 'p1',
    badge: { type: 'new', label: 'New' },
    age: '3–6y',
    cat: 'Scooters',
    name: 'Aurora Glow Scooter',
    colors: ['#FF8B8B', '#FFD84D'],
  },
  {
    img: scooterStardustExplorer,
    alt: 'Lilac scooter with astronaut figure and unicorn print',
    mediaCls: 'p2',
    badge: { type: 'feat', label: 'Featured' },
    age: '3–6y',
    cat: 'Scooters',
    name: 'Stardust Explorer Scooter',
    colors: ['#B79CED', '#FFCBA4'],
  },
  {
    img: scooterCometRider,
    alt: 'Mint and purple scooter with astronaut figure',
    mediaCls: 'p3',
    age: '2–5y',
    cat: 'Scooters',
    name: 'Comet Rider Scooter',
    colors: ['#7FE7C4', '#B79CED'],
  },
  {
    img: rideonMeadowCruiser,
    alt: 'Green ride-on car with astronaut window and yellow wheel',
    mediaCls: 'p4',
    badge: { type: 'new', label: 'New' },
    age: '1–3y',
    cat: 'Ride-On Cars',
    name: 'Meadow Cruiser Ride-On',
    colors: ['#7FE7C4', '#FFD84D'],
  },
  {
    img: rideonCloverBunny,
    alt: 'Green and white bunny-face ride-on car',
    mediaCls: 'p5',
    age: '1–3y',
    cat: 'Ride-On Cars',
    name: 'Clover Bunny Ride-On',
    colors: ['#7FE7C4', '#FFFFFF'],
  },
  {
    img: rideonWhisperElephant,
    alt: 'White and pink elephant ride-on with light-up horn',
    mediaCls: 'p6',
    badge: { type: 'feat', label: 'Featured' },
    age: '1–3y',
    cat: 'Ride-On Cars',
    name: 'Whisper Elephant Ride-On',
    colors: ['#FFCBA4', '#B79CED'],
  },
  {
    img: trikeMeadow,
    alt: 'Mint green tricycle with storage baskets',
    mediaCls: 'p7',
    age: '2–5y',
    cat: 'Tricycles',
    name: 'Meadow Trike',
    colors: ['#7FE7C4', '#FFCBA4'],
  },
  {
    img: trikeSunbeam,
    alt: 'Yellow tricycle with storage baskets',
    mediaCls: 'p8',
    badge: { type: 'new', label: 'New' },
    age: '2–5y',
    cat: 'Tricycles',
    name: 'Sunbeam Trike',
    colors: ['#FFD84D', '#FFB866'],
  },
  {
    img: trikeBlossom,
    alt: 'Mint and peach tricycle styled shot',
    mediaCls: 'p1',
    badge: { type: 'feat', label: 'Featured' },
    age: '2–5y',
    cat: 'Tricycles',
    name: 'Blossom Trike',
    colors: ['#7FE7C4', '#FFCBA4'],
  },
];

function ProductCard({ product }) {
  return (
    <div className="pcard">
      <div className={`pcard-media ${product.mediaCls}`}>
        {product.badge && (
          <span className={`badge badge-${product.badge.type}`}>{product.badge.label}</span>
        )}
        <span className="badge badge-age">{product.age}</span>
        <img src={product.img} alt={product.alt} loading="lazy" />
        <span className="quickview">View Details</span>
      </div>
      <div className="pcard-body">
        <span className="pcard-cat">{product.cat}</span>
        <span className="pcard-name">{product.name}</span>
        <div className="pcard-foot" style={{ justifyContent: 'flex-end' }}>
          <span className="colors">
            {product.colors.map((c, i) => (
              <i key={i} style={{ background: c }} />
            ))}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function Products() {
  const headRef = useReveal();
  const gridRef = useReveal();
  const ctaRef = useReveal();

  return (
    <section className="section-pad" id="shop">
      <div className="wrap">
        <div className="section-head reveal" ref={headRef}>
          <span className="eyebrow"><span className="dot"></span>Featured picks</span>
          <h2>New in the showroom.</h2>
          <p>A rotating edit of what's making kids (and the design team) the most excited this month.</p>
        </div>

        <div className="product-grid reveal" ref={gridRef}>
          {products.map((p) => (
            <ProductCard product={p} key={p.name} />
          ))}
        </div>

        <div className="products-cta reveal" ref={ctaRef}>
          <a href="#" className="btn btn-secondary">View Full Catalogue →</a>
        </div>
      </div>
    </section>
  );
}
