import { FolderOpen, Plus } from 'lucide-react';

import { PageHeader } from '@/components/common/PageHeader';
import { EmptyState } from '@/components/feedback/EmptyState';
import { Button } from '@/components/ui/button';

export function ProjectsPage() {
  return (
    <section className="space-y-6">
      <PageHeader
        title="Projects"
        description="Manage and track your workspace projects."
        actions={
          <Button onClick={() => alert('New project test')}>
            <Plus aria-hidden="true" className="size-4" strokeWidth={1.75} />
            New Project
          </Button>
        }
      />

      <EmptyState
        icon={<FolderOpen className="size-10" strokeWidth={1.75} />}
        title="No projects yet"
        description="Create your first project to start organizing your team's work."
        action={
          <Button variant="outline" onClick={() => alert('Create project test')}>
            <Plus aria-hidden="true" className="size-4" strokeWidth={1.75} />
            Create Project
          </Button>
        }
      />
    </section>
  );
}
