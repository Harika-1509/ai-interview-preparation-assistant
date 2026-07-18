'use client';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { cn } from '@/lib/utils';

export function MarkdownRenderer({ content, className }: { content: string; className?: string }) {
  return (
    <div className={cn('prose prose-sm max-w-none prose-invert prose-p:text-[rgb(var(--muted))] prose-headings:font-display prose-strong:text-[rgb(var(--fg))] prose-li:text-[rgb(var(--muted))]', className)}>
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
    </div>
  );
}
