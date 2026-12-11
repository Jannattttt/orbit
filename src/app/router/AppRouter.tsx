import { Navigate, Route, Routes } from 'react-router';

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

export function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/workspace/overview" replace />} />

      <Route element={<AuthLayout />}>
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
      </Route>

      <Route path="workspace" element={<WorkspaceLayout />}>
        <Route index element={<Navigate to="overview" replace />} />

        <Route path="overview" element={<DashboardPage />} />
        <Route path="my-issues" element={<MyIssuesPage />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="issues" element={<AllIssuesPage />} />
        <Route path="backlog" element={<BacklogPage />} />
        <Route path="teams" element={<TeamsPage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
