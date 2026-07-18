import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { MarkdownRenderer } from './MarkdownRenderer';
import { QAItem } from '@/types';

const difficultyVariant: Record<string, 'success' | 'warning' | 'danger'> = {
  Easy: 'success',
  Medium: 'warning',
  Hard: 'danger',
};

export function QAAccordionList({ items }: { items: QAItem[] }) {
  if (!items?.length) return <EmptyState />;

  return (
    <Accordion type="single" collapsible className="w-full">
      {items.map((item, i) => (
        <AccordionItem key={i} value={`item-${i}`}>
          <AccordionTrigger>
            <span className="flex flex-1 items-center gap-3 pr-3 text-left">
              <span>{item.question}</span>
              {item.difficulty && (
                <Badge variant={difficultyVariant[item.difficulty] || 'secondary'} className="shrink-0">
                  {item.difficulty}
                </Badge>
              )}
            </span>
          </AccordionTrigger>
          {item.answer && (
            <AccordionContent>
              <MarkdownRenderer content={item.answer} />
            </AccordionContent>
          )}
        </AccordionItem>
      ))}
    </Accordion>
  );
}

export function EmptyState() {
  return <p className="text-sm text-[rgb(var(--muted))]">No data available for this section yet.</p>;
}
