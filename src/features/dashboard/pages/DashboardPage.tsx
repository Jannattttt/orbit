import { useState } from 'react';
import { Plus } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

export function DashboardPage() {
  const [projectName, setProjectName] = useState('');

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Create Project</CardTitle>
        <CardDescription>Organize your team's next project.</CardDescription>
      </CardHeader>

      <CardContent>
        <div className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="project-name" className="text-sm font-medium">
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
            <Plus size={16} aria-hidden="true" />
            Create Project
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
