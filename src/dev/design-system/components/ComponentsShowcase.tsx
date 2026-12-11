import { useState } from 'react';
import { FolderOpen, Plus } from 'lucide-react';

import { EmptyState } from '@/components/feedback/EmptyState';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';

const buttonVariants = [
  ['default', 'Primary'],
  ['secondary', 'Secondary'],
  ['outline', 'Outline'],
  ['ghost', 'Ghost'],
  ['link', 'Link'],
  ['destructive', 'Destructive'],
] as const;

const textSizes = [
  ['xs', 'Extra small'],
  ['sm', 'Small'],
  ['default', 'Default'],
  ['lg', 'Large'],
] as const;

const iconSizes = [
  ['icon-xs', 'Extra small'],
  ['icon-sm', 'Small'],
  ['icon', 'Default'],
  ['icon-lg', 'Large'],
] as const;

const badgeVariants = [
  ['neutral', 'Neutral'],
  ['primary', 'Primary'],
  ['success', 'Success'],
  ['warning', 'Warning'],
  ['danger', 'Danger'],
  ['info', 'Information'],
] as const;

function ButtonExamples() {
  const [lastPreview, setLastPreview] = useState('Choose a button to preview it.');

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h3>Button</h3>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <h4 className="text-label font-medium">Variants</h4>
          <div className="flex flex-wrap items-center gap-2">
            {buttonVariants.map(([variant, label]) => (
              <Button
                key={variant}
                variant={variant}
                onClick={() => setLastPreview(`Previewed ${label.toLowerCase()} button.`)}
              >
                {label}
              </Button>
            ))}
            <Button disabled>Disabled</Button>
          </div>
        </div>
        <div className="space-y-2">
          <h4 className="text-label font-medium">Text sizes</h4>
          <div className="flex flex-wrap items-center gap-2">
            {textSizes.map(([size, label]) => (
              <Button
                key={size}
                size={size}
                variant="outline"
                onClick={() => setLastPreview(`Previewed ${label.toLowerCase()} text button.`)}
              >
                {label}
              </Button>
            ))}
          </div>
        </div>
        <div className="space-y-2">
          <h4 className="text-label font-medium">Icon sizes</h4>
          <ul className="flex flex-wrap items-end gap-3">
            {iconSizes.map(([size, label]) => (
              <li key={size} className="grid justify-items-center gap-1">
                <Button
                  size={size}
                  variant="outline"
                  aria-label={`Preview ${label.toLowerCase()} icon size`}
                  onClick={() => setLastPreview(`Previewed ${label.toLowerCase()} icon button.`)}
                >
                  <Plus aria-hidden="true" strokeWidth={size === 'icon-xs' ? 2 : 1.75} />
                </Button>
                <span className="text-caption text-muted-foreground">{label}</span>
              </li>
            ))}
          </ul>
        </div>
        <p role="status" className="text-body text-muted-foreground">
          {lastPreview}
        </p>
      </CardContent>
    </Card>
  );
}

function FormExamples() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h3>Label, Input and Textarea</h3>
        </CardTitle>
      </CardHeader>
      <CardContent className="grid min-w-0 gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="showcase-input">Default input</Label>
          <Input id="showcase-input" placeholder="Enter a reference name" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="showcase-input-disabled">Disabled input</Label>
          <Input id="showcase-input-disabled" disabled defaultValue="Unavailable" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="showcase-input-readonly">Read-only input</Label>
          <Input id="showcase-input-readonly" readOnly defaultValue="Orbit sample reference" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="showcase-input-invalid">Invalid input</Label>
          <Input
            id="showcase-input-invalid"
            required
            aria-invalid="true"
            aria-describedby="showcase-input-error"
          />
          <p id="showcase-input-error" className="text-caption text-destructive">
            Enter a reference name.
          </p>
        </div>
        <div className="space-y-2">
          <Label htmlFor="showcase-textarea">Default textarea</Label>
          <Textarea id="showcase-textarea" placeholder="Add a short note" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="showcase-textarea-disabled">Disabled textarea</Label>
          <Textarea
            id="showcase-textarea-disabled"
            disabled
            defaultValue="Editing is unavailable."
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="showcase-textarea-readonly">Read-only textarea</Label>
          <Textarea
            id="showcase-textarea-readonly"
            readOnly
            defaultValue="This sample can be copied."
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="showcase-textarea-invalid">Invalid textarea</Label>
          <Textarea
            id="showcase-textarea-invalid"
            required
            aria-invalid="true"
            aria-describedby="showcase-textarea-error"
          />
          <p id="showcase-textarea-error" className="text-caption text-destructive">
            Provide a short description.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

export function ComponentsShowcase() {
  return (
    <section
      id="components"
      aria-labelledby="components-heading"
      tabIndex={-1}
      className="space-y-4"
    >
      <h2 id="components-heading" className="font-heading text-section-heading font-semibold">
        Components
      </h2>
      <ButtonExamples />
      <FormExamples />

      <div className="grid min-w-0 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>
              <h3>Checkbox</h3>
            </CardTitle>
          </CardHeader>
          <CardContent className="grid gap-2 sm:grid-cols-2">
            <Label htmlFor="showcase-checkbox-unchecked">
              <Checkbox id="showcase-checkbox-unchecked" />
              Unchecked example
            </Label>
            <Label htmlFor="showcase-checkbox-checked">
              <Checkbox id="showcase-checkbox-checked" defaultChecked />
              Checked example
            </Label>
            <Label htmlFor="showcase-checkbox-mixed">
              <Checkbox id="showcase-checkbox-mixed" defaultChecked="indeterminate" />
              Mixed example
            </Label>
            <Label htmlFor="showcase-checkbox-disabled">
              <Checkbox id="showcase-checkbox-disabled" disabled />
              Disabled checkbox
            </Label>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>
              <h3>Select</h3>
            </CardTitle>
            <CardDescription>
              Open with Space, move with the arrow keys, and select with Enter.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="showcase-select">Default select</Label>
              <Select>
                <SelectTrigger id="showcase-select" className="w-full">
                  <SelectValue placeholder="Choose a cadence" />
                </SelectTrigger>
                <SelectContent position="popper">
                  <SelectGroup>
                    <SelectLabel>Cadence</SelectLabel>
                    <SelectItem value="daily">Daily</SelectItem>
                    <SelectItem value="weekly">Weekly</SelectItem>
                    <SelectItem value="monthly">Monthly</SelectItem>
                    <SelectItem value="custom" disabled>
                      Custom (unavailable)
                    </SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="showcase-select-small">Small select</Label>
              <Select defaultValue="summary">
                <SelectTrigger id="showcase-select-small" size="sm" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="summary">Summary</SelectItem>
                  <SelectItem value="details">Details</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="showcase-select-disabled">Disabled select</Label>
              <Select disabled>
                <SelectTrigger id="showcase-select-disabled" className="w-full">
                  <SelectValue placeholder="Unavailable" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sample">Sample</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="showcase-select-invalid">Invalid select</Label>
              <Select required>
                <SelectTrigger
                  id="showcase-select-invalid"
                  className="w-full"
                  aria-invalid="true"
                  aria-describedby="showcase-select-error"
                >
                  <SelectValue placeholder="Choose a view" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="summary">Summary</SelectItem>
                  <SelectItem value="details">Details</SelectItem>
                </SelectContent>
              </Select>
              <p id="showcase-select-error" className="text-caption text-destructive">
                Choose a view before continuing.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid min-w-0 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>
              <h3>Standard card</h3>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <h4 className="mb-2 text-label font-medium">Badge appearances</h4>
            <div className="flex flex-wrap gap-2">
              {badgeVariants.map(([variant, label]) => (
                <Badge key={variant} variant={variant}>
                  {label}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card size="sm">
          <CardHeader>
            <CardTitle>
              <h3>Compact card</h3>
            </CardTitle>
          </CardHeader>
          <CardContent>Uses the compact card spacing token.</CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>
            <h3>Tabs</h3>
          </CardTitle>
        </CardHeader>
        <CardContent className="grid min-w-0 gap-4 sm:grid-cols-2">
          <div className="min-w-0 space-y-2">
            <h4 className="text-label font-medium">Default · Horizontal</h4>
            <Tabs defaultValue="one">
              <TabsList aria-label="Horizontal tabs example">
                <TabsTrigger value="one">Overview</TabsTrigger>
                <TabsTrigger value="two">Details</TabsTrigger>
                <TabsTrigger value="three" disabled>
                  Disabled tab
                </TabsTrigger>
              </TabsList>
              <TabsContent value="one">Overview panel</TabsContent>
              <TabsContent value="two">Details panel</TabsContent>
            </Tabs>
          </div>
          <div className="@container min-w-0 space-y-2">
            <h4 className="text-label font-medium">Line · Vertical</h4>
            <Tabs defaultValue="one" orientation="vertical" className="flex-col @xs:flex-row">
              <TabsList variant="line" aria-label="Vertical tabs example">
                <TabsTrigger value="one">Summary</TabsTrigger>
                <TabsTrigger value="two">Notes</TabsTrigger>
              </TabsList>
              <TabsContent value="one">Summary panel</TabsContent>
              <TabsContent value="two">Notes panel</TabsContent>
            </Tabs>
          </div>
        </CardContent>
      </Card>

      <EmptyState
        icon={<FolderOpen className="size-10" strokeWidth={1.75} />}
        title="Empty state example"
        description="There are no saved preview examples."
        action={
          <Button asChild variant="outline">
            <a href="#foundations">Review foundations</a>
          </Button>
        }
      />
    </section>
  );
}
