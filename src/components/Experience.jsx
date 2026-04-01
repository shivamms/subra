import { motion } from 'framer-motion';

const JOBS = [
  {
    period:   '2022 — Present',
    title:    'Staff AI/ML Engineer',
    company:  'UKG Inc',
    location: 'Alpharetta, GA',
    color:    '#00d4ff',
    bullets: [
      'Built a <b>Skills Ontology Platform</b> to unify employee skills across multiple systems, improving internal talent matching at enterprise scale.',
      'Delivered high-impact LLM applications: automated performance review assistant and a <b>title normalization engine</b> mapping thousands of disparate job titles.',
      'Built a <b>career orchestration system</b> using LangGraph-style stateful execution — analyzes skills and aspirations to generate personalized growth trajectories.',
      'Developed an <b>automated hiring workflow</b> for candidate screening and ranking using structured evaluation logic and model-driven signals.',
      'Designed scalable data pipelines on <b>GCP Dataflow + BigQuery</b> for real-time and batch processing at enterprise scale.',
    ],
  },
  {
    period:   '2018 — 2022',
    title:    'Senior Software Engineer',
    company:  "Macy's Technology",
    location: 'Johns Creek, GA & San Francisco, CA',
    color:    '#8b5cf6',
    bullets: [
      'Architected a <b>high-scale observability platform</b> using Kafka and Spark Structured Streaming to process over <b>1 billion events per day</b>.',
      'Built anomaly detection models for logs and metrics using unsupervised learning — improved issue detection across all production services.',
      'Developed <b>intelligent alert prioritization</b> to reduce noise and sharpen response times for production incidents.',
      'Designed a <b>graph-based recommendation system</b> to enhance product discovery and drive engagement.',
    ],
  },
  {
    period:   '2018',
    title:    'Manager, Data Engineering',
    company:  'Sapient Razorfish (contracting for Google)',
    location: 'Chicago, IL',
    color:    '#00ff88',
    bullets: [
      'Developed data pipelines on GCP using Dataflow, Pub/Sub, and BigQuery for internal analytics at Google scale.',
    ],
  },
  {
    period:   '2018',
    title:    'Data Architect / Engineer',
    company:  'KPI Partners',
    location: 'San Francisco, CA',
    color:    '#f59e0b',
    bullets: [
      'Built ML-based forecasting pipelines on GCP to improve solar energy predictions across multiple SunRun sites.',
    ],
  },
  {
    period:   '2012 — 2018',
    title:    'Data Architect',
    company:  'Object Frontier Software',
    location: 'Alpharetta, GA & Chennai, India',
    color:    '#38bdf8',
    bullets: [
      'Built large-scale data platforms using Kafka, Spark, and Cassandra for healthcare analytics.',
      'Implemented anomaly detection systems for predictive monitoring.',
      'Automated infrastructure provisioning using Terraform and CI/CD pipelines.',
    ],
  },
  {
    period:   '2008 — 2012',
    title:    'Technical Lead',
    company:  'Lister Technologies',
    location: 'Chennai, India',
    color:    '#94a3b8',
    bullets: [
      'Led BI and data warehousing projects using SQL Server, Informatica, and reporting tools.',
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-28 bg-surface">
      <div className="max-w-6xl mx-auto px-6">
        {/* Label */}
        <motion.p
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="font-mono text-xs tracking-[0.25em] text-accent/50 uppercase mb-4 flex items-center gap-3"
        >
          <span className="inline-block w-6 h-px bg-accent/30" />03 · Experience
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-5xl font-black mb-16"
        >
          15 years of<br />
          <span className="gradient-text">building at scale.</span>
        </motion.h2>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[7px] md:left-[140px] top-2 bottom-0 w-px bg-gradient-to-b from-accent/30 via-violet/20 to-transparent" />

          <div className="space-y-12">
            {JOBS.map((job, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="relative grid md:grid-cols-[140px_1fr] gap-6 md:gap-10 pl-8 md:pl-0"
              >
                {/* Dot */}
                <div
                  className="absolute left-0 md:left-[133px] top-2 w-4 h-4 rounded-full border-2 border-bg"
                  style={{ backgroundColor: job.color, boxShadow: `0 0 12px ${job.color}60` }}
                />

                {/* Date */}
                <div className="md:text-right pt-0.5">
                  <span
                    className="font-mono text-xs font-semibold tracking-wider"
                    style={{ color: job.color }}
                  >
                    {job.period}
                  </span>
                </div>

                {/* Content */}
                <div className="pb-4">
                  <h3 className="text-lg font-bold text-white mb-1">{job.title}</h3>
                  <p className="text-sm text-white/40 mb-4">
                    {job.company}
                    <span className="mx-2 text-white/20">·</span>
                    {job.location}
                  </p>
                  <ul className="space-y-2">
                    {job.bullets.map((b, j) => (
                      <li key={j} className="flex gap-3 text-sm text-white/45 leading-relaxed">
                        <span style={{ color: job.color }} className="mt-1.5 flex-shrink-0 text-xs">◆</span>
                        <span dangerouslySetInnerHTML={{
                          __html: b.replace(/<b>(.*?)<\/b>/g,
                            '<strong class="font-semibold text-white/70">$1</strong>')
                        }} />
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
