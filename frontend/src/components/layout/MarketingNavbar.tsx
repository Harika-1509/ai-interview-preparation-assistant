'use client';
import Link from 'next/link';
import { Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from './ThemeToggle';
import { useAuth } from '@/hooks/useAuth';

export function MarketingNavbar() {
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-40 border-b border-surface-border/60 glass">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-display text-lg font-semibold">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-gradient shadow-glow">
            <Sparkles className="h-4 w-4 text-white" />
          </span>
          PrepAI
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-[rgb(var(--muted))] md:flex">
          <Link href="#features" className="transition-colors hover:text-[rgb(var(--fg))]">Features</Link>
          <Link href="#how-it-works" className="transition-colors hover:text-[rgb(var(--fg))]">How it works</Link>
          <Link href="#report" className="transition-colors hover:text-[rgb(var(--fg))]">Sample Report</Link>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          {user ? (
            <Button asChild size="sm">
              <Link href="/dashboard">Dashboard</Link>
            </Button>
          ) : (
            <>
              <Button asChild variant="ghost" size="sm">
                <Link href="/login">Log in</Link>
              </Button>
              <Button asChild size="sm">
                <Link href="/signup">Get Started</Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
