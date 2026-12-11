import type { ReactNode } from 'react';

interface EmptyStateProps {
  title: string;
  headingLevel?: 1 | 2;
  description?: string;
  icon?: ReactNode;
  action?: ReactNode;
}

export function EmptyState({
  title,
  headingLevel = 2,
  description,
  icon,
  action,
}: EmptyStateProps) {
  const Heading = headingLevel === 1 ? 'h1' : 'h2';

  return (
    <div className="flex min-w-0 max-w-full flex-col items-center justify-center gap-4 rounded-lg border border-dashed p-6 text-center wrap-anywhere md:p-8">
      {icon && (
        <div className="rounded-full bg-muted p-4 text-muted-foreground" aria-hidden="true">
          {icon}
        </div>
      )}

      <div className="max-w-full space-y-1">
        <Heading className="font-heading text-section-heading font-semibold">{title}</Heading>

        {description && <p className="max-w-sm text-body text-muted-foreground">{description}</p>}
      </div>

      {action && <div className="max-w-full">{action}</div>}
    </div>
  );
}
