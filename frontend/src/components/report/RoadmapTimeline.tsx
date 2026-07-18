import { RoadmapDay } from '@/types';
import { EmptyState } from './QAAccordionList';

export function RoadmapTimeline({ days }: { days: RoadmapDay[] }) {
  if (!days?.length) return <EmptyState />;

  return (
    <ol className="relative space-y-6 border-l border-surface-border pl-6">
      {days.map((d, i) => (
        <li key={i} className="relative">
          <span className="absolute -left-[31px] flex h-4 w-4 items-center justify-center rounded-full bg-brand-gradient shadow-glow ring-4 ring-[rgb(var(--bg))]" />
          <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-brand-500">Day {d.day}</p>
          <p className="mb-2 font-medium">{d.focus}</p>
          <ul className="space-y-1">
            {d.tasks?.map((t, j) => (
              <li key={j} className="flex items-start gap-2 text-sm text-[rgb(var(--muted))]">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[rgb(var(--muted))]" />
                {t}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
