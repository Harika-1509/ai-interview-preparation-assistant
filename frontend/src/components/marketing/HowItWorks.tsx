'use client';
import { motion } from 'framer-motion';

const steps = [
  { step: '01', title: 'Upload your resume', desc: 'PDF or DOCX, straight from your laptop or phone.' },
  { step: '02', title: 'Tell us your target', desc: 'Role, company, experience level, skills, and interview type.' },
  { step: '03', title: 'AI generates your report', desc: 'Your n8n pipeline extracts, analyzes, and builds the full prep report.' },
  { step: '04', title: 'Study your plan', desc: 'Review scores, questions, and your day-by-day roadmap before the big day.' },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="container py-24">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mx-auto mb-14 max-w-xl text-center"
      >
        <h2 className="font-display text-3xl font-bold md:text-4xl">From resume to ready in minutes</h2>
      </motion.div>

      <div className="relative grid gap-8 md:grid-cols-4">
        <div className="absolute left-0 right-0 top-6 hidden h-px bg-surface-border md:block" />
        {steps.map((s, i) => (
          <motion.div
            key={s.step}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="relative"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-surface-raised font-display text-sm font-bold text-brand-500 ring-4 ring-[rgb(var(--bg))]">
              {s.step}
            </div>
            <h3 className="mb-1.5 font-display text-base font-semibold">{s.title}</h3>
            <p className="text-sm text-[rgb(var(--muted))]">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
