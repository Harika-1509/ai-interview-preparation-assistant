'use client';
import { motion } from 'framer-motion';
import { FileSearch, Brain, MessageSquareText, Map, ShieldCheck, TrendingUp } from 'lucide-react';
import { Card } from '@/components/ui/card';

const features = [
  { icon: FileSearch, title: 'ATS & Resume Review', desc: 'Get a real ATS score plus line-by-line improvement suggestions before you apply.' },
  { icon: Brain, title: 'Skill Gap Analysis', desc: 'See exactly which topics — DSA, OOP, DBMS, OS, CN — need more practice for your target role.' },
  { icon: MessageSquareText, title: 'Question Bank', desc: 'Resume, project, technical, coding, HR, and behavioral questions tailored to your target company.' },
  { icon: TrendingUp, title: 'STAR Answers', desc: 'Ready-to-adapt STAR-format answers for behavioral rounds, built from your own experience.' },
  { icon: Map, title: '7/14/30-Day Roadmap', desc: 'A day-by-day study plan that fits your timeline, from today until interview day.' },
  { icon: ShieldCheck, title: 'Confidence & Delivery', desc: 'Communication, body language, and common-mistake tips so the content lands well too.' },
];

export function Features() {
  return (
    <section id="features" className="container py-24">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mx-auto mb-14 max-w-xl text-center"
      >
        <h2 className="font-display text-3xl font-bold md:text-4xl">Everything a prep session should cover</h2>
        <p className="mt-3 text-[rgb(var(--muted))]">One upload turns into a complete, structured prep plan.</p>
      </motion.div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
          >
            <Card className="h-full p-6 transition-transform hover:-translate-y-1">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-gradient shadow-glow">
                <f.icon className="h-5 w-5 text-white" />
              </div>
              <h3 className="mb-2 font-display text-base font-semibold">{f.title}</h3>
              <p className="text-sm leading-relaxed text-[rgb(var(--muted))]">{f.desc}</p>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
