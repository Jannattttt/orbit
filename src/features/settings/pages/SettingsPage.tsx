import { useState } from 'react';

import type { Theme } from '@/app/providers/theme/theme.types';

import { PageHeader } from '@/components/common/PageHeader';
import { Card, CardContent } from '@/components/ui/card';
import { useTheme } from '@/app/providers/theme/useTheme';

const themeOptions: ReadonlyArray<{ value: Theme; label: string }> = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'system', label: 'System Default' },
];

export function SettingsPage() {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const [saveFailed, setSaveFailed] = useState(false);
  const appearanceLabel = resolvedTheme === 'dark' ? 'Dark' : 'Light';

  return (
    <div className="space-y-6">
      <PageHeader title="Settings" description="Manage your personal and workspace preferences." />

      <section aria-labelledby="personal-preferences" className="max-w-md space-y-4 wrap-anywhere">
        <h2 id="personal-preferences" className="font-heading text-section-heading font-semibold">
          Personal Preferences
        </h2>

        <Card>
          <CardContent>
            <fieldset className="min-w-0">
              <legend className="mb-2 font-heading text-card-heading font-semibold">
                Appearance
              </legend>

              {themeOptions.map(({ value, label }) => (
                <label
                  key={value}
                  className="flex min-h-control-touch cursor-pointer items-center gap-2 rounded-md px-3 py-2 hover:bg-muted"
                >
                  <input
                    type="radio"
                    name="orbit-appearance"
                    value={value}
                    checked={theme === value}
                    onChange={() => setSaveFailed(!setTheme(value).success)}
                    className="size-4 shrink-0 accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  />
                  {label}
                </label>
              ))}
            </fieldset>

            <div className="mt-2 space-y-1 text-body">
              <p className="text-muted-foreground">Active appearance is {appearanceLabel}.</p>
              <div className="sr-only" role="status">
                {theme === 'system' ? `System appearance is ${appearanceLabel}.` : ''}
              </div>
              <div role="status" className="text-destructive">
                {saveFailed
                  ? 'Orbit couldn’t save your preference. This selection applies for the current session.'
                  : ''}
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
