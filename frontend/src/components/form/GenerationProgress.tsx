'use client';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Loader2, UploadCloud, ScanText, BrainCircuit, FileCheck2 } from 'lucide-react';

const steps = [
  { icon: UploadCloud, label: 'Uploading your resume' },
  { icon: ScanText, label: 'Extracting content from your file' },
  { icon: BrainCircuit, label: 'Analyzing with AI' },
  { icon: FileCheck2, label: 'Assembling your report' },
];

export function GenerationProgress({ uploadPct }: { uploadPct: number }) {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    if (uploadPct < 100) {
      setActiveStep(0);
      return;
    }
    // once upload completes, cycle through remaining steps to reflect
    // ongoing backend + n8n processing (actual completion happens on the report page)
    const timers = [1, 2, 3].map((step, i) =>
      setTimeout(() => setActiveStep(step), 1200 + i * 1800)
    );
    return () => timers.forEach(clearTimeout);
  }, [uploadPct]);

  return (
    <div className="flex flex-col items-center justify-center gap-8 py-16">
      <div className="relative flex h-24 w-24 items-center justify-center">
        <div className="absolute inset-0 animate-pulse-ring rounded-full bg-brand-500/20" />
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-brand-gradient shadow-glow">
          <Loader2 className="h-8 w-8 animate-spin text-white" />
        </div>
      </div>

      <div className="w-full max-w-sm space-y-3">
        {steps.map((step, i) => {
          const isDone = i < activeStep;
          const isActive = i === activeStep;
          return (
            <motion.div
              key={step.label}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-3"
            >
              <div
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                  isDone ? 'bg-accent-teal/20 text-accent-teal' : isActive ? 'bg-brand-500/20 text-brand-500' : 'bg-surface-raised text-[rgb(var(--muted))]'
                }`}
              >
                <AnimatePresence mode="wait">
                  {isDone ? (
                    <motion.div key="done" initial={{ scale: 0.5 }} animate={{ scale: 1 }}>
                      <CheckCircle2 className="h-4 w-4" />
                    </motion.div>
                  ) : isActive ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <step.icon className="h-4 w-4" />
                  )}
                </AnimatePresence>
              </div>
              <span className={`text-sm ${isActive ? 'font-medium text-[rgb(var(--fg))]' : 'text-[rgb(var(--muted))]'}`}>
                {step.label}
                {i === 0 && uploadPct < 100 ? ` — ${uploadPct}%` : ''}
              </span>
            </motion.div>
          );
        })}
      </div>

      <p className="max-w-xs text-center text-xs text-[rgb(var(--muted))]">
        This can take up to a minute while the AI builds your personalized report.
      </p>
    </div>
  );
}
