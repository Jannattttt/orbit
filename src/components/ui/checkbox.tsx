import { CheckIcon, MinusIcon } from 'lucide-react';
import { Checkbox as CheckboxPrimitive } from 'radix-ui';
import type * as React from 'react';

import { cn } from '@/lib/utils';

function Checkbox({ className, ...props }: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        'peer group/checkbox inline-grid size-(--spacing-control-compact) shrink-0 place-items-center rounded-md text-primary-foreground outline-hidden before:col-start-1 before:row-start-1 before:size-4 before:rounded-md before:border before:border-primary before:bg-primary motion-safe:before:transition-colors motion-safe:before:duration-100 motion-safe:before:ease-out data-[state=unchecked]:before:border-input data-[state=unchecked]:before:bg-background enabled:data-[state=unchecked]:not-aria-invalid:hover:before:border-ring enabled:data-[state=unchecked]:active:before:bg-accent focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:before:border-destructive aria-invalid:data-[state=unchecked]:before:border-destructive aria-invalid:focus-visible:ring-destructive pointer-coarse:size-(--spacing-control-touch)',
        className,
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="pointer-events-none col-start-1 row-start-1 grid place-items-center"
      >
        <CheckIcon
          aria-hidden="true"
          strokeWidth={2}
          className="size-3 group-data-[state=indeterminate]/checkbox:hidden"
        />
        <MinusIcon
          aria-hidden="true"
          strokeWidth={2}
          className="hidden size-3 group-data-[state=indeterminate]/checkbox:block"
        />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}

export { Checkbox };
