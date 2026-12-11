import { Link } from 'react-router';

import { APP_CONFIG } from '@/app/config/app.config';

import orbitLogo from '@/assets/orbit-logo.png';
import { useTheme } from '@/app/providers/theme/useTheme';
import { PageHeader } from '@/components/common/PageHeader';
import { Button } from '@/components/ui/button';

import { ComponentsShowcase } from './components/ComponentsShowcase';
import { FoundationsShowcase } from './components/FoundationsShowcase';
import { IconographyShowcase } from './components/IconographyShowcase';
import { InteractionShowcase } from './components/InteractionShowcase';
import './showcase.css';

const sectionLinks = [
  { id: 'foundations', label: 'Foundations' },
  { id: 'components', label: 'Components' },
  { id: 'iconography', label: 'Iconography' },
  { id: 'interaction', label: 'Interaction and motion' },
];

export function DesignSystemPage() {
  const { resolvedTheme } = useTheme();

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-6 wrap-anywhere md:px-6 md:py-8">
      <div className="space-y-4">
        <div className="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-2">
          <img
            alt={APP_CONFIG.name}
            src={orbitLogo}
            width={1200}
            height={1200}
            className="h-16 w-48 max-w-full rounded-md border border-border bg-card object-cover"
          />
          <p className="text-body text-muted-foreground">{APP_CONFIG.tagline}</p>
        </div>

        <PageHeader
          title="Design system"
          description={`Development reference · ${resolvedTheme === 'dark' ? 'Dark' : 'Light'} appearance`}
          actions={
            <Button asChild variant="outline">
              <Link to="/workspace/settings">Appearance settings</Link>
            </Button>
          }
        />

        <nav aria-label="Design system sections" className="border-b border-border pb-4">
          <ul className="flex flex-wrap gap-x-4 gap-y-2">
            {sectionLinks.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="inline-flex min-h-control-compact items-center text-body font-medium text-primary underline underline-offset-4 pointer-coarse:min-h-control-touch"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <FoundationsShowcase />
      <ComponentsShowcase />
      <IconographyShowcase />
      <InteractionShowcase />
    </div>
  );
}
