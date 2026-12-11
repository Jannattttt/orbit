import { useState } from 'react';
import {
  Archive,
  ArrowDownUp,
  Check,
  CircleAlert,
  CircleCheck,
  Ellipsis,
  FolderKanban,
  Info,
  Layers,
  LayoutDashboard,
  ListChecks,
  ListFilter,
  ListTodo,
  LogOut,
  Pencil,
  Pin,
  Plus,
  Search,
  Settings,
  Trash2,
  TriangleAlert,
  Users,
} from 'lucide-react';

import { Button } from '@/components/ui/button';

const sizes = [
  { role: 'Extra small', utility: 'size-3', size: '12px', stroke: 2 },
  { role: 'Inline action', utility: 'size-4', size: '16px', stroke: 1.75 },
  { role: 'Navigation', utility: 'size-5', size: '20px', stroke: 1.75 },
  { role: 'Prominent action', utility: 'size-6', size: '24px', stroke: 1.75 },
  { role: 'Feedback', utility: 'size-8', size: '32px', stroke: 1.75 },
  { role: 'Illustrative', utility: 'size-10', size: '40px', stroke: 1.75 },
];

const iconGroups = [
  {
    title: 'Navigation',
    icons: [
      { label: 'Overview', name: 'LayoutDashboard', Icon: LayoutDashboard },
      { label: 'My Issues', name: 'ListChecks', Icon: ListChecks },
      { label: 'Projects', name: 'FolderKanban', Icon: FolderKanban },
      { label: 'All Issues', name: 'Layers', Icon: Layers },
      { label: 'Backlog', name: 'ListTodo', Icon: ListTodo },
      { label: 'Teams', name: 'Users', Icon: Users },
      { label: 'Settings', name: 'Settings', Icon: Settings },
    ],
  },
  {
    title: 'Common actions',
    icons: [
      { label: 'Create', name: 'Plus', Icon: Plus },
      { label: 'Search', name: 'Search', Icon: Search },
      { label: 'Filter', name: 'ListFilter', Icon: ListFilter },
      { label: 'Sort', name: 'ArrowDownUp', Icon: ArrowDownUp },
      { label: 'Edit', name: 'Pencil', Icon: Pencil },
      { label: 'Delete', name: 'Trash2', Icon: Trash2 },
      { label: 'More actions', name: 'Ellipsis', Icon: Ellipsis },
      { label: 'Archive', name: 'Archive', Icon: Archive },
      { label: 'Pin', name: 'Pin', Icon: Pin },
      { label: 'Sign out', name: 'LogOut', Icon: LogOut },
    ],
  },
];

const feedbackIcons = [
  {
    label: 'Success',
    name: 'CircleCheck',
    Icon: CircleCheck,
    appearance: 'bg-success-background text-success',
  },
  {
    label: 'Warning',
    name: 'TriangleAlert',
    Icon: TriangleAlert,
    appearance: 'bg-warning-background text-warning',
  },
  {
    label: 'Danger',
    name: 'CircleAlert',
    Icon: CircleAlert,
    appearance: 'bg-danger-background text-danger',
  },
  { label: 'Information', name: 'Info', Icon: Info, appearance: 'bg-info-background text-info' },
];

export function IconographyShowcase() {
  const [iconPreview, setIconPreview] = useState('Choose an icon to preview it.');

  return (
    <section
      id="iconography"
      aria-labelledby="iconography-heading"
      tabIndex={-1}
      className="space-y-4"
    >
      <h2 id="iconography-heading" className="font-heading text-section-heading font-semibold">
        Iconography
      </h2>

      <div className="space-y-4 rounded-lg border border-border bg-card p-4 text-card-foreground">
        <h3 className="font-heading text-card-heading font-semibold">Size and stroke</h3>
        <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {sizes.map(({ role, size, utility, stroke }) => (
            <li key={utility} className="min-w-0 space-y-1 rounded-md border border-border p-2">
              <div className="flex min-h-control-touch items-center">
                <Plus aria-hidden="true" className={utility} strokeWidth={stroke} />
              </div>
              <p className="text-label font-medium">{role}</p>
              <code className="block font-mono text-caption text-muted-foreground">
                {utility} · {size}
              </code>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-4 text-label">
          <span className="inline-flex items-center gap-2">
            <Check aria-hidden="true" className="size-4 shrink-0" strokeWidth={1.75} />
            Standard stroke · 1.75
          </span>
          <span className="inline-flex items-center gap-2">
            <Check aria-hidden="true" className="size-4 shrink-0" strokeWidth={2} />
            Small control indicator · 2
          </span>
        </div>
      </div>

      {iconGroups.map(({ title, icons }) => (
        <div
          key={title}
          className="space-y-3 rounded-lg border border-border bg-card p-4 text-card-foreground"
        >
          <h3 className="font-heading text-card-heading font-semibold">{title}</h3>
          <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,9rem),1fr))] gap-2">
            {icons.map(({ label, name, Icon }) => (
              <li
                key={name}
                className="flex min-w-0 items-start gap-2 rounded-md border border-border p-2"
              >
                <Icon
                  aria-hidden="true"
                  className="size-5 shrink-0 text-muted-foreground"
                  strokeWidth={1.75}
                />
                <div className="min-w-0 wrap-anywhere">
                  <p className="text-label font-medium">{label}</p>
                  <code className="block font-mono text-caption text-muted-foreground">{name}</code>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ))}

      <div className="space-y-3 rounded-lg border border-border bg-card p-4 text-card-foreground">
        <h3 className="font-heading text-card-heading font-semibold">Feedback icons</h3>
        <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {feedbackIcons.map(({ label, name, Icon, appearance }) => (
            <li key={name} className={`${appearance} min-w-0 space-y-1 rounded-md p-3`}>
              <Icon aria-hidden="true" className="size-8" strokeWidth={1.75} />
              <p className="text-label font-medium">{label}</p>
              <code className="block font-mono text-caption">{name}</code>
            </li>
          ))}
        </ul>
      </div>

      <div className="space-y-2 rounded-lg border border-border bg-card p-4 text-card-foreground">
        <h3 className="font-heading text-card-heading font-semibold">
          Labelled icon-only controls
        </h3>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            size="icon"
            aria-label="Preview search icon"
            onClick={() => setIconPreview('Search icon preview selected.')}
          >
            <Search aria-hidden="true" strokeWidth={1.75} />
          </Button>
          <Button
            variant="outline"
            size="icon"
            aria-label="Preview filter icon"
            onClick={() => setIconPreview('Filter icon preview selected.')}
          >
            <ListFilter aria-hidden="true" strokeWidth={1.75} />
          </Button>
        </div>
        <p role="status" className="text-body text-muted-foreground">
          {iconPreview}
        </p>
      </div>
    </section>
  );
}
