import heroDesktop from '../assets/hero-desktop.jpg';
import heroMobile from '../assets/hero-mobile.jpg';
import CountUpStat from './CountUpStat';
import ConfettiButton from './ConfettiButton';

export default function Hero() {
  return (
    <section
      className="hero"
      style={{
        '--hero-bg-desktop': `url(${heroDesktop})`,
        '--hero-bg-mobile': `url(${heroMobile})`,
      }}
    >
      <svg className="float-shape cloud" style={{ top: '14%', left: '4%', width: 120, opacity: 0.8 }} viewBox="0 0 100 60">
        <ellipse cx="30" cy="40" rx="28" ry="18" fill="#EAF6FF" />
        <ellipse cx="55" cy="30" rx="24" ry="20" fill="#EAF6FF" />
        <ellipse cx="75" cy="42" rx="20" ry="14" fill="#EAF6FF" />
      </svg>
      <svg className="float-shape cloud" style={{ top: '8%', right: '8%', width: 150, opacity: 0.7, animationDelay: '2s' }} viewBox="0 0 100 60">
        <ellipse cx="30" cy="40" rx="28" ry="18" fill="#FFF6E0" />
        <ellipse cx="55" cy="30" rx="24" ry="20" fill="#FFF6E0" />
        <ellipse cx="75" cy="42" rx="20" ry="14" fill="#FFF6E0" />
      </svg>
      <div className="float-shape star" style={{ top: '22%', left: '44%', fontSize: 22, color: 'var(--sun)', animationDelay: '.4s' }}>✦</div>
      <div className="float-shape star" style={{ top: '12%', left: '60%', fontSize: 14, color: 'var(--coral)', animationDelay: '1.4s' }}>✦</div>
      <div className="float-shape star" style={{ bottom: '30%', left: '2%', fontSize: 16, color: 'var(--lavender)', animationDelay: '2.2s' }}>✦</div>
      <div className="float-shape bubble" style={{ bottom: '10%', left: '20%', width: 16, height: 16, borderRadius: '50%', background: 'rgba(116,199,236,.35)', animationDelay: '.6s' }} />
      <div className="float-shape bubble" style={{ bottom: '20%', left: '34%', width: 10, height: 10, borderRadius: '50%', background: 'rgba(255,216,77,.4)', animationDelay: '1.8s' }} />
      <div className="float-shape bubble" style={{ bottom: '6%', left: '48%', width: 22, height: 22, borderRadius: '50%', background: 'rgba(127,231,196,.3)', animationDelay: '1.1s' }} />
      <div className="float-shape blob-bg" style={{ width: 340, height: 340, top: -60, right: -80, background: 'rgba(183,156,237,.14)', zIndex: 0 }} />

      <div className="wrap">
        <div className="hero-inner">
          <div className="hero-copy reveal in">
            <span className="eyebrow"><span className="dot"></span>Loved by 500,000+ families</span>
            <h1 style={{ marginTop: 16 }}>
              Toys built for<br /><span className="accent">tiny hands</span> &amp;<br />big imaginations.
            </h1>
            <p>
              Cloudberry designs premium, safety-first toys that turn ordinary afternoons into whole other
              worlds — for kids who dream big and parents who deserve a little peace of mind.
            </p>
            <div className="hero-actions">
              <ConfettiButton href="#shop" className="btn btn-primary" id="explore-btn">Explore Collection ✨</ConfettiButton>
              <a href="#" className="btn btn-secondary">Download Catalogue</a>
            </div>
            <div className="hero-trust">
              <CountUpStat target={500} suffix="K+" label="Happy families" />
              <CountUpStat target={99} suffix="%" label="Safety certified" />
              <CountUpStat target={48} suffix="" label="Countries shipped" />
              <CountUpStat target={4.9} suffix="★" decimals={1} label="Parent rating" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
