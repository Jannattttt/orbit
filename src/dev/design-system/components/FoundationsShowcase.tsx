const colorGroups = [
  { title: 'Brand', samples: [['brand-lavender'], ['brand-purple'], ['brand-deep-purple']] },
  {
    title: 'Surfaces and text',
    samples: [
      ['background', 'foreground'],
      ['card', 'card-foreground'],
      ['popover', 'popover-foreground'],
      ['muted', 'muted-foreground'],
      ['sidebar', 'sidebar-foreground'],
    ],
  },
  {
    title: 'Actions and outlines',
    samples: [
      ['primary', 'primary-foreground'],
      ['primary-hover', 'primary-foreground'],
      ['secondary', 'secondary-foreground'],
      ['accent', 'accent-foreground'],
      ['destructive', 'destructive-foreground'],
      ['border'],
      ['input'],
      ['ring'],
    ],
  },
  {
    title: 'Status pairs',
    samples: [
      ['success-background', 'success'],
      ['warning-background', 'warning'],
      ['danger-background', 'danger'],
      ['info-background', 'info'],
    ],
  },
  {
    title: 'Chart colors (provisional)',
    samples: [['chart-1'], ['chart-2'], ['chart-3'], ['chart-4'], ['chart-5']],
  },
] as const;

const typography = [
  { role: 'Display', utility: 'text-display font-bold', typeface: 'font-heading' },
  { role: 'Page title', utility: 'text-page-title font-semibold', typeface: 'font-heading' },
  {
    role: 'Section heading',
    utility: 'text-section-heading font-semibold',
    typeface: 'font-heading',
  },
  { role: 'Card heading', utility: 'text-card-heading font-semibold', typeface: 'font-heading' },
  { role: 'Body', utility: 'text-body font-normal', typeface: 'font-sans' },
  { role: 'Body medium', utility: 'text-body font-medium', typeface: 'font-sans' },
  { role: 'Label', utility: 'text-label font-medium', typeface: 'font-sans' },
  { role: 'Caption', utility: 'text-caption font-normal', typeface: 'font-sans' },
];

const spacing = [
  ['w-1', '4px'],
  ['w-2', '8px'],
  ['w-3', '12px'],
  ['w-4', '16px'],
  ['w-5', '20px'],
  ['w-6', '24px'],
  ['w-8', '32px'],
  ['w-10', '40px'],
  ['w-12', '48px'],
  ['w-16', '64px'],
];

const dimensions = [
  { role: 'Compact control · 28px', utility: 'size-control-compact' },
  { role: 'Small control · 32px', utility: 'size-control-small' },
  { role: 'Default control · 36px', utility: 'size-control-default' },
  { role: 'Large control · 40px', utility: 'size-control-large' },
  { role: 'Touch control · 44px', utility: 'size-control-touch' },
  { role: 'Table row · 44px minimum', utility: 'min-h-table-row', width: 'w-16' },
  { role: 'Compact row · 36px minimum', utility: 'min-h-table-row-compact', width: 'w-16' },
  { role: 'Small avatar · 24px', utility: 'size-avatar-small', shape: 'rounded-full' },
  { role: 'Default avatar · 32px', utility: 'size-avatar-default', shape: 'rounded-full' },
  { role: 'Large avatar · 40px', utility: 'size-avatar-large', shape: 'rounded-full' },
  {
    role: 'Compact progress · 6px',
    utility: 'h-progress-compact',
    width: 'w-16',
    shape: 'rounded-full',
  },
  {
    role: 'Default progress · 8px',
    utility: 'h-progress-default',
    width: 'w-16',
    shape: 'rounded-full',
  },
];

const radii = [
  ['rounded-sm', '4px'],
  ['rounded-md', '6px'],
  ['rounded-lg', '8px'],
  ['rounded-xl', '12px'],
  ['rounded-full', 'Full'],
];

const elevations = [
  { utility: 'shadow-subtle', offsetAndBlur: '0 1px 2px', lightOpacity: '6%', darkOpacity: '20%' },
  {
    utility: 'shadow-floating',
    offsetAndBlur: '0 4px 12px',
    lightOpacity: '10%',
    darkOpacity: '28%',
  },
  {
    utility: 'shadow-overlay',
    offsetAndBlur: '0 12px 32px',
    lightOpacity: '14%',
    darkOpacity: '40%',
  },
];

export function FoundationsShowcase() {
  return (
    <section
      id="foundations"
      aria-labelledby="foundations-heading"
      tabIndex={-1}
      className="space-y-6"
    >
      <h2 id="foundations-heading" className="font-heading text-section-heading font-semibold">
        Foundations
      </h2>

      <div className="space-y-4 rounded-lg border border-border bg-card p-4 text-card-foreground md:p-6">
        <h3 className="font-heading text-card-heading font-semibold">Color tokens</h3>
        {colorGroups.map(({ title, samples }) => (
          <div key={title} className="space-y-2">
            <h4 className="text-body font-medium">{title}</h4>
            <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
              {samples.map(([fill, foreground]) => (
                <li key={fill} className="min-w-0 overflow-hidden rounded-md border border-border">
                  <div
                    aria-hidden="true"
                    className="flex min-h-12 items-center px-3 text-card-heading font-semibold"
                    style={{
                      backgroundColor: `var(--${fill})`,
                      color: foreground ? `var(--${foreground})` : undefined,
                    }}
                  >
                    {foreground && 'Aa'}
                  </div>
                  <div className="space-y-1 px-2 py-2 font-mono text-caption">
                    <code className="block">--{fill}</code>
                    {foreground && (
                      <code className="block text-muted-foreground">--{foreground}</code>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="space-y-3 rounded-lg border border-border bg-card p-4 text-card-foreground md:p-6">
        <h3 className="font-heading text-card-heading font-semibold">Typography</h3>
        <dl className="divide-y divide-border">
          {typography.map(({ role, utility, typeface }) => (
            <div key={role} className="grid gap-1 py-3 sm:grid-cols-2 sm:items-center sm:gap-4">
              <dt className="text-label font-medium">
                {role}
                <code className="block font-mono text-caption font-normal text-muted-foreground">
                  {utility}
                </code>
              </dt>
              <dd className={`${typeface} ${utility}`}>Keep your team in sync</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="grid min-w-0 gap-4 lg:grid-cols-2">
        <div className="space-y-3 rounded-lg border border-border bg-card p-4 text-card-foreground">
          <h3 className="font-heading text-card-heading font-semibold">Spacing</h3>
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {spacing.map(([utility, size]) => (
              <li key={utility} className="min-w-0 rounded-md border border-border p-2">
                <span
                  aria-hidden="true"
                  className={`${utility} mb-2 block h-2 max-w-full rounded-sm bg-primary`}
                />
                <span className="block text-label font-medium">{size}</span>
                <code className="font-mono text-caption text-muted-foreground">{utility}</code>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3 rounded-lg border border-border bg-card p-4 text-card-foreground">
          <h3 className="font-heading text-card-heading font-semibold">Component sizing</h3>
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {dimensions.map(({ role, utility, width = '', shape = 'rounded-md' }) => (
              <li key={utility} className="min-w-0 space-y-1 rounded-md border border-border p-2">
                <div aria-hidden="true" className="flex min-h-control-touch items-center">
                  <span
                    className={`${utility} ${width} ${shape} block max-w-full border border-input bg-accent`}
                  />
                </div>
                <p className="text-label font-medium">{role}</p>
                <code className="block font-mono text-caption text-muted-foreground">
                  {utility}
                </code>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3 rounded-lg border border-border bg-card p-4 text-card-foreground">
          <h3 className="font-heading text-card-heading font-semibold">Corner radii</h3>
          <ul className="flex flex-wrap gap-3">
            {radii.map(([utility, size]) => (
              <li key={utility} className="min-w-0 space-y-1">
                <div
                  aria-hidden="true"
                  className={`${utility} size-10 border border-input bg-accent`}
                />
                <p className="text-label font-medium">{size}</p>
                <code className="block font-mono text-caption text-muted-foreground">
                  {utility}
                </code>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3 rounded-lg border border-border bg-card p-4 text-card-foreground">
          <h3 className="font-heading text-card-heading font-semibold">Elevation</h3>
          <p className="text-body text-muted-foreground">
            Samples use the current appearance. Light shadows use the Orbit foreground RGB; dark
            shadows use black.
          </p>
          <ul className="grid gap-3 sm:grid-cols-3">
            {elevations.map(({ utility, offsetAndBlur, lightOpacity, darkOpacity }) => (
              <li key={utility} className="min-w-0 space-y-2 rounded-md bg-background p-3">
                <div
                  aria-hidden="true"
                  className={`${utility} h-12 rounded-md border border-border bg-card`}
                />
                <code className="block font-mono text-caption">{utility}</code>
                <p className="text-caption text-muted-foreground">{offsetAndBlur}</p>
                <p className="text-caption text-muted-foreground">
                  Light {lightOpacity} · Dark {darkOpacity}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
