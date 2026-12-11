import type * as React from 'react';

import { cn } from '@/lib/utils';

import { fieldStyles } from './field-styles';

function Input({ className, type, ...props }: React.ComponentProps<'input'>) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        fieldStyles,
        'min-h-(--spacing-control-default) w-full py-1 file:inline-flex file:min-h-6 file:border-0 file:bg-transparent file:text-(length:--text-body)/(--text-body--line-height) file:font-medium file:text-foreground placeholder:text-muted-foreground not-disabled:[&[readonly]]:bg-muted/50 pointer-coarse:min-h-(--spacing-control-touch)',
        className,
      )}
      {...props}
    />
  );
}

export { Input };
