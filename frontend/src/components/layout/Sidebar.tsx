'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, FilePlus2, History, User, Settings, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/new-report', label: 'New Report', icon: FilePlus2 },
  { href: '/reports', label: 'Report History', icon: History },
  { href: '/profile', label: 'Profile', icon: User },
  { href: '/settings', label: 'Settings', icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-surface-border/60 glass px-4 py-6 lg:flex">
      <Link href="/" className="mb-8 flex items-center gap-2 px-2 font-display text-lg font-semibold">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-gradient shadow-glow">
          <Sparkles className="h-4 w-4 text-white" />
        </span>
        PrepAI
      </Link>

      <nav className="flex flex-1 flex-col gap-1">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || (href !== '/dashboard' && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all',
                active
                  ? 'bg-brand-gradient text-white shadow-glow'
                  : 'text-[rgb(var(--muted))] hover:bg-white/5 hover:text-[rgb(var(--fg))]'
              )}
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="rounded-xl border border-surface-border bg-surface-raised/60 p-4 text-xs text-[rgb(var(--muted))]">
        <p className="mb-1 font-medium text-[rgb(var(--fg))]">Tip</p>
        Upload a fresh, tailored resume each time for the most accurate ATS score.
      </div>
    </aside>
  );
}
