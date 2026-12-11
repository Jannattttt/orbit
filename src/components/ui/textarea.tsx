import type * as React from 'react';

import { cn } from '@/lib/utils';

import { fieldStyles } from './field-styles';

function Textarea({ className, ...props }: React.ComponentProps<'textarea'>) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        fieldStyles,
        'block min-h-16 w-full resize-y py-2 placeholder:text-muted-foreground not-disabled:[&[readonly]]:bg-muted/50',
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };
