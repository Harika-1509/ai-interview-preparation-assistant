'use client';
import { useState } from 'react';
import { CheckSquare, Square } from 'lucide-react';
import { ChecklistGroup } from '@/types';
import { EmptyState } from './QAAccordionList';

export function Checklist({ groups }: { groups: ChecklistGroup[] }) {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  if (!groups?.length) return <EmptyState />;

  const toggle = (key: string) => setChecked((prev) => ({ ...prev, [key]: !prev[key] }));

  const totalItems = groups.reduce((sum, g) => sum + g.items.length, 0);
  const checkedCount = Object.values(checked).filter(Boolean).length;

  return (
    <div>
      <p className="mb-4 text-xs text-[rgb(var(--muted))]">
        {checkedCount} / {totalItems} completed
      </p>
      <div className="space-y-6">
        {groups.map((group, gi) => (
          <div key={gi}>
            <p className="mb-2 text-sm font-semibold text-brand-500">{group.group}</p>
            <div className="space-y-2">
              {group.items.map((item, ii) => {
                const key = `${gi}-${ii}`;
                const isChecked = !!checked[key];
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => toggle(key)}
                    className="flex w-full items-start gap-3 rounded-lg px-2 py-1.5 text-left text-sm transition-colors hover:bg-white/5"
                  >
                    {isChecked ? (
                      <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-accent-teal" />
                    ) : (
                      <Square className="mt-0.5 h-4 w-4 shrink-0 text-[rgb(var(--muted))]" />
                    )}
                    <span className={isChecked ? 'text-[rgb(var(--muted))] line-through' : ''}>{item}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
