import { useEffect, useRef } from 'react';

const VARIANTS = {
  hero: {
    node: '#4A9EAA',
    line: '#5BAFBC',
    accent: '#C59B22',
    secondary: '#67BFA3',
  },
  chaos: {
    node: '#557086',
    line: '#C75C75',
    accent: '#C59B22',
    secondary: '#4A9EAA',
  },
  final: {
    node: '#2B506D',
    line: '#5BAFBC',
    accent: '#C59B22',
    secondary: '#67BFA3',
  },
};

function hexToRgb(hex) {
  const value = hex.replace('#', '');
  const bigint = parseInt(value, 16);
  return {
    r: (bigint >> 16) & 255,
    g: (bigint >> 8) & 255,
    b: bigint & 255,
  };
}

function rgba(hex, alpha) {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function getFormationPoint(index, count, width, height) {
  const cx = width * 0.5;
  const top = height * 0.2;
  const bottom = height * 0.78;
  const left = width * 0.23;
  const right = width * 0.77;
  const crossY = height * 0.54;
  const crossLeft = width * 0.38;
  const crossRight = width * 0.62;

  const segment = index % 4;
  const t = ((index * 0.61803398875) % 1 + Math.floor(index / 4) / Math.max(1, count / 4)) % 1;

  if (segment === 0) {
    return { x: left + (cx - left) * t, y: bottom + (top - bottom) * t };
  }
  if (segment === 1) {
    return { x: cx + (right - cx) * t, y: top + (bottom - top) * t };
  }
  if (segment === 2) {
    return { x: crossLeft + (crossRight - crossLeft) * t, y: crossY + Math.sin(t * Math.PI) * -18 };
  }
  return {
    x: cx + Math.cos(t * Math.PI * 2) * width * 0.07,
    y: height * 0.36 + Math.sin(t * Math.PI * 2) * height * 0.07,
  };
}

function createNodes(width, height, count, formation) {
  return Array.from({ length: count }, (_, index) => {
    const target = formation ? getFormationPoint(index, count, width, height) : null;
    return {
      x: target ? target.x + (Math.random() - 0.5) * width * 0.75 : Math.random() * width,
      y: target ? target.y + (Math.random() - 0.5) * height * 0.65 : Math.random() * height,
      vx: (Math.random() - 0.5) * 0.42,
      vy: (Math.random() - 0.5) * 0.42,
      r: Math.random() * 1.9 + 1.05,
      seed: Math.random() * 1000,
      target,
      warm: Math.random() > 0.82,
    };
  });
}

export default function ConstellationCanvas({
  className = '',
  density = 1,
  maxNodes = 118,
  connectDistance = 138,
  variant = 'hero',
  interactive = true,
  formation = false,
  showArgoMark = false,
  opacity = 1,
}) {
  const canvasRef = useRef(null);
  const nodesRef = useRef([]);
  const mouseRef = useRef({ x: -9999, y: -9999, active: false });
  const visibleRef = useRef(true);
  const frameRef = useRef();

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d', { alpha: true });
    const colors = VARIANTS[variant] || VARIANTS.hero;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let lastFrame = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(320, rect.width);
      height = Math.max(260, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 1.6);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      const mobile = width < 680;
      const base = width * height / (mobile ? 16500 : 13800);
      const count = Math.max(28, Math.min(maxNodes, Math.floor(base * density)));
      nodesRef.current = createNodes(width, height, count, formation);
    };

    const moveMouse = (event) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
        active: true,
      };
    };

    const leaveMouse = () => {
      mouseRef.current.active = false;
    };

    const drawArgoMark = () => {
      const cx = width * 0.5;
      const top = height * 0.18;
      const bottom = height * 0.82;
      context.save();
      context.lineWidth = Math.max(1, width * 0.006);
      context.lineCap = 'round';
      context.lineJoin = 'round';
      context.shadowBlur = 34;
      context.shadowColor = rgba(colors.accent, 0.34);
      context.strokeStyle = rgba(colors.accent, 0.11);
      context.beginPath();
      context.moveTo(width * 0.23, bottom);
      context.lineTo(cx, top);
      context.lineTo(width * 0.77, bottom);
      context.moveTo(width * 0.38, height * 0.55);
      context.lineTo(width * 0.62, height * 0.55);
      context.stroke();
      context.restore();
    };

    const render = (time = 0) => {
      if (frameRef.current) {
        window.cancelAnimationFrame(frameRef.current);
      }
      frameRef.current = window.requestAnimationFrame(render);
      if (!visibleRef.current) return;
      if (!reduceMotion && time - lastFrame < 32) return;
      lastFrame = time;

      context.clearRect(0, 0, width, height);
      if (showArgoMark) drawArgoMark();

      const nodes = nodesRef.current;
      const mouse = mouseRef.current;
      const lineColor = colors.line;
      const nodeColor = colors.node;
      const distanceLimit = connectDistance * (width < 680 ? 0.74 : 1);

      for (let i = 0; i < nodes.length; i += 1) {
        const node = nodes[i];
        if (!reduceMotion) {
          if (node.target) {
            node.vx += (node.target.x - node.x) * 0.0018;
            node.vy += (node.target.y - node.y) * 0.0018;
          } else {
            node.vx += Math.sin(time * 0.00023 + node.seed) * 0.003;
            node.vy += Math.cos(time * 0.00019 + node.seed) * 0.003;
          }

          if (interactive && mouse.active) {
            const dx = node.x - mouse.x;
            const dy = node.y - mouse.y;
            const distance = Math.hypot(dx, dy);
            if (distance < 150 && distance > 0.1) {
              const force = (1 - distance / 150) * (formation ? 0.016 : 0.032);
              node.vx += (dx / distance) * force;
              node.vy += (dy / distance) * force;
            }
          }

          node.x += node.vx;
          node.y += node.vy;
          node.vx *= node.target ? 0.955 : 0.982;
          node.vy *= node.target ? 0.955 : 0.982;

          if (node.x < -20 || node.x > width + 20) node.vx *= -1;
          if (node.y < -20 || node.y > height + 20) node.vy *= -1;
          node.x = Math.max(-24, Math.min(width + 24, node.x));
          node.y = Math.max(-24, Math.min(height + 24, node.y));
        }
      }

      context.save();
      context.lineWidth = 1;
      for (let i = 0; i < nodes.length; i += 1) {
        for (let j = i + 1; j < nodes.length; j += 1) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distance = Math.hypot(dx, dy);
          if (distance < distanceLimit) {
            const alpha = Math.pow(1 - distance / distanceLimit, 1.65) * (variant === 'chaos' ? 0.56 : 0.7);
            const flicker = variant === 'chaos' ? 0.58 + Math.sin(time * 0.006 + a.seed + b.seed) * 0.22 : 1;
            context.strokeStyle = rgba(lineColor, alpha * flicker);
            context.beginPath();
            context.moveTo(a.x, a.y);
            context.lineTo(b.x, b.y);
            context.stroke();

            if ((i + j) % 13 === 0 && !reduceMotion) {
              const t = (time * 0.00018 + (a.seed % 1)) % 1;
              const px = a.x + (b.x - a.x) * t;
              const py = a.y + (b.y - a.y) * t;
              context.fillStyle = rgba(colors.accent, alpha + 0.18);
              context.shadowBlur = 14;
              context.shadowColor = rgba(colors.accent, 0.72);
              context.beginPath();
              context.arc(px, py, 2.15, 0, Math.PI * 2);
              context.fill();
              context.shadowBlur = 0;
            }
          }
        }
      }
      context.restore();

      for (const node of nodes) {
        const pulse = reduceMotion ? 1 : 0.68 + Math.sin(time * 0.002 + node.seed) * 0.32;
        context.save();
        context.shadowBlur = node.warm ? 20 : 14;
        context.shadowColor = rgba(node.warm ? colors.accent : colors.secondary, 0.62);
        context.fillStyle = rgba(node.warm ? colors.accent : nodeColor, node.warm ? 0.96 : 0.78);
        context.beginPath();
        context.arc(node.x, node.y, node.r * pulse, 0, Math.PI * 2);
        context.fill();
        context.restore();
      }
      if (reduceMotion) {
        window.cancelAnimationFrame(frameRef.current);
      }
    };

    resize();
    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting;
      },
      { rootMargin: '180px' },
    );
    visibilityObserver.observe(canvas);
    if (interactive) {
      window.addEventListener('mousemove', moveMouse);
      window.addEventListener('mouseleave', leaveMouse);
    }
    window.addEventListener('resize', resize);
    frameRef.current = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(frameRef.current);
      visibilityObserver.disconnect();
      window.removeEventListener('mousemove', moveMouse);
      window.removeEventListener('mouseleave', leaveMouse);
      window.removeEventListener('resize', resize);
    };
  }, [density, maxNodes, connectDistance, variant, interactive, formation, showArgoMark]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      style={{ opacity }}
    />
  );
}
