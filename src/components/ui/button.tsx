import { cva, type VariantProps } from 'class-variance-authority';
import { Slot } from 'radix-ui';
import { createElement, isValidElement } from 'react';
import type * as React from 'react';

import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'group/button inline-flex min-w-0 max-w-full shrink-0 items-center justify-center gap-2 rounded-md border border-transparent bg-clip-padding py-1 text-(length:--text-body)/(--text-body--line-height) font-medium wrap-anywhere whitespace-normal outline-hidden select-none motion-safe:transition-colors motion-safe:duration-150 motion-safe:ease-out motion-safe:not-disabled:not-aria-disabled:active:not-aria-[haspopup]:translate-y-px not-disabled:not-aria-disabled:active:border-current aria-expanded:border-current aria-pressed:border-current focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 aria-disabled:cursor-not-allowed aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/20 aria-invalid:focus-visible:ring-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=size-])]:size-[var(--button-icon-size,--spacing(4))]',
  {
    variants: {
      variant: {
        default:
          'bg-primary text-primary-foreground not-disabled:not-aria-disabled:hover:bg-primary-hover',
        outline:
          'border-input bg-background not-disabled:not-aria-disabled:hover:bg-muted not-disabled:not-aria-disabled:hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground',
        secondary:
          'bg-secondary text-secondary-foreground not-disabled:not-aria-disabled:hover:bg-accent not-disabled:not-aria-disabled:hover:text-accent-foreground aria-expanded:bg-accent aria-expanded:text-accent-foreground',
        ghost:
          'not-disabled:not-aria-disabled:hover:bg-muted not-disabled:not-aria-disabled:hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:not-disabled:not-aria-disabled:hover:bg-muted/50',
        destructive:
          'bg-danger-background text-danger not-disabled:not-aria-disabled:hover:bg-destructive not-disabled:not-aria-disabled:hover:text-destructive-foreground focus-visible:border-destructive focus-visible:ring-destructive',
        link: 'text-primary underline-offset-4 not-disabled:not-aria-disabled:hover:underline',
      },
      size: {
        default:
          'min-h-(--spacing-control-default) px-3 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 pointer-coarse:min-h-(--spacing-control-touch)',
        xs: 'min-h-(--spacing-control-compact) px-2 text-(length:--text-label)/(--text-label--line-height) [--button-icon-size:--spacing(3)]',
        sm: 'min-h-(--spacing-control-small) px-3 text-(length:--text-label)/(--text-label--line-height) has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2',
        lg: 'min-h-(--spacing-control-large) px-3 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 pointer-coarse:min-h-(--spacing-control-touch)',
        icon: 'size-(--spacing-control-default) [--button-icon-size:--spacing(5)] pointer-coarse:size-(--spacing-control-touch)',
        'icon-xs': 'size-(--spacing-control-compact) [--button-icon-size:--spacing(3)]',
        'icon-sm': 'size-(--spacing-control-small)',
        'icon-lg':
          'size-(--spacing-control-large) [--button-icon-size:--spacing(6)] pointer-coarse:size-(--spacing-control-touch)',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);

function preventActivation(event: React.SyntheticEvent) {
  event.preventDefault();
  event.stopPropagation();
}

function preventKeyboardActivation(event: React.KeyboardEvent) {
  if (event.key === 'Enter' || event.key === ' ') {
    preventActivation(event);
  }
}

const presentationAttributes = new Set([
  'id',
  'className',
  'style',
  'title',
  'ref',
  'dir',
  'lang',
  'hidden',
  'role',
  'tabIndex',
]);

function getPresentationProps(props: object) {
  const entries: [string, unknown][] = Object.entries(props);

  return Object.fromEntries(
    entries.filter(
      ([name]) =>
        presentationAttributes.has(name) || name.startsWith('aria-') || name.startsWith('data-'),
    ),
  );
}

function renderDisabledChild(
  child: React.ReactNode,
  {
    disabled,
    role,
    tabIndex,
  }: Pick<React.ComponentProps<'button'>, 'disabled' | 'role' | 'tabIndex'>,
) {
  if (
    !isValidElement<React.HTMLAttributes<HTMLElement> & { disabled?: boolean; to?: unknown }>(child)
  )
    return child;

  const tag =
    child.type === 'button' ? 'button' : child.type === 'a' || 'to' in child.props ? 'a' : 'span';
  const nativeDisabled = tag === 'button' && Boolean(disabled || child.props.disabled);

  // Slot calls child handlers first. Use a native presentation host without handlers or a link destination.
  return createElement(
    tag,
    {
      ...getPresentationProps(child.props),
      key: child.key,
      role:
        child.props.role ?? role ?? (tag === 'a' ? 'link' : tag === 'span' ? 'button' : undefined),
      type: tag === 'button' ? 'button' : undefined,
      disabled: tag === 'button' ? nativeDisabled : undefined,
      'aria-disabled': true,
      tabIndex: disabled || nativeDisabled ? -1 : (child.props.tabIndex ?? tabIndex ?? 0),
    },
    child.props.children,
  );
}

function Button({
  children,
  className,
  variant = 'default',
  size = 'default',
  asChild = false,
  disabled,
  ...props
}: React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot.Root : 'button';
  const ariaDisabled = asChild && disabled ? true : props['aria-disabled'];
  const blockActivation = ariaDisabled === true || ariaDisabled === 'true';
  const disabledComposition = asChild && blockActivation;

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size }), className)}
      {...(disabledComposition ? getPresentationProps(props) : props)}
      disabled={asChild ? undefined : disabled}
      aria-disabled={ariaDisabled}
      tabIndex={asChild && disabled ? -1 : props.tabIndex}
      onClickCapture={blockActivation ? preventActivation : props.onClickCapture}
      onAuxClickCapture={blockActivation ? preventActivation : props.onAuxClickCapture}
      onPointerDownCapture={blockActivation ? preventActivation : props.onPointerDownCapture}
      onKeyDownCapture={blockActivation ? preventKeyboardActivation : props.onKeyDownCapture}
    >
      {disabledComposition
        ? renderDisabledChild(children, { disabled, role: props.role, tabIndex: props.tabIndex })
        : children}
    </Comp>
  );
}

export { Button };
