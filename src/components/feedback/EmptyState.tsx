import type { ReactNode } from 'react';

interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: ReactNode;
  action?: ReactNode;
}

export function EmptyState({ title, description, icon, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 rounded-lg border border-dashed p-8 text-center">
      {icon && (
        <div className="rounded-full bg-muted p-4 text-muted-foreground" aria-hidden="true">
          {icon}
        </div>
      )}

      <div className="space-y-1">
        <h2 className="text-lg font-semibold">{title}</h2>

        {description && <p className="max-w-sm text-sm text-muted-foreground">{description}</p>}
      </div>

      {action && <div>{action}</div>}
    </div>
  );
}
