import { useRef } from 'react';
import { motion } from 'framer-motion';

const PROJECTS = [
  {
    name:     'AgentFlow',
    subtitle: 'Autonomous Workflow Orchestration Engine',
    icon:     '⚡',
    color:    '#00d4ff',
    desc:     'Workflow engine that dynamically plans and executes multi-step tasks using a planner–executor architecture with LangGraph-style stateful orchestration and dependency management.',
    tags:     ['LangGraph', 'FastAPI', 'Redis', 'Python', 'Async'],
  },
  {
    name:     'SignalOS',
    subtitle: 'Observability & Debugging System',
    icon:     '📡',
    color:    '#8b5cf6',
    desc:     'Aggregates and correlates logs, metrics, and traces using OpenTelemetry and Kafka. Identifies anomalies and surfaces root causes across distributed services in real time.',
    tags:     ['OpenTelemetry', 'Kafka', 'Distributed Systems', 'Python'],
  },
  {
    name:     'VisionGuard',
    subtitle: 'Real-Time Privacy-Preserving Vision System',
    icon:     '👁',
    color:    '#00ff88',
    desc:     'Real-time computer vision pipeline using YOLO and MediaPipe to detect and mask sensitive entities in live video. Optimized with ONNX for low-latency edge deployment.',
    tags:     ['YOLO', 'MediaPipe', 'ONNX', 'OpenCV', 'Edge AI'],
  },
  {
    name:     'EmbodiedNav',
    subtitle: 'Vision-Based Autonomous Navigation',
    icon:     '🤖',
    color:    '#f59e0b',
    desc:     'Navigation system using monocular vision for obstacle detection and path planning in simulation environments. Integrates perception outputs with real-time control loops.',
    tags:     ['Computer Vision', 'Path Planning', 'Simulation', 'Python'],
  },
  {
    name:     'CortexPerception',
    subtitle: 'Multi-Modal Sensor Fusion System',
    icon:     '🧠',
    color:    '#ec4899',
    desc:     'Fuses visual, audio, and motion data for improved scene understanding. Implements cross-modal alignment and synchronization to handle noisy, asynchronous inputs at scale.',
    tags:     ['Multi-Modal AI', 'Sensor Fusion', 'PyTorch', 'Signal Processing'],
  },
];

/* ── 3-D tilt card ──────────────────────────────────────────── */
function TiltCard({ project, index }) {
  const cardRef = useRef(null);

  const onMouseMove = (e) => {
    const card   = cardRef.current;
    const rect   = card.getBoundingClientRect();
    const x      = e.clientX - rect.left;
    const y      = e.clientY - rect.top;
    const cx     = rect.width  / 2;
    const cy     = rect.height / 2;
    const rotY   =  ((x - cx) / cx) * 8;
    const rotX   = -((y - cy) / cy) * 8;
    card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(4px)`;
    /* move the inner glow spotlight */
    const glow = card.querySelector('.card-glow');
    if (glow) {
      glow.style.left    = `${x}px`;
      glow.style.top     = `${y}px`;
      glow.style.opacity = '1';
    }
  };

  const onMouseLeave = () => {
    const card = cardRef.current;
    card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
    const glow = card.querySelector('.card-glow');
    if (glow) glow.style.opacity = '0';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
    >
      <div
        ref={cardRef}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        className="relative rounded-2xl p-6 bg-white/[0.02] overflow-hidden cursor-default h-full"
        style={{
          border: `1px solid ${project.color}22`,
          transition: 'transform 0.15s ease, box-shadow 0.3s ease',
          willChange: 'transform',
        }}
        onMouseEnter={() => {
          cardRef.current.style.boxShadow = `0 20px 60px ${project.color}20, 0 0 0 1px ${project.color}30`;
        }}
        onMouseLeave2={() => {
          cardRef.current.style.boxShadow = 'none';
        }}
      >
        {/* Radial spotlight that follows mouse */}
        <div
          className="card-glow pointer-events-none absolute w-48 h-48 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle, ${project.color}18 0%, transparent 70%)`,
          }}
        />

        {/* Icon */}
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-5"
          style={{ backgroundColor: `${project.color}15`, border: `1px solid ${project.color}25` }}
        >
          {project.icon}
        </div>

        {/* Title */}
        <h3
          className="font-mono font-semibold text-lg mb-1"
          style={{ color: project.color }}
        >
          {project.name}
        </h3>
        <p className="text-xs text-white/30 mb-4 font-medium tracking-wide">
          {project.subtitle}
        </p>

        {/* Description */}
        <p className="text-sm text-white/45 leading-relaxed mb-5">
          {project.desc}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-auto">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[11px] font-medium px-2.5 py-1 rounded-full"
              style={{
                backgroundColor: `${project.color}10`,
                border: `1px solid ${project.color}20`,
                color: `${project.color}cc`,
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Corner accent */}
        <div
          className="absolute top-0 right-0 w-20 h-20 rounded-bl-full opacity-[0.06]"
          style={{ backgroundColor: project.color }}
        />
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-28 bg-bg">
      <div className="max-w-6xl mx-auto px-6">
        {/* Label */}
        <motion.p
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="font-mono text-xs tracking-[0.25em] text-accent/50 uppercase mb-4 flex items-center gap-3"
        >
          <span className="inline-block w-6 h-px bg-accent/30" />04 · Principal Projects
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-5xl font-black mb-4"
        >
          AI systems,<br />
          <span className="gradient-text">shipped to production.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.15 }}
          className="text-white/40 text-base mb-14 max-w-lg"
        >
          Hover over each card to interact.
        </motion.p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROJECTS.map((project, i) => (
            <TiltCard key={project.name} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
