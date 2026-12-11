import { NavLink, Navigate, Route, Routes } from 'react-router';
import { LayoutDashboard, FolderKanban, Settings as SettingsIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useState } from 'react';
import { Plus } from 'lucide-react';

function Dashboard() {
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

function Projects() {
  return <h1 className="text-3xl font-bold">Projects</h1>;
}

function Settings() {
  return <h1 className="text-3xl font-bold">Settings</h1>;
}

function NotFound() {
  return <h1 className="text-3xl font-bold">404 — Page not found</h1>;
}

function App() {
  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <h1 className="mb-6 text-4xl font-bold text-violet-700">Orbit</h1>

      <nav className="mb-8 flex flex-wrap gap-4">
        <NavLink to="/workspace/overview" className="flex items-center gap-2">
          <LayoutDashboard size={20} aria-hidden="true" />
          Dashboard
        </NavLink>

        <NavLink to="/workspace/projects" className="flex items-center gap-2">
          <FolderKanban size={20} aria-hidden="true" />
          Projects
        </NavLink>

        <NavLink to="/workspace/settings" className="flex items-center gap-2">
          <SettingsIcon size={20} aria-hidden="true" />
          Settings
        </NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Navigate to="/workspace/overview" replace />} />

        <Route path="/workspace/overview" element={<Dashboard />} />

        <Route path="/workspace/projects" element={<Projects />} />

        <Route path="/workspace/settings" element={<Settings />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
  );
}

export default App;
