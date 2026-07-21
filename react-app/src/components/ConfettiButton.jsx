import { useRef } from 'react';
import { burstConfetti } from '../utils/confetti';

export default function ConfettiButton({ as: Tag = 'a', className, style, children, ...props }) {
  const ref = useRef(null);
  return (
    <Tag
      ref={ref}
      className={className}
      style={{ position: 'relative', ...style }}
      onMouseEnter={() => burstConfetti(ref.current)}
      {...props}
    >
      {children}
    </Tag>
  );
}
