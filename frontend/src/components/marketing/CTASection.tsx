'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function CTASection() {
  return (
    <section className="container pb-24">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative overflow-hidden rounded-3xl bg-brand-gradient p-12 text-center shadow-glow md:p-16"
      >
        <h2 className="font-display text-3xl font-bold text-white md:text-4xl">
          Your next interview deserves real prep.
        </h2>
        <p className="mx-auto mt-3 max-w-md text-white/85">
          Free to generate your first report. Takes less than 2 minutes to submit.
        </p>
        <Button asChild size="lg" variant="secondary" className="mt-8 bg-white text-brand-700 hover:bg-white/90">
          <Link href="/signup">
            Get my prep report <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </motion.div>
    </section>
  );
}
