import Link from 'next/link';
import { Sparkles } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-surface-border/60 py-10">
      <div className="container flex flex-col items-center justify-between gap-4 text-sm text-[rgb(var(--muted))] md:flex-row">
        <div className="flex items-center gap-2 font-display font-semibold text-[rgb(var(--fg))]">
          <Sparkles className="h-4 w-4 text-brand-500" /> PrepAI
        </div>
        <p>© {new Date().getFullYear()} PrepAI. Built for students, by students.</p>
        <div className="flex gap-5">
          <Link href="/login" className="hover:text-[rgb(var(--fg))]">Log in</Link>
          <Link href="/signup" className="hover:text-[rgb(var(--fg))]">Sign up</Link>
        </div>
      </div>
    </footer>
  );
}
