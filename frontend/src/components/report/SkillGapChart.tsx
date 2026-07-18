'use client';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from 'recharts';
import { SkillGapItem } from '@/types';
import { EmptyState } from './QAAccordionList';
import { Badge } from '@/components/ui/badge';

const priorityColor: Record<string, string> = { High: '#FB7185', Medium: '#F5B942', Low: '#2DD4BF' };

export function SkillGapChart({ items }: { items: SkillGapItem[] }) {
  if (!items?.length) return <EmptyState />;

  return (
    <div>
      <div className="h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={items} layout="vertical" margin={{ left: 10, right: 20 }}>
            <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="rgba(148,153,175,0.15)" />
            <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11, fill: 'rgb(148,153,175)' }} />
            <YAxis type="category" dataKey="skill" width={100} tick={{ fontSize: 12, fill: 'rgb(148,153,175)' }} />
            <Tooltip
              contentStyle={{ background: '#171A24', border: '1px solid #242836', borderRadius: 12, fontSize: 12 }}
            />
            <Bar dataKey="requiredLevel" fill="rgba(148,153,175,0.2)" radius={[0, 6, 6, 0]} barSize={10} />
            <Bar dataKey="currentLevel" radius={[0, 6, 6, 0]} barSize={10}>
              {items.map((item, i) => (
                <Cell key={i} fill={priorityColor[item.priority] || '#6C63FF'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {items.map((item) => (
          <Badge
            key={item.skill}
            variant={item.priority === 'High' ? 'danger' : item.priority === 'Medium' ? 'warning' : 'success'}
          >
            {item.skill} · {item.priority} priority
          </Badge>
        ))}
      </div>
    </div>
  );
}
