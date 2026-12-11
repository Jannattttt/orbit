import { lazy, Suspense, useEffect, useRef } from 'react';
import { matchPath, Navigate, Route, Routes, useLocation } from 'react-router';

import { APP_CONFIG } from '@/app/config/app.config';

import { AuthLayout } from '@/layouts/AuthLayout';
import { WorkspaceLayout } from '@/layouts/WorkspaceLayout';

import { LoginPage } from '@/features/auth/pages/LoginPage';
import { RegisterPage } from '@/features/auth/pages/RegisterPage';
import { DashboardPage } from '@/features/dashboard/pages/DashboardPage';
import { ProjectsPage } from '@/features/projects/pages/ProjectsPage';
import { MyIssuesPage } from '@/features/my-issues/pages/MyIssuesPage';
import { AllIssuesPage } from '@/features/issues/pages/AllIssuesPage';
import { BacklogPage } from '@/features/backlog/pages/BacklogPage';
import { TeamsPage } from '@/features/teams/pages/TeamsPage';
import { SettingsPage } from '@/features/settings/pages/SettingsPage';

import { NotFoundPage } from './NotFoundPage';

const mainContentId = 'main-content';

const authPages = [
  { path: 'login', title: 'Login', Page: LoginPage },
  { path: 'register', title: 'Register', Page: RegisterPage },
];

const workspacePages = [
  { path: 'overview', title: 'Dashboard', Page: DashboardPage },
  { path: 'my-issues', title: 'My Issues', Page: MyIssuesPage },
  { path: 'projects', title: 'Projects', Page: ProjectsPage },
  { path: 'issues', title: 'All Issues', Page: AllIssuesPage },
  { path: 'backlog', title: 'Backlog', Page: BacklogPage },
  { path: 'teams', title: 'Teams', Page: TeamsPage },
  { path: 'settings', title: 'Settings', Page: SettingsPage },
];

const designSystemRoute = import.meta.env.DEV
  ? {
      path: '/dev/design-system',
      title: 'Design system',
      Page: lazy(() =>
        import('@/dev/design-system/DesignSystemPage').then(({ DesignSystemPage }) => ({
          default: DesignSystemPage,
        })),
      ),
    }
  : null;

export function AppRouter() {
  const { pathname } = useLocation();
  const previousPage = useRef<string | null>(null);
  const page =
    authPages.find(({ path }) => matchPath(`/${path}`, pathname)) ??
    workspacePages.find(({ path }) => matchPath(`/workspace/${path}`, pathname)) ??
    (designSystemRoute && matchPath(designSystemRoute.path, pathname) ? designSystemRoute : null);
  const isRedirect = matchPath('/', pathname) || matchPath('/workspace', pathname);
  const pageTitle = page?.title ?? (isRedirect ? null : 'Page not found');

  useEffect(() => {
    if (!pageTitle) return;

    document.title = `${pageTitle} | ${APP_CONFIG.name}`;

    if (previousPage.current !== null && previousPage.current !== pathname) {
      const main = document.getElementById(mainContentId);

      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      main?.focus();
    }

    previousPage.current = pathname;
  }, [pageTitle, pathname]);

  return (
    <>
      <a
        href={`#${mainContentId}`}
        className="sr-only rounded-md bg-primary px-4 py-2 text-primary-foreground focus-visible:not-sr-only focus-visible:fixed focus-visible:inset-s-4 focus-visible:top-4 focus-visible:z-50 focus-visible:max-w-[calc(100%-2rem)] focus-visible:wrap-anywhere focus-visible:whitespace-normal"
        onClick={(event) => {
          const main = document.getElementById(mainContentId);
          if (!main) return;

          event.preventDefault();
          main.focus({ preventScroll: true });
          main.scrollIntoView({ block: 'start', behavior: 'instant' });
        }}
      >
        Skip to main content
      </a>

      <Routes>
        <Route path="/" element={<Navigate to="/workspace/overview" replace />} />

        <Route element={<AuthLayout />}>
          {authPages.map(({ path, Page }) => (
            <Route key={path} path={path} element={<Page />} />
          ))}
        </Route>

        <Route path="workspace" element={<WorkspaceLayout />}>
          <Route index element={<Navigate to="overview" replace />} />

          {workspacePages.map(({ path, Page }) => (
            <Route key={path} path={path} element={<Page />} />
          ))}
        </Route>

        {designSystemRoute && (
          <Route
            path={designSystemRoute.path}
            element={
              <main id={mainContentId} tabIndex={-1}>
                <Suspense
                  fallback={
                    <p role="status" className="p-4">
                      Loading design system…
                    </p>
                  }
                >
                  <designSystemRoute.Page />
                </Suspense>
              </main>
            }
          />
        )}

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}
