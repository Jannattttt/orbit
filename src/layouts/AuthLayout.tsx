import { Outlet } from 'react-router';

import { APP_CONFIG } from '@/app/config/app.config';

export function AuthLayout() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background p-6">
      <header className="text-center">
        <div className="text-3xl font-bold">{APP_CONFIG.name}</div>

        <p className="mt-2 text-sm text-muted-foreground">{APP_CONFIG.tagline}</p>
      </header>

      <div className="w-full max-w-md">
        <Outlet />
      </div>
    </main>
  );
}
