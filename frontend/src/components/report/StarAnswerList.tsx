import { StarAnswer } from '@/types';
import { EmptyState } from './QAAccordionList';

const parts: { key: keyof StarAnswer; label: string; color: string }[] = [
  { key: 'situation', label: 'Situation', color: 'text-brand-500' },
  { key: 'task', label: 'Task', color: 'text-accent-violet' },
  { key: 'action', label: 'Action', color: 'text-accent-amber' },
  { key: 'result', label: 'Result', color: 'text-accent-teal' },
];

export function StarAnswerList({ items }: { items: StarAnswer[] }) {
  if (!items?.length) return <EmptyState />;

  return (
    <div className="space-y-5">
      {items.map((item, i) => (
        <div key={i} className="rounded-xl border border-surface-border bg-surface-raised/40 p-5">
          <p className="mb-4 font-medium">{item.question}</p>
          <div className="grid gap-3 sm:grid-cols-2">
            {parts.map((p) => (
              <div key={p.key} className="rounded-lg bg-surface/60 p-3">
                <p className={`mb-1 text-xs font-semibold uppercase tracking-wide ${p.color}`}>{p.label}</p>
                <p className="text-sm text-[rgb(var(--muted))]">{item[p.key]}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
