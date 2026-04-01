import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

/* ── Animated terminal window ───────────────────────────────── */
const LINES = [
  { delay: 0,    text: '$ profile --scan smayakkaruppan --verbose', color: 'text-accent/70' },
  { delay: 600,  text: '', color: '' },
  { delay: 900,  text: '  ✓ Scanning career data...', color: 'text-green/70' },
  { delay: 1400, text: '  ✓ Experience: 15+ years across 7 companies', color: 'text-white/50' },
  { delay: 1900, text: '  ✓ Current: Staff AI/ML Engineer @ UKG Inc', color: 'text-white/50' },
  { delay: 2300, text: '  ✓ Scale: 1B+ events/day processed', color: 'text-white/50' },
  { delay: 2700, text: '  ✓ Focus: Agentic AI · Distributed Systems', color: 'text-white/50' },
  { delay: 3100, text: '  ✓ Education: M.S. AI (in progress) · KSU', color: 'text-white/50' },
  { delay: 3500, text: '  ✓ Certs: GCP Data Engineer · DeepLearning.AI', color: 'text-white/50' },
  { delay: 3900, text: '', color: '' },
  { delay: 4200, text: '  ► Status: Open to new opportunities', color: 'text-violet' },
  { delay: 4600, text: '', color: '' },
  { delay: 4900, text: '$ _', color: 'text-accent/60' },
];

function Terminal() {
  const ref           = useRef(null);
  const isInView      = useInView(ref, { once: true, margin: '-80px' });
  const [visible, setVisible] = useState([]);
  const started       = useRef(false);

  useEffect(() => {
    if (!isInView || started.current) return;
    started.current = true;
    LINES.forEach((line, i) => {
      setTimeout(() => setVisible(v => [...v, i]), line.delay);
    });
  }, [isInView]);

  return (
    <div
      ref={ref}
      className="rounded-2xl overflow-hidden border border-white/[0.06] bg-white/[0.02]"
      style={{ boxShadow: '0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.04)' }}
    >
      {/* Window chrome */}
      <div className="flex items-center gap-2 px-4 py-3 bg-white/[0.03] border-b border-white/[0.05]">
        <span className="w-3 h-3 rounded-full bg-red-500/60" />
        <span className="w-3 h-3 rounded-full bg-yellow-500/60" />
        <span className="w-3 h-3 rounded-full bg-green-500/60" />
        <span className="ml-auto font-mono text-xs text-white/20">terminal — zsh</span>
      </div>
      {/* Body */}
      <div className="p-6 font-mono text-sm leading-7 min-h-[320px]">
        {LINES.map((line, i) => (
          <div
            key={i}
            className={`transition-opacity duration-300 ${
              visible.includes(i) ? 'opacity-100' : 'opacity-0'
            } ${line.color}`}
          >
            {line.text || '\u00A0'}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── About Section ──────────────────────────────────────────── */
const fadeUp = {
  hidden:  { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

export default function About() {
  return (
    <section id="about" className="py-28 bg-surface">
      <div className="max-w-6xl mx-auto px-6">
        {/* Label */}
        <motion.p
          variants={fadeUp} initial="hidden" whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="font-mono text-xs tracking-[0.25em] text-accent/50 uppercase mb-4 flex items-center gap-3"
        >
          <span className="inline-block w-6 h-px bg-accent/30" />01 · About
        </motion.p>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left — bio */}
          <motion.div
            variants={fadeUp} initial="hidden" whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
          >
            <h2 className="text-4xl md:text-5xl font-black leading-tight mb-8">
              Engineering systems<br />
              <span className="gradient-text">that think.</span>
            </h2>

            <div className="space-y-5 text-white/50 text-[15px] leading-relaxed">
              <p>
                I'm a Staff AI/ML Engineer with 15+ years turning engineering complexity into
                production systems. From architecting a Kafka + Spark observability platform at
                Macy's that processed{' '}
                <span className="text-white/80 font-medium">1 billion events per day</span>, to
                building autonomous AI orchestration engines with LangGraph and FastAPI at UKG Inc.
              </p>
              <p>
                My current obsession is{' '}
                <span className="text-accent/80 font-medium">agentic AI</span> — systems that
                don't just respond but plan, reason, and act. I build planner–executor
                architectures, multi-modal pipelines, and computer vision systems that operate at
                the edge.
              </p>
              <p>
                I'm pursuing an{' '}
                <span className="text-white/80 font-medium">M.S. in Artificial Intelligence</span>{' '}
                at Kennesaw State University while actively shipping production AI projects.
                Mathematics is my foundation — I hold an M.S. in CS and a B.S. in Mathematics
                from the University of Madras.
              </p>
            </div>

            {/* Quick links */}
            <div className="flex gap-4 mt-8">
              <a
                href="mailto:shivam.ms@gmail.com"
                className="text-sm font-medium text-accent/70 hover:text-accent transition-colors flex items-center gap-1.5"
              >
                ✉ shivam.ms@gmail.com
              </a>
            </div>
          </motion.div>

          {/* Right — terminal */}
          <motion.div
            variants={fadeUp} initial="hidden" whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            transition={{ delay: 0.15 }}
          >
            <Terminal />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
