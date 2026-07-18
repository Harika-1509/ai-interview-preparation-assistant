import { CheckCircle2, XCircle, ExternalLink } from 'lucide-react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { MarkdownRenderer } from './MarkdownRenderer';
import { EmptyState } from './QAAccordionList';

export function TagList({ items, tone = 'neutral' }: { items: string[]; tone?: 'positive' | 'negative' | 'neutral' }) {
  if (!items?.length) return <EmptyState />;
  const Icon = tone === 'positive' ? CheckCircle2 : tone === 'negative' ? XCircle : null;
  const color = tone === 'positive' ? 'text-accent-teal' : tone === 'negative' ? 'text-accent-rose' : 'text-brand-500';

  return (
    <ul className="space-y-2.5">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2.5 text-sm text-[rgb(var(--muted))]">
          {Icon ? <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${color}`} /> : <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500`} />}
          {item}
        </li>
      ))}
    </ul>
  );
}

export function ResourceList({ items }: { items: { name: string; url: string; description?: string }[] }) {
  if (!items?.length) return <EmptyState />;
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {items.map((r) => (
        <a
          key={r.name}
          href={r.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-start justify-between gap-2 rounded-xl border border-surface-border bg-surface-raised/40 p-4 transition-colors hover:border-brand-500/50"
        >
          <div>
            <p className="text-sm font-medium">{r.name}</p>
            {r.description && <p className="mt-1 text-xs text-[rgb(var(--muted))]">{r.description}</p>}
          </div>
          <ExternalLink className="h-4 w-4 shrink-0 text-[rgb(var(--muted))] transition-colors group-hover:text-brand-500" />
        </a>
      ))}
    </div>
  );
}

export function SelfIntroTabs({ s30, s1m, s2m }: { s30?: string; s1m?: string; s2m?: string }) {
  if (!s30 && !s1m && !s2m) return <EmptyState />;
  return (
    <Tabs defaultValue="30s">
      <TabsList>
        <TabsTrigger value="30s">30 sec</TabsTrigger>
        <TabsTrigger value="1m">1 min</TabsTrigger>
        <TabsTrigger value="2m">2 min</TabsTrigger>
      </TabsList>
      <TabsContent value="30s"><MarkdownRenderer content={s30 || 'Not available.'} /></TabsContent>
      <TabsContent value="1m"><MarkdownRenderer content={s1m || 'Not available.'} /></TabsContent>
      <TabsContent value="2m"><MarkdownRenderer content={s2m || 'Not available.'} /></TabsContent>
    </Tabs>
  );
}
