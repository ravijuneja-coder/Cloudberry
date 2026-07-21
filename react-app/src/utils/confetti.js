const COLORS = ['#FFD84D', '#FF8B8B', '#74C7EC', '#7FE7C4', '#B79CED', '#FFB866'];

export function burstConfetti(container) {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !container) return;

  for (let i = 0; i < 16; i++) {
    const c = document.createElement('span');
    c.className = 'confetti-piece';
    c.style.background = COLORS[Math.floor(Math.random() * COLORS.length)];
    c.style.left = '50%';
    c.style.top = '50%';
    c.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    container.appendChild(c);

    const angle = Math.random() * Math.PI * 2;
    const dist = 40 + Math.random() * 50;
    c.animate(
      [
        { transform: 'translate(-50%,-50%) rotate(0deg)', opacity: 1 },
        {
          transform: `translate(${Math.cos(angle) * dist - 3}px, ${Math.sin(angle) * dist - 5}px) rotate(${Math.random() * 360}deg)`,
          opacity: 0,
        },
      ],
      { duration: 700 + Math.random() * 300, easing: 'cubic-bezier(.2,.8,.3,1)' }
    ).onfinish = () => c.remove();
  }
}
