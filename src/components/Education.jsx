import { motion } from 'framer-motion';

const DEGREES = [
  {
    degree:  'M.S. Artificial Intelligence',
    school:  'Kennesaw State University',
    loc:     'Kennesaw, GA',
    badge:   'In Progress',
    badgeColor: '#00d4ff',
    icon:    '🎓',
  },
  {
    degree:  'M.S. Computer Science',
    school:  'University of Madras',
    loc:     'Chennai, India',
    badge:   null,
    icon:    '🎓',
  },
  {
    degree:  'B.S. Mathematics',
    school:  'University of Madras',
    loc:     'Chennai, India',
    badge:   null,
    icon:    '📐',
  },
];

const CERTS = [
  {
    name:    'Google Cloud Professional Data Engineer',
    issuer:  'Google Cloud',
    color:   '#4285F4',
    icon:    '☁',
  },
  {
    name:    'Neural Networks and Deep Learning',
    issuer:  'DeepLearning.AI',
    color:   '#00d4ff',
    icon:    '🧠',
  },
];

const fadeUp = {
  hidden:  { opacity: 0, y: 24 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function Education() {
  return (
    <section id="education" className="py-28 bg-surface">
      <div className="max-w-6xl mx-auto px-6">
        {/* Label */}
        <motion.p
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="font-mono text-xs tracking-[0.25em] text-accent/50 uppercase mb-4 flex items-center gap-3"
        >
          <span className="inline-block w-6 h-px bg-accent/30" />05 · Education & Certifications
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-5xl font-black mb-16"
        >
          Built on{' '}
          <span className="gradient-text">first principles.</span>
        </motion.h2>

        <div className="grid lg:grid-cols-[1fr_1fr] gap-12">
          {/* Degrees */}
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-white/25 mb-6">
              Academic
            </p>
            <div className="space-y-4">
              {DEGREES.map((d, i) => (
                <motion.div
                  key={d.degree}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-40px' }}
                  className="flex items-start gap-4 p-5 rounded-xl bg-white/[0.02] glow-border"
                >
                  <span className="text-2xl mt-0.5">{d.icon}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-semibold text-white/85 text-[15px]">{d.degree}</h3>
                      {d.badge && (
                        <span
                          className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                          style={{
                            backgroundColor: `${d.badgeColor}18`,
                            border: `1px solid ${d.badgeColor}35`,
                            color: d.badgeColor,
                          }}
                        >
                          {d.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-white/35 mt-1">{d.school} · {d.loc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-white/25 mb-6">
              Certifications
            </p>
            <div className="space-y-4">
              {CERTS.map((c, i) => (
                <motion.div
                  key={c.name}
                  custom={i + 3}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-40px' }}
                  className="flex items-center gap-4 p-5 rounded-xl bg-white/[0.02]"
                  style={{ border: `1px solid ${c.color}20` }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
                    style={{ backgroundColor: `${c.color}15`, border: `1px solid ${c.color}25` }}
                  >
                    {c.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-white/85 text-[15px] leading-snug">{c.name}</h3>
                    <p className="text-sm mt-0.5" style={{ color: `${c.color}80` }}>{c.issuer}</p>
                  </div>
                  <span className="ml-auto text-lg">🏅</span>
                </motion.div>
              ))}
            </div>

            {/* Fun stat */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-6 p-5 rounded-xl border border-violet/20 bg-violet/5"
            >
              <p className="font-mono text-sm text-violet/70 leading-relaxed">
                <span className="text-violet font-semibold">Mathematics</span> is the foundation.
                Everything else — ML, distributed systems, AI — is applied maths with better tooling.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
