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
      <header className="border-b p-4 md:p-6">
        <div className="mb-6 font-heading text-page-title font-semibold">{APP_CONFIG.name}</div>

        <nav aria-label="Workspace navigation" className="flex flex-wrap gap-2">
          {navigationItems.map(({ label, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) =>
                `flex min-w-0 max-w-full items-center gap-2 rounded-md px-3 py-2 text-body wrap-anywhere underline-offset-4 motion-safe:transition-colors motion-safe:duration-100 motion-safe:ease-out pointer-coarse:min-h-control-touch ${
                  isActive
                    ? 'bg-accent font-medium text-accent-foreground underline'
                    : 'text-muted-foreground hover:bg-muted'
                }`
              }
            >
              <Icon aria-hidden="true" className="size-5 shrink-0" strokeWidth={1.75} />
              <span className="min-w-0">{label}</span>
            </NavLink>
          ))}
        </nav>
      </header>

      <main id="main-content" tabIndex={-1} className="min-w-0 p-4 md:p-6">
        <Outlet />
      </main>
    </div>
  );
}
