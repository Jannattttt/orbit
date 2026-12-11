import { Link } from 'react-router';
import { FileQuestion } from 'lucide-react';

import { EmptyState } from '@/components/feedback/EmptyState';

export function NotFoundPage() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="flex min-h-screen items-center justify-center p-4 md:p-6"
    >
      <EmptyState
        icon={<FileQuestion className="size-10" strokeWidth={1.75} />}
        title="404 — Page not found"
        headingLevel={1}
        description="The page you are looking for does not exist."
        action={
          <Link
            to="/"
            className="inline-flex min-h-control-compact max-w-full items-center text-body font-medium underline underline-offset-4 pointer-coarse:min-h-control-touch"
          >
            Return to Orbit
          </Link>
        }
      />
    </main>
  );
}
