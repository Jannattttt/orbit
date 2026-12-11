import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const motionSamples = [
  { duration: '0 ms', description: 'Instant', utility: 'motion-safe:duration-0' },
  { duration: '100 ms', description: 'Fast', utility: 'motion-safe:duration-100' },
  { duration: '150 ms', description: 'Default', utility: 'motion-safe:duration-150' },
  { duration: '200 ms', description: 'Moderate', utility: 'motion-safe:duration-200' },
  { duration: '300 ms', description: 'Slow', utility: 'motion-safe:duration-300' },
];

function OverlayExamples() {
  const [showMarkers, setShowMarkers] = useState(true);
  const [density, setDensity] = useState('standard');
  const [menuPreview, setMenuPreview] = useState('Choose a menu item to preview it.');

  return (
    <div className="grid min-w-0 gap-4 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>
            <h3>Dialog</h3>
          </CardTitle>
          <CardDescription>
            Open the dialog, tab through its controls, then close it with Escape.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline">Open preview dialog</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Overlay preview</DialogTitle>
                <DialogDescription>
                  Close this dialog to return focus to the trigger.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter showCloseButton />
            </DialogContent>
          </Dialog>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>
            <h3>Dropdown Menu</h3>
          </CardTitle>
          <CardDescription>
            Use the arrow keys to move between items and enter the submenu.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">Open preview menu</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuLabel>Preview options</DropdownMenuLabel>
              <DropdownMenuItem onSelect={() => setMenuPreview('Previewed summary.')}>
                Preview summary
              </DropdownMenuItem>
              <DropdownMenuItem disabled>Unavailable item</DropdownMenuItem>
              <DropdownMenuCheckboxItem
                checked={showMarkers}
                onCheckedChange={(checked) => {
                  setShowMarkers(checked);
                  setMenuPreview(checked ? 'Markers selected.' : 'Markers cleared.');
                }}
              >
                Show markers
              </DropdownMenuCheckboxItem>
              <DropdownMenuSeparator />
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>Preview density</DropdownMenuSubTrigger>
                <DropdownMenuSubContent>
                  <DropdownMenuRadioGroup
                    value={density}
                    onValueChange={(value) => {
                      setDensity(value);
                      setMenuPreview(`Preview density: ${value}.`);
                    }}
                  >
                    <DropdownMenuRadioItem value="standard">Standard density</DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value="compact">Compact density</DropdownMenuRadioItem>
                  </DropdownMenuRadioGroup>
                </DropdownMenuSubContent>
              </DropdownMenuSub>
              <DropdownMenuItem
                variant="destructive"
                onSelect={() => setMenuPreview('Archive preview fixture selected.')}
              >
                Preview destructive action
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <p role="status" className="text-body text-muted-foreground">
            {menuPreview}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

export function InteractionShowcase() {
  const [selectedDuration, setSelectedDuration] = useState<string | null>(null);

  return (
    <section
      id="interaction"
      aria-labelledby="interaction-heading"
      tabIndex={-1}
      className="space-y-4"
    >
      <h2 id="interaction-heading" className="font-heading text-section-heading font-semibold">
        Interaction and motion
      </h2>
      <OverlayExamples />

      <Card>
        <CardHeader>
          <CardTitle>
            <h3>Transition durations</h3>
          </CardTitle>
          <CardDescription>
            Hover, focus, or select a button to compare its color transition. Reduced motion keeps
            state changes immediate.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
            {motionSamples.map(({ duration, description, utility }) => (
              <li key={duration} className="min-w-0 space-y-1">
                <Button
                  variant="secondary"
                  className={`w-full ${utility} aria-pressed:bg-accent aria-pressed:text-accent-foreground`}
                  aria-pressed={selectedDuration === duration}
                  onClick={() =>
                    setSelectedDuration((current) => (current === duration ? null : duration))
                  }
                >
                  {duration}
                </Button>
                <p className="text-center text-caption text-muted-foreground">{description}</p>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>
            <h3>Loading and feedback conventions</h3>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <dl className="grid gap-3 sm:grid-cols-2">
            <div>
              <dt className="text-label font-medium">Loading buttons and spinners</dt>
              <dd className="text-body text-muted-foreground">
                Keep the action identifiable, prevent duplicate submissions, and announce loading
                with useful text.
              </dd>
            </div>
            <div>
              <dt className="text-label font-medium">Skeletons and progress</dt>
              <dd className="text-body text-muted-foreground">
                Use quiet placeholders for expected content. Report determinate progress only when
                it can be measured.
              </dd>
            </div>
            <div>
              <dt className="text-label font-medium">Inline feedback</dt>
              <dd className="text-body text-muted-foreground">
                Pair semantic colors and icons with clear success, warning, information, or error
                text.
              </dd>
            </div>
            <div>
              <dt className="text-label font-medium">Toasts and status</dt>
              <dd className="text-body text-muted-foreground">
                Keep essential messages near the relevant control and reserve toasts for brief
                supplemental feedback.
              </dd>
            </div>
          </dl>
        </CardContent>
      </Card>
    </section>
  );
}
