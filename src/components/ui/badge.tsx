import type * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { Slot } from 'radix-ui';

import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex w-fit max-w-full items-center gap-1 rounded-sm border border-transparent px-2 py-1 text-(length:--text-label)/(--text-label--line-height) font-medium wrap-anywhere outline-hidden focus-visible:ring-2 focus-visible:ring-ring [&:is(a)]:hover:underline [&>svg]:pointer-events-none [&>svg]:shrink-0 [&>svg:not([class*=size-])]:size-3',
  {
    variants: {
      variant: {
        neutral: 'bg-muted text-foreground',
        primary: 'bg-primary text-primary-foreground',
        success: 'bg-success-background text-success',
        warning: 'bg-warning-background text-warning',
        danger: 'bg-danger-background text-danger',
        info: 'bg-info-background text-info',
      },
    },
    defaultVariants: {
      variant: 'neutral',
    },
  },
);

function Badge({
  className,
  variant = 'neutral',
  asChild = false,
  ...props
}: React.ComponentProps<'span'> & VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : 'span';

  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Badge };
