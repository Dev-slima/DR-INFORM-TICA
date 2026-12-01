import { useEffect, useRef } from 'react';

interface AINeuralBackgroundProps {
  paused: boolean;
}

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseAlpha: number;
  hue: 'cyan' | 'green' | 'blue';
  phase: number;
}

interface Pulse {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

interface Signal {
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  progress: number;
  speed: number;
}

const COLOR_MAP = {
  cyan: '34, 227, 212',
  green: '61, 245, 138',
  blue: '89, 139, 255',
} as const;

export default function AINeuralBackground({ paused }: AINeuralBackgroundProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const auraRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    const aura = auraRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarsePointer = window.matchMedia('(pointer: coarse)').matches;

    let reducedMotion = motionQuery.matches;
    let isSkipped = false;
    let isTabHidden = document.hidden;
    let rafId: number | null = null;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const pointer = {
      x: width * 0.5,
      y: height * 0.35,
      smoothX: width * 0.5,
      smoothY: height * 0.35,
      active: false,
      lastPulseTime: 0,
    };

    const nodes: Node[] = [];
    const pulses: Pulse[] = [];
    const signals: Signal[] = [];

    const createNodes = () => {
      nodes.length = 0;
      const area = width * height;
      const targetCount = Math.min(72, Math.max(28, Math.floor(area / 22000)));
      const hues: Array<Node['hue']> = ['cyan', 'cyan', 'blue', 'green'];

      for (let i = 0; i < targetCount; i++) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.42,
          vy: (Math.random() - 0.5) * 0.42,
          radius: 1.4 + Math.random() * 1.8,
          baseAlpha: 0.3 + Math.random() * 0.4,
          hue: hues[i % hues.length],
          phase: Math.random() * Math.PI * 2,
        });
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createNodes();
    };

    const drawStaticFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const maxDist = 140;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < maxDist * maxDist) {
            const alpha = (1 - Math.sqrt(distSq) / maxDist) * 0.14;
            ctx.strokeStyle = `rgba(34, 227, 212, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        ctx.fillStyle = `rgba(${COLOR_MAP[a.hue]}, ${a.baseAlpha * 0.7})`;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const shouldRun = () => !paused && !reducedMotion && !isSkipped && !isTabHidden;

    const stopLoop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const tick = (time: number) => {
      if (!shouldRun()) {
        rafId = null;
        return;
      }

      ctx.clearRect(0, 0, width, height);

      // Smooth pointer interpolation
      pointer.smoothX += (pointer.x - pointer.smoothX) * 0.14;
      pointer.smoothY += (pointer.y - pointer.smoothY) * 0.14;

      if (aura && !coarsePointer) {
        aura.style.transform = `translate3d(${pointer.smoothX - 240}px, ${pointer.smoothY - 240}px, 0)`;
        aura.style.opacity = pointer.active ? '1' : '0.35';
      }

      const connectionRadius = 148;
      const mouseRadius = 230;

      // Update nodes & draw cursor synaptic links
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;

        // Soft boundary bounce
        if (n.x < -20) n.x = width + 20;
        if (n.x > width + 20) n.x = -20;
        if (n.y < -20) n.y = height + 20;
        if (n.y > height + 20) n.y = -20;

        let boost = 0;
        if (pointer.active && !coarsePointer) {
          const dx = pointer.smoothX - n.x;
          const dy = pointer.smoothY - n.y;
          const dist = Math.hypot(dx, dy);

          if (dist < mouseRadius && dist > 1) {
            const factor = 1 - dist / mouseRadius;
            boost = factor;
            // Gentle neural orbit / magnetic pull toward cursor halo (keeps center readable)
            const pull = dist > 70 ? 0.018 * factor : -0.025 * factor;
            n.x += (dx / dist) * pull * 18;
            n.y += (dy / dist) * pull * 18;

            // Synaptic link to cursor
            ctx.strokeStyle = `rgba(34, 227, 212, ${factor * 0.42})`;
            ctx.lineWidth = 0.7 + factor * 0.9;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(pointer.smoothX, pointer.smoothY);
            ctx.stroke();

            // Occasionally fire an AI data signal along the synapse
            if (signals.length < 18 && factor > 0.45 && Math.random() < 0.015) {
              signals.push({
                fromX: n.x,
                fromY: n.y,
                toX: pointer.smoothX,
                toY: pointer.smoothY,
                progress: 0,
                speed: 0.035 + Math.random() * 0.03,
              });
            }
          }
        }

        // Node-to-node neural mesh
        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < connectionRadius * connectionRadius) {
            const dist = Math.sqrt(distSq);
            const alpha = (1 - dist / connectionRadius) * (0.14 + boost * 0.22);
            ctx.strokeStyle = `rgba(${boost > 0.25 ? '61, 245, 138' : '34, 227, 212'}, ${alpha})`;
            ctx.lineWidth = 0.75 + boost * 0.4;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.stroke();
          }
        }

        // Draw neural node
        const pulseGlow = 0.75 + 0.25 * Math.sin(time * 0.002 + n.phase);
        const finalAlpha = Math.min(1, n.baseAlpha * pulseGlow + boost * 0.55);
        const finalRadius = n.radius + boost * 1.9;

        if (boost > 0.2) {
          ctx.fillStyle = `rgba(${COLOR_MAP[n.hue]}, ${boost * 0.22})`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, finalRadius * 3.1, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = `rgba(${COLOR_MAP[n.hue]}, ${finalAlpha})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, finalRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw traveling AI data signals
      for (let i = signals.length - 1; i >= 0; i--) {
        const s = signals[i];
        s.progress += s.speed;
        if (s.progress >= 1) {
          signals.splice(i, 1);
          continue;
        }
        const sx = s.fromX + (s.toX - s.fromX) * s.progress;
        const sy = s.fromY + (s.toY - s.fromY) * s.progress;
        ctx.fillStyle = `rgba(61, 245, 138, ${Math.sin(s.progress * Math.PI) * 0.9})`;
        ctx.beginPath();
        ctx.arc(sx, sy, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw subtle expanding AI radar ripples on click / swift movement
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        p.radius += 2.6;
        p.alpha *= 0.94;
        if (p.radius >= p.maxRadius || p.alpha < 0.02) {
          pulses.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = `rgba(34, 227, 212, ${p.alpha})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Draw crisp neural cursor reticle core
      if (pointer.active && !coarsePointer) {
        ctx.strokeStyle = 'rgba(34, 227, 212, 0.32)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(pointer.smoothX, pointer.smoothY, 14, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = 'rgba(61, 245, 138, 0.65)';
        ctx.beginPath();
        ctx.arc(pointer.smoothX, pointer.smoothY, 2.3, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!shouldRun()) {
        stopLoop();
        drawStaticFrame();
        return;
      }
      if (rafId === null) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const dx = e.clientX - pointer.x;
      const dy = e.clientY - pointer.y;
      const speed = Math.hypot(dx, dy);
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;

      const now = performance.now();
      if (speed > 42 && now - pointer.lastPulseTime > 260 && pulses.length < 4 && shouldRun()) {
        pointer.lastPulseTime = now;
        pulses.push({
          x: e.clientX,
          y: e.clientY,
          radius: 8,
          maxRadius: 72,
          alpha: 0.28,
        });
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch' || !shouldRun()) return;
      if (pulses.length < 6) {
        pulses.push({
          x: e.clientX,
          y: e.clientY,
          radius: 6,
          maxRadius: 115,
          alpha: 0.42,
        });
      }
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onVisibilityChange = () => {
      isTabHidden = document.hidden;
      if (isTabHidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    const onContentVisibilityChange = (event: Event) => {
      const cvEvent = event as Event & { skipped?: boolean };
      isSkipped = Boolean(cvEvent.skipped);
      if (isSkipped) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    const onMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
      if (reducedMotion) {
        stopLoop();
        drawStaticFrame();
      } else {
        startLoop();
      }
    };

    resize();
    startLoop();

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);
    container.addEventListener('contentvisibilityautostatechange', onContentVisibilityChange);
    motionQuery.addEventListener('change', onMotionChange);

    // Fallback when content-visibility is not supported
    let io: IntersectionObserver | null = null;
    const hasContentVisibility = 'contentVisibility' in document.documentElement.style;
    if (!hasContentVisibility) {
      io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          isSkipped = !entry.isIntersecting;
          if (isSkipped) {
            stopLoop();
          } else {
            startLoop();
          }
        });
      });
      io.observe(container);
    }

    return () => {
      stopLoop();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('mouseleave', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      container.removeEventListener('contentvisibilityautostatechange', onContentVisibilityChange);
      motionQuery.removeEventListener('change', onMotionChange);
      io?.disconnect();
    };
  }, [paused]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="ai-canvas-layer pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Dynamic AI cursor spotlight aura */}
      <div
        ref={auraRef}
        className="ai-cursor-aura pointer-events-none fixed top-0 left-0 h-[480px] w-[480px] rounded-full opacity-0 transition-opacity duration-500 will-change-transform"
      />
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
