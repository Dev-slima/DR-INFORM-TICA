import { useRef } from 'react';
import type { ReactNode, PointerEvent as ReactPointerEvent } from 'react';

interface AICardProps {
  children: ReactNode;
  className?: string;
  tilt?: boolean;
}

export default function AICard({ children, className = '', tilt = true }: AICardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    el.style.setProperty('--mx', `${x}px`);
    el.style.setProperty('--my', `${y}px`);
    el.style.setProperty('--ai-active', '1');

    if (tilt && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const rx = ((y / rect.height) - 0.5) * -6;
      const ry = ((x / rect.width) - 0.5) * 6;
      el.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
      el.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
    }
  };

  const handlePointerLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--ai-active', '0');
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`ai-interactive-card relative ${className}`}
    >
      {/* Pointer-following AI radial spotlight & border highlight */}
      <div className="ai-card-spotlight pointer-events-none absolute inset-0 rounded-[inherit]" aria-hidden="true" />
      <div className="ai-card-border pointer-events-none absolute inset-0 rounded-[inherit]" aria-hidden="true" />
      {children}
    </div>
  );
}
