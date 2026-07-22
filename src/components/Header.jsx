import ConfettiButton from './ConfettiButton';

export default function Header({ scrolled }) {
  return (
    <header id="site-header" className={scrolled ? 'scrolled' : ''}>
      <div className="wrap">
        <nav>
          <a href="#" className="logo">
            <span className="logo-mark">☁️</span>Cloudberry
          </a>
          <ul className="nav-links">
            <li><a href="#new">New Arrivals</a></li>
            <li><a href="#shop">Shop by Age</a></li>
            <li><a href="#categories">Collections</a></li>
            <li><a href="#about">About</a></li>
          </ul>
          <div className="nav-cta">
            <a href="#" className="icon-btn" aria-label="Search">🔍</a>
            <ConfettiButton href="#shop" className="btn btn-primary" style={{ padding: '12px 24px', fontSize: '14px' }}>
              View Collection
            </ConfettiButton>
          </div>
          <button className="menu-toggle" aria-label="Menu">☰</button>
        </nav>
      </div>
    </header>
  );
}
