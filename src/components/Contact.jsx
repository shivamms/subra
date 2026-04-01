import { motion } from 'framer-motion';

const LINKS = [
  {
    label:   'Email',
    value:   'shivam.ms@gmail.com',
    href:    'mailto:shivam.ms@gmail.com',
    icon:    '✉',
    color:   '#00d4ff',
    desc:    'Best for opportunities & collabs',
  },
  {
    label:   'LinkedIn',
    value:   'smayakkaruppan',
    href:    'https://linkedin.com/in/smayakkaruppan',
    icon:    'in',
    color:   '#0077b5',
    desc:    'Connect professionally',
    external: true,
  },
  {
    label:   'GitHub',
    value:   'github.com/shivamms',
    href:    'https://github.com/shivamms',
    icon:    '</\u003e',
    color:   '#8b5cf6',
    desc:    'See what I\'m building',
    external: true,
  },
  {
    label:   'Resume',
    value:   'Download PDF',
    href:    '/resume.pdf',
    icon:    '↓',
    color:   '#00ff88',
    desc:    'Subramanian_Mayakkaruppan_Resume.pdf',
    download: 'Subramanian_Mayakkaruppan_Resume.pdf',
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-28 bg-bg">
      <div className="max-w-6xl mx-auto px-6">
        {/* Label */}
        <motion.p
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="font-mono text-xs tracking-[0.25em] text-accent/50 uppercase mb-4 flex items-center gap-3"
        >
          <span className="inline-block w-6 h-px bg-accent/30" />06 · Contact
        </motion.p>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7 }}
          >
            <h2 className="text-4xl md:text-5xl font-black mb-6">
              Let's build<br />
              <span className="gradient-text">something ambitious.</span>
            </h2>
            <p className="text-white/40 text-[15px] leading-relaxed mb-8">
              Open to Staff / Principal AI/ML Engineering roles, technical advisory,
              and interesting problems at the intersection of AI and systems design.
              Based in Atlanta, GA — open to remote.
            </p>
            {/* Status pill */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full border border-green/25 bg-green/5">
              <span className="w-2 h-2 rounded-full bg-green animate-pulse-slow" />
              <span className="font-mono text-xs text-green/80 tracking-wide">
                Open to new opportunities
              </span>
            </div>
          </motion.div>

          {/* Right — contact cards */}
          <div className="grid sm:grid-cols-2 gap-4">
            {LINKS.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener' : undefined}
                download={link.download}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                className="group p-5 rounded-2xl bg-white/[0.02] transition-all duration-200"
                style={{ border: `1px solid ${link.color}20` }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = `0 12px 40px ${link.color}15`;
                  e.currentTarget.style.borderColor = `${link.color}40`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.borderColor = `${link.color}20`;
                }}
              >
                {/* Icon */}
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center font-mono font-bold text-sm mb-4"
                  style={{
                    backgroundColor: `${link.color}15`,
                    border: `1px solid ${link.color}25`,
                    color: link.color,
                  }}
                >
                  {link.icon}
                </div>
                <p className="text-xs font-semibold tracking-widest text-white/25 uppercase mb-1">
                  {link.label}
                </p>
                <p className="text-sm font-medium text-white/70 mb-1 group-hover:text-white transition-colors">
                  {link.value}
                </p>
                <p className="text-[11px] text-white/25">{link.desc}</p>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
