import { motion } from 'framer-motion';

const SKILL_GROUPS = [
  {
    category: 'AI / ML & Orchestration',
    accent: '#00d4ff',
    icon: '⬡',
    featured: true,
    skills: [
      { name: 'LangGraph',        hot: true  },
      { name: 'LangChain',        hot: true  },
      { name: 'ReAct Patterns',   hot: true  },
      { name: 'PyTorch',          hot: false },
      { name: 'YOLO',             hot: false },
      { name: 'MediaPipe',        hot: false },
      { name: 'OpenCV',           hot: false },
      { name: 'Gemini 1.5 Pro',   hot: false },
      { name: 'LLaMA 3.0',        hot: false },
      { name: 'Claude 3.5',       hot: false },
      { name: 'Vertex AI SDK',    hot: false },
      { name: 'ONNX',             hot: false },
    ],
  },
  {
    category: 'Data & Streaming',
    accent: '#8b5cf6',
    icon: '⬡',
    featured: false,
    skills: [
      { name: 'Apache Kafka',     hot: true  },
      { name: 'BigQuery',         hot: false },
      { name: 'Spark Streaming',  hot: false },
      { name: 'GCP Dataflow',     hot: false },
      { name: 'Cassandra',        hot: false },
      { name: 'MongoDB',          hot: false },
      { name: 'Redis',            hot: false },
      { name: 'Pub/Sub',          hot: false },
    ],
  },
  {
    category: 'Systems & Backend',
    accent: '#00ff88',
    icon: '⬡',
    featured: false,
    skills: [
      { name: 'Python',           hot: true  },
      { name: 'C++',              hot: false },
      { name: 'FastAPI',          hot: true  },
      { name: 'Distributed Sys.', hot: false },
      { name: 'Async Processing', hot: false },
      { name: 'REST APIs',        hot: false },
    ],
  },
  {
    category: 'Observability',
    accent: '#f59e0b',
    icon: '⬡',
    featured: false,
    skills: [
      { name: 'OpenTelemetry',    hot: true  },
      { name: 'Prometheus',       hot: false },
      { name: 'Grafana',          hot: false },
      { name: 'OpenSearch',       hot: false },
      { name: 'Elasticsearch',    hot: false },
    ],
  },
  {
    category: 'Infrastructure',
    accent: '#38bdf8',
    icon: '⬡',
    featured: false,
    skills: [
      { name: 'GCP',              hot: true  },
      { name: 'Docker',           hot: false },
      { name: 'Kubernetes',       hot: false },
      { name: 'Terraform',        hot: false },
      { name: 'CI/CD',            hot: false },
    ],
  },
];

const container = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const cardVariant = {
  hidden:  { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

const tagVariant = {
  hidden:  { opacity: 0, scale: 0.85 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.35 } },
};

export default function Skills() {
  return (
    <section id="skills" className="py-28 bg-bg">
      <div className="max-w-6xl mx-auto px-6">
        {/* Label */}
        <motion.p
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="font-mono text-xs tracking-[0.25em] text-accent/50 uppercase mb-4 flex items-center gap-3"
        >
          <span className="inline-block w-6 h-px bg-accent/30" />02 · Core Skills
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-5xl font-black mb-16"
        >
          The full stack<br />
          <span className="gradient-text">of an AI engineer.</span>
        </motion.h2>

        <motion.div
          variants={container} initial="hidden" whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {SKILL_GROUPS.map((group) => (
            <motion.div
              key={group.category}
              variants={cardVariant}
              className={`relative rounded-2xl p-6 glow-border bg-white/[0.02] ${
                group.featured ? 'lg:col-span-2' : ''
              }`}
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: group.accent, boxShadow: `0 0 8px ${group.accent}` }}
                />
                <h3 className="text-xs font-semibold tracking-widest uppercase text-white/40">
                  {group.category}
                </h3>
              </div>

              {/* Skill tags */}
              <motion.div
                variants={container}
                className="flex flex-wrap gap-2"
              >
                {group.skills.map((skill) => (
                  <motion.span
                    key={skill.name}
                    variants={tagVariant}
                    className="text-xs font-medium px-3 py-1.5 rounded-full transition-all duration-200
                               cursor-default hover:-translate-y-0.5"
                    style={
                      skill.hot
                        ? {
                            backgroundColor: `${group.accent}18`,
                            border: `1px solid ${group.accent}40`,
                            color: group.accent,
                          }
                        : {
                            backgroundColor: 'rgba(255,255,255,0.04)',
                            border: '1px solid rgba(255,255,255,0.07)',
                            color: 'rgba(255,255,255,0.45)',
                          }
                    }
                  >
                    {skill.name}
                  </motion.span>
                ))}
              </motion.div>

              {/* Featured badge */}
              {group.featured && (
                <div className="absolute top-4 right-4">
                  <span className="font-mono text-[10px] tracking-widest text-accent/30 uppercase">
                    Primary Focus
                  </span>
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
