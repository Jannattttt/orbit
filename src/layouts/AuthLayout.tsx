import { Outlet } from 'react-router';

import { APP_CONFIG } from '@/app/config/app.config';

export function AuthLayout() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background p-4 wrap-anywhere md:p-6">
      <header className="text-center">
        <div className="font-heading text-display font-bold">{APP_CONFIG.name}</div>

        <p className="mt-2 text-body text-muted-foreground">{APP_CONFIG.tagline}</p>
      </header>

      <main id="main-content" tabIndex={-1} className="w-full max-w-md">
        <Outlet />
      </main>
    </div>
  );
}
