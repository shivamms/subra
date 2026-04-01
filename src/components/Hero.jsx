import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

/* ── Particle Network Canvas ─────────────────────────────────── */
function ParticleCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx    = canvas.getContext('2d');
    const mouse  = { x: -9999, y: -9999 };
    let raf;

    const resize = () => {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();

    const onResize    = () => resize();
    const onMouseMove = (e) => { mouse.x = e.clientX; mouse.y = e.clientY; };
    window.addEventListener('resize',    onResize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    /* seed particles */
    const N = 90;
    const particles = Array.from({ length: N }, () => ({
      x:  Math.random() * canvas.width,
      y:  Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r:  Math.random() * 1.6 + 0.4,
      o:  Math.random() * 0.45 + 0.15,
    }));

    /* a handful of larger "hub" nodes */
    const hubs = Array.from({ length: 6 }, () => ({
      x:  Math.random() * canvas.width,
      y:  Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.15,
      vy: (Math.random() - 0.5) * 0.15,
      r:  3 + Math.random() * 3,
      pulse: Math.random() * Math.PI * 2,
    }));

    const LINK_DIST  = 160;
    const HUB_DIST   = 250;
    const REPEL_DIST = 110;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      /* hub–hub connections (brighter) */
      hubs.forEach((a, i) => {
        hubs.forEach((b, j) => {
          if (j <= i) return;
          const dx = a.x - b.x, dy = a.y - b.y;
          const d  = Math.sqrt(dx * dx + dy * dy);
          if (d < HUB_DIST) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(139,92,246,${0.2 * (1 - d / HUB_DIST)})`;
            ctx.lineWidth   = 1;
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        });
      });

      /* particle–particle connections */
      for (let i = 0; i < N; i++) {
        for (let j = i + 1; j < N; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const d  = Math.sqrt(dx * dx + dy * dy);
          if (d < LINK_DIST) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(0,212,255,${0.1 * (1 - d / LINK_DIST)})`;
            ctx.lineWidth   = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      /* hub–particle connections */
      hubs.forEach(h => {
        particles.forEach(p => {
          const dx = h.x - p.x, dy = h.y - p.y;
          const d  = Math.sqrt(dx * dx + dy * dy);
          if (d < 120) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(0,212,255,${0.15 * (1 - d / 120)})`;
            ctx.lineWidth   = 0.5;
            ctx.moveTo(h.x, h.y);
            ctx.lineTo(p.x, p.y);
            ctx.stroke();
          }
        });
      });

      /* draw & update particles */
      particles.forEach(p => {
        const dx = p.x - mouse.x, dy = p.y - mouse.y;
        const d  = Math.sqrt(dx * dx + dy * dy);
        if (d < REPEL_DIST) {
          const f = (REPEL_DIST - d) / REPEL_DIST;
          p.vx += (dx / d) * f * 0.5;
          p.vy += (dy / d) * f * 0.5;
        }
        p.vx *= 0.97; p.vy *= 0.97;
        const spd = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
        if (spd > 2) { p.vx = (p.vx / spd) * 2; p.vy = (p.vy / spd) * 2; }
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width)  p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,212,255,${p.o})`;
        ctx.fill();
      });

      /* draw & update hubs */
      const t = Date.now() * 0.002;
      hubs.forEach(h => {
        h.vx *= 0.99; h.vy *= 0.99;
        h.x += h.vx; h.y += h.vy;
        if (h.x < 20)  { h.x = 20;  h.vx *= -1; }
        if (h.x > canvas.width  - 20) { h.x = canvas.width  - 20; h.vx *= -1; }
        if (h.y < 20)  { h.y = 20;  h.vy *= -1; }
        if (h.y > canvas.height - 20) { h.y = canvas.height - 20; h.vy *= -1; }

        const pulse = 0.6 + 0.4 * Math.sin(t + h.pulse);
        /* outer glow */
        const grd = ctx.createRadialGradient(h.x, h.y, 0, h.x, h.y, h.r * 6);
        grd.addColorStop(0, `rgba(0,212,255,${0.35 * pulse})`);
        grd.addColorStop(1, 'rgba(0,212,255,0)');
        ctx.beginPath();
        ctx.arc(h.x, h.y, h.r * 6, 0, Math.PI * 2);
        ctx.fillStyle = grd;
        ctx.fill();
        /* core */
        ctx.beginPath();
        ctx.arc(h.x, h.y, h.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,212,255,${0.9 * pulse})`;
        ctx.fill();
      });

      raf = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize',    onResize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ display: 'block' }}
    />
  );
}

/* ── Typewriter cycling subtitle ─────────────────────────────── */
const PHRASES = [
  'Staff AI/ML Engineer',
  'Distributed Systems Architect',
  'Data Platform Builder',
  'Agentic AI Developer',
  'Computer Vision Engineer',
];

function Typewriter() {
  const [idx,      setIdx]      = useState(0);
  const [text,     setText]     = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const phrase = PHRASES[idx];
    let timer;
    if (!deleting && text.length < phrase.length) {
      timer = setTimeout(() => setText(phrase.slice(0, text.length + 1)), 70);
    } else if (!deleting && text.length === phrase.length) {
      timer = setTimeout(() => setDeleting(true), 2200);
    } else if (deleting && text.length > 0) {
      timer = setTimeout(() => setText(text.slice(0, -1)), 35);
    } else {
      setDeleting(false);
      setIdx((idx + 1) % PHRASES.length);
    }
    return () => clearTimeout(timer);
  }, [text, deleting, idx]);

  return (
    <span className="font-mono text-accent">
      {text}<span className="cursor text-accent/80">▌</span>
    </span>
  );
}

/* ── Hero Section ────────────────────────────────────────────── */
export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Canvas background */}
      <ParticleCanvas />

      {/* Atmospheric overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-bg/30 via-transparent to-bg pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-bg/80 via-bg/20 to-transparent pointer-events-none" />
      {/* Violet corner bloom */}
      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] pointer-events-none"
        style={{ background: 'radial-gradient(circle at top right, rgba(139,92,246,0.08) 0%, transparent 65%)' }}
      />

      <div className="relative w-full max-w-6xl mx-auto px-6 pt-28 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Monospace breadcrumb */}
          <p className="font-mono text-xs tracking-[0.25em] text-accent/50 uppercase mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-accent/30" />
            smayakkaruppan · staff ai/ml engineer
          </p>

          {/* Name */}
          <h1 className="font-black leading-[0.95] tracking-tight mb-6">
            <span className="block text-6xl md:text-8xl lg:text-9xl text-white">
              Subramanian
            </span>
            <span className="block text-6xl md:text-8xl lg:text-9xl gradient-text">
              Mayakkaruppan
            </span>
          </h1>

          {/* Typewriter subtitle */}
          <div className="text-xl md:text-2xl text-white/40 mb-5 h-8 flex items-center gap-2">
            <span className="text-white/20 font-mono text-base">//</span>
            <Typewriter />
          </div>

          {/* Description */}
          <p className="text-white/50 text-lg max-w-2xl mb-10 leading-relaxed">
            15+ years building distributed systems, real-time data platforms, and
            production-grade AI/ML applications — from processing{' '}
            <span className="text-accent/80 font-medium">1B+ events/day</span> to
            autonomous agentic orchestration at scale.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4">
            <a
              href="/resume.pdf"
              download="Subramanian_Mayakkaruppan_Resume.pdf"
              className="group flex items-center gap-2 px-7 py-3.5 bg-accent text-bg font-bold rounded-xl
                         hover:bg-white transition-all duration-200 hover:-translate-y-0.5 shadow-lg shadow-accent/20"
            >
              <span className="group-hover:scale-110 transition-transform">↓</span>
              Download Resume
            </a>
            <a
              href="https://linkedin.com/in/smayakkaruppan"
              target="_blank" rel="noopener"
              className="flex items-center gap-2 px-7 py-3.5 rounded-xl border border-accent/25
                         text-accent hover:bg-accent/10 transition-all duration-200 hover:-translate-y-0.5"
            >
              LinkedIn ↗
            </a>
            <a
              href="https://github.com/shivamms"
              target="_blank" rel="noopener"
              className="flex items-center gap-2 px-7 py-3.5 rounded-xl border border-white/10
                         text-white/40 hover:border-white/20 hover:text-white/70 transition-all duration-200"
            >
              GitHub ↗
            </a>
          </div>

          {/* Stat pills */}
          <div className="flex flex-wrap gap-3 mt-12">
            {[
              { n: '15+',  label: 'years' },
              { n: '1B+',  label: 'events/day' },
              { n: '5',    label: 'AI systems' },
              { n: 'GCP',  label: 'certified' },
              { n: 'MS AI',label: 'in progress' },
            ].map(({ n, label }) => (
              <div
                key={label}
                className="flex items-baseline gap-1.5 px-4 py-2 rounded-full
                           bg-white/[0.03] border border-white/[0.06]"
              >
                <span className="font-mono font-semibold text-sm text-accent">{n}</span>
                <span className="text-xs text-white/30">{label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
      >
        <div className="w-px h-10 bg-gradient-to-b from-transparent to-accent/30" />
        <span className="font-mono text-[10px] tracking-[0.3em] text-white/20">SCROLL</span>
      </motion.div>
    </section>
  );
}
