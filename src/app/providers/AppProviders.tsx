import type { ReactNode } from 'react';
import { BrowserRouter } from 'react-router';

import { ThemeProvider } from './theme/ThemeProvider';

interface AppProvidersProps {
  children: ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <ThemeProvider>
      <BrowserRouter>{children}</BrowserRouter>
    </ThemeProvider>
  );
}
