'use client';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { CheckCircle2 } from 'lucide-react';

const sample = [
  'What tradeoffs did you consider in your project’s database design?',
  'Walk me through a time you disagreed with a teammate — what happened?',
  'How would you scale this system to 10x traffic?',
];

export function SampleReportPreview() {
  return (
    <section id="report" className="container py-24">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <h2 className="font-display text-3xl font-bold md:text-4xl">A report you'll actually study from</h2>
          <p className="mt-4 text-[rgb(var(--muted))]">
            Not a generic PDF — an interactive report with accordions, checklists, and a roadmap
            you can check off as you go.
          </p>
          <ul className="mt-6 space-y-3">
            {sample.map((q) => (
              <li key={q} className="flex items-start gap-3 text-sm">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-teal" />
                <span className="text-[rgb(var(--muted))]">{q}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <Card className="p-6">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-display font-semibold">Project Questions</span>
              <Badge variant="warning">Medium</Badge>
            </div>
            <div className="space-y-3">
              {['How did you handle concurrent writes to the database?', 'What would you refactor if you revisited this project?'].map((q) => (
                <div key={q} className="rounded-xl border border-surface-border bg-surface-raised/50 p-4 text-sm">
                  {q}
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
