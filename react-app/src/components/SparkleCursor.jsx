import { useEffect, useRef } from 'react';

const SPARKLE_COLORS = ['#FFD84D', '#FF8B8B', '#74C7EC', '#7FE7C4', '#B79CED'];

export default function SparkleCursor() {
  const cursorRef = useRef(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(hover: none)').matches;
    if (reduceMotion || isTouch) return;

    const cursor = cursorRef.current;
    let lastSpark = 0;

    function handleMouseMove(e) {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
      const now = performance.now();
      if (now - lastSpark > 60) {
        lastSpark = now;
        const p = document.createElement('div');
        p.className = 'sparkle-particle';
        p.style.left = e.clientX + (Math.random() * 16 - 8) + 'px';
        p.style.top = e.clientY + (Math.random() * 16 - 8) + 'px';
        p.style.background = SPARKLE_COLORS[Math.floor(Math.random() * SPARKLE_COLORS.length)];
        p.style.opacity = '0.9';
        document.body.appendChild(p);
        p.animate(
          [
            { transform: 'translateY(0) scale(1)', opacity: 0.9 },
            { transform: 'translateY(-24px) scale(.3)', opacity: 0 },
          ],
          { duration: 700, easing: 'ease-out' }
        ).onfinish = () => p.remove();
      }
    }

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return <div id="sparkle-cursor" ref={cursorRef}></div>;
}
