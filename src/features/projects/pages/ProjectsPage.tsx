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
            <Plus size={16} aria-hidden="true" />
            New Project
          </Button>
        }
      />

      <EmptyState
        icon={<FolderOpen size={32} />}
        title="No projects yet"
        description="Create your first project to start organizing your team's work."
        action={
          <Button variant="outline" onClick={() => alert('Create project test')}>
            <Plus size={16} aria-hidden="true" />
            Create Project
          </Button>
        }
      />
    </section>
  );
}
