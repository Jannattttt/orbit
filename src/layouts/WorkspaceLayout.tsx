import { NavLink, Outlet } from 'react-router';
import {
  LayoutDashboard,
  ListChecks,
  FolderKanban,
  Layers,
  ListTodo,
  Users,
  Settings,
} from 'lucide-react';

import { APP_CONFIG } from '@/app/config/app.config';

const navigationItems = [
  {
    label: 'Dashboard',
    path: '/workspace/overview',
    icon: LayoutDashboard,
  },
  {
    label: 'My Issues',
    path: '/workspace/my-issues',
    icon: ListChecks,
  },
  {
    label: 'Projects',
    path: '/workspace/projects',
    icon: FolderKanban,
  },
  {
    label: 'All Issues',
    path: '/workspace/issues',
    icon: Layers,
  },
  {
    label: 'Backlog',
    path: '/workspace/backlog',
    icon: ListTodo,
  },
  {
    label: 'Teams',
    path: '/workspace/teams',
    icon: Users,
  },
  {
    label: 'Settings',
    path: '/workspace/settings',
    icon: Settings,
  },
];

export function WorkspaceLayout() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b p-6">
        <div className="mb-6 text-2xl font-bold">{APP_CONFIG.name}</div>

        <nav aria-label="Workspace navigation" className="flex flex-wrap gap-2">
          {navigationItems.map(({ label, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) =>
                `flex items-center gap-2 rounded-md px-3 py-2 text-sm ${
                  isActive
                    ? 'bg-accent font-medium text-accent-foreground'
                    : 'text-muted-foreground hover:bg-muted'
                }`
              }
            >
              <Icon size={18} aria-hidden="true" />
              {label}
            </NavLink>
          ))}
        </nav>
      </header>

      <main className="p-6">
        <Outlet />
      </main>
    </div>
  );
}
