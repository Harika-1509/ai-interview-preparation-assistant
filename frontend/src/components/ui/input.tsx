import * as React from 'react';
import { cn } from '@/lib/utils';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, error, ...props }, ref) => (
    <input
      type={type}
      ref={ref}
      className={cn(
        'flex h-11 w-full rounded-xl border bg-surface/60 px-4 text-sm placeholder:text-[rgb(var(--muted))]',
        'border-surface-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60',
        'disabled:cursor-not-allowed disabled:opacity-50 transition-colors',
        error && 'border-accent-rose focus-visible:ring-accent-rose/60',
        className
      )}
      {...props}
    />
  )
);
Input.displayName = 'Input';

export { Input };
