import { Link } from 'react-router';
import { FileQuestion } from 'lucide-react';

import { EmptyState } from '@/components/feedback/EmptyState';

export function NotFoundPage() {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <EmptyState
        icon={<FileQuestion size={40} />}
        title="404 — Page not found"
        description="The page you are looking for does not exist."
        action={
          <Link to="/" className="text-sm font-medium underline">
            Return to Orbit
          </Link>
        }
      />
    </main>
  );
}
