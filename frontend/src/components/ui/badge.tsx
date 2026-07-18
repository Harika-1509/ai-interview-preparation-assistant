import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors',
  {
    variants: {
      variant: {
        default: 'border-transparent bg-brand-gradient text-white',
        secondary: 'border-surface-border bg-surface-raised text-[rgb(var(--fg))]',
        outline: 'border-surface-border text-[rgb(var(--fg))] bg-transparent',
        success: 'border-transparent bg-accent-teal/15 text-accent-teal',
        warning: 'border-transparent bg-accent-amber/15 text-accent-amber',
        danger: 'border-transparent bg-accent-rose/15 text-accent-rose',
        violet: 'border-transparent bg-accent-violet/15 text-accent-violet',
      },
    },
    defaultVariants: { variant: 'default' },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
