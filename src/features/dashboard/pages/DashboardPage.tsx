import { useState } from 'react';
import { Plus } from 'lucide-react';

import { PageHeader } from '@/components/common/PageHeader';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

export function DashboardPage() {
  const [projectName, setProjectName] = useState('');

  return (
    <section className="space-y-6">
      <PageHeader title="Dashboard" />

      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>
            <h2>Create Project</h2>
          </CardTitle>
          <CardDescription>Organize your team's next project.</CardDescription>
        </CardHeader>

        <CardContent>
          <div className="space-y-4">
            <div className="grid gap-2">
              <label htmlFor="project-name" className="text-label font-medium">
                Project name
              </label>

              <Input
                id="project-name"
                placeholder="Enter project name"
                value={projectName}
                onChange={(event) => setProjectName(event.target.value)}
              />
            </div>

            <Button
              className="w-full"
              disabled={!projectName.trim()}
              onClick={() => alert(`Test project: ${projectName}`)}
            >
              <Plus aria-hidden="true" className="size-4" strokeWidth={1.75} />
              Create Project
            </Button>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
