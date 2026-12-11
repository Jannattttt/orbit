# Orbit — Design system

Brand: minimalist, professional, modern, refined, geometric typography, light purple, slightly rounded, no gradients and no heavy shadows. Tagline: Keep your team in sync. Logo and UI reference will be provided. Use approved assets and reference when provided; do not copy proprietary assets or invent a replacement logo. Implement directly in code; no Figma milestone required.

## Semantic color tokens

The approved palette lives in [`src/styles/colors.css`](../src/styles/colors.css). Light values are declared in `:root` and dark overrides in `.dark`. [`src/styles/theme.css`](../src/styles/theme.css) imports the palette and maps it through Tailwind CSS 4's `@theme inline`, including the semantic names shared with shadcn/ui. The application loads this theme through [`src/index.css`](../src/index.css).

| Brand token | Value |
| --- | --- |
| `brand-lavender` | `#C4B5FD` |
| `brand-purple` | `#6941C6` |
| `brand-deep-purple` | `#30205D` |

| Token | Light | Dark | Role |
| --- | --- | --- | --- |
| `background` | `#F7F7FA` | `#111116` | Page canvas |
| `foreground` | `#20212B` | `#F4F4F7` | Primary text |
| `card` | `#FFFFFF` | `#18181F` | Card surfaces |
| `card-foreground` | `#20212B` | `#F4F4F7` | Card text |
| `popover` | `#FFFFFF` | `#18181F` | Popover surfaces |
| `popover-foreground` | `#20212B` | `#F4F4F7` | Popover text |
| `primary` | `#6941C6` | `#B9A5F5` | Primary action fill |
| `primary-foreground` | `#FFFFFF` | `#211735` | Primary action text |
| `primary-hover` | `#5834AB` | `#C9B9FF` | Primary action hover fill |
| `secondary` | `#EEEDF3` | `#262631` | Secondary action fill |
| `secondary-foreground` | `#20212B` | `#F4F4F7` | Secondary action text |
| `muted` | `#EEEDF3` | `#262631` | Subdued surfaces and fills |
| `muted-foreground` | `#626477` | `#A6A8B8` | Secondary text |
| `accent` | `#F0EBFF` | `#302542` | Active navigation and accent surfaces |
| `accent-foreground` | `#6941C6` | `#D4C5FF` | Text and icons on accent surfaces |
| `border` | `#E2E3EA` | `#2E2E38` | Decorative separators |
| `input` | `#85879A` | `#686A7D` | Control boundary |
| `ring` | `#6941C6` | `#B9A5F5` | Focus indicator |
| `destructive` | `#B91C1C` | `#FCA5A5` | Destructive action emphasis or fill |
| `destructive-foreground` | `#FFFFFF` | `#3D1D25` | Text on a solid destructive fill |

The `sidebar` token follows `card`, and `sidebar-foreground` follows `foreground`. The sidebar action, accent, border and focus tokens follow their corresponding semantic roles in each theme. The current `chart-1` through `chart-5` values are retained until visualization colors are approved.

| Status | Foreground token | Light | Dark | Background token | Light | Dark |
| --- | --- | --- | --- | --- | --- |
| Success | `success` | `#166534` | `#86EFAC` | `success-background` | `#DCFCE7` | `#163524` |
| Warning | `warning` | `#92400E` | `#FCD34D` | `warning-background` | `#FEF3C7` | `#392A13` |
| Danger | `danger` | `#B91C1C` | `#FCA5A5` | `danger-background` | `#FEE2E2` | `#3D1D25` |
| Info | `info` | `#1D4ED8` | `#93C5FD` | `info-background` | `#DBEAFE` | `#172D45` |

Use `border` for subtle separation and `input` where the boundary identifies a control. Use status foregrounds on their paired backgrounds and pair color with text or an icon. Verify contrast in context, including focus, hover and translucent fills.

## Typography

Orbit uses Plus Jakarta Sans for headings and body text in every theme. [`src/styles/typography.css`](../src/styles/typography.css) imports the local `@fontsource-variable/plus-jakarta-sans` package and defines the Tailwind CSS 4 typography tokens. [`src/index.css`](../src/index.css) loads those tokens through the shared theme and applies `font-sans` globally with normal body typography. `font-heading` uses the same family. The stack starts with `Plus Jakarta Sans Variable`, followed by `ui-sans-serif`, `system-ui`, and `sans-serif`. Technical content can use Tailwind's existing `font-mono` fallback stack.

| Role | Size | Weight | Line height | Tailwind utilities |
| --- | --- | --- | --- | --- |
| Display | `2rem` (32px) | 700 | `2.5rem` (40px) | `text-display font-bold` |
| Page title | `1.5rem` (24px) | 600 | `2rem` (32px) | `text-page-title font-semibold` |
| Section heading | `1.25rem` (20px) | 600 | `1.75rem` (28px) | `text-section-heading font-semibold` |
| Card heading | `1rem` (16px) | 600 | `1.5rem` (24px) | `text-card-heading font-semibold` |
| Body | `0.875rem` (14px) | 400 | `1.375rem` (22px) | `text-body font-normal` |
| Body medium | `0.875rem` (14px) | 500 | `1.375rem` (22px) | `text-body font-medium` |
| Label | `0.75rem` (12px) | 500 | `1rem` (16px) | `text-label font-medium` |
| Caption | `0.75rem` (12px) | 400 | `1.125rem` (18px) | `text-caption font-normal` |

Choose heading elements by document hierarchy and apply the visual role through classes. Keep important content at body size or larger, use rem-based sizing for text resizing, and allow text containers to grow as content wraps. Use `tabular-nums` for aligned numerical data where supported. Controls inherit the shared font family. The Input retains 16px text below the medium breakpoint and uses the body token at larger sizes.

Generated primitives use length-hinted Tailwind utilities when passing semantic sizes through `cn`, so font sizes and text colors merge independently. These utilities reference the same size and line-height tokens as the named typography classes.

<a id="proposed-tokens-verify-contrast-in-context"></a>

## Spacing, sizing, borders and elevation

[`src/styles/tokens.css`](../src/styles/tokens.css) defines the component dimensions, radii and elevation tokens. [`src/styles/theme.css`](../src/styles/theme.css) imports it alongside the separate palette and typography stylesheets. Tailwind CSS 4 generates the utilities from these tokens.

### Spacing

Use Tailwind's existing `0.25rem` (4px) spacing unit. Prefer utilities with steps `1`, `2`, `3`, `4`, `5`, `6`, `8`, `10`, `12` and `16` for 4, 8, 12, 16, 20, 24, 32, 40, 48 and 64px respectively at a 16px root font size. Use these conventions as defaults and adapt them to content and layout needs.

| Use | Spacing | Example utility |
| --- | --- | --- |
| Icon and text or label and input | 8px | `gap-2` |
| Form fields or dashboard grid items | 16px | `gap-4` |
| Compact card padding | 12px | `p-3` |
| Standard card padding | 16px | `p-4` |
| Spacious card padding | 24px | `p-6` |
| Page sections | 24px | `gap-6` |
| Page padding | 16px on narrow screens, 24px from `md` | `p-4 md:p-6` |

### Component sizing

| Role | Size | Tailwind utility |
| --- | --- | --- |
| Compact control | `1.75rem` (28px) | `min-h-control-compact`, `size-control-compact` for icon-only controls |
| Small control | `2rem` (32px) | `min-h-control-small`, `size-control-small` for icon-only controls |
| Default control | `2.25rem` (36px) | `min-h-control-default`, `size-control-default` for icon-only controls |
| Large control | `2.5rem` (40px) | `min-h-control-large`, `size-control-large` for icon-only controls |
| Touch-friendly control | `2.75rem` (44px) | `min-h-control-touch`, `size-control-touch` for icon-only controls |
| Standard table row | `2.75rem` (44px) minimum | `min-h-table-row` |
| Compact table row | `2.25rem` (36px) minimum | `min-h-table-row-compact` |
| Small avatar | `1.5rem` (24px) | `size-avatar-small` |
| Default avatar | `2rem` (32px) | `size-avatar-default` |
| Large avatar | `2.5rem` (40px) | `size-avatar-large` |
| Progress track | `0.375rem` (6px) or `0.5rem` (8px) | `h-progress-compact` or `h-progress-default` |

Use minimum heights for text controls and rows so content can grow with wrapping and browser text resizing. In native tables, apply the row sizing standard to cell content where needed. Use the 44px target for primary touch controls. The existing default and large Buttons, default Input and workspace navigation use it when the primary pointer is coarse. Choose a touch-sized control where dense variants would make interaction difficult. Keep the Input's 16px narrow-screen typography.

Button and Input reference the same sizing tokens with variable utilities such as `min-h-(--spacing-control-default)` and `size-(--spacing-control-default)`. This lets `cn` recognize the sizing properties and merge caller overrides.

### Radius and borders

| Radius token | Value | Tailwind utility | Default use |
| --- | --- | --- | --- |
| `--radius-sm` | `0.25rem` (4px) | `rounded-sm` | Small badges and indicators |
| `--radius-md` | `0.375rem` (6px) | `rounded-md` | Buttons, inputs and navigation items |
| `--radius-lg` | `0.5rem` (8px) | `rounded-lg` | Cards, panels and empty states |
| `--radius-xl` | `0.75rem` (12px) | `rounded-xl` | Dialogs and larger containers |

Use `rounded-full` for avatars, pills and progress tracks where appropriate. Tailwind's larger radii remain available. Generated components use the same `rounded-*` utilities as custom components.

Use a 1px semantic `border` for cards and panels and a 1px `input` border where a boundary identifies a control. Use dashed borders for suitable empty states and drop areas. Use the semantic `ring` color for clearly visible 2px keyboard focus indicators and the destructive tokens for validation errors. Verify contrast in context against the WCAG AA target, including focus and validation states.

### Elevation

Use borders for default separation. Reserve visible elevation for floating controls, dropdowns, popovers and overlays as appropriate. The semantic shadow utilities use the current theme's values, with light values on `:root` and dark values under `.dark`. `shadow-none` and the standard Tailwind shadow utilities remain available.

| Utility | Light | Dark |
| --- | --- | --- |
| `shadow-subtle` | `0 1px 2px rgb(32 33 43 / 6%)` | `0 1px 2px rgb(0 0 0 / 20%)` |
| `shadow-floating` | `0 4px 12px rgb(32 33 43 / 10%)` | `0 4px 12px rgb(0 0 0 / 28%)` |
| `shadow-overlay` | `0 12px 32px rgb(32 33 43 / 14%)` | `0 12px 32px rgb(0 0 0 / 40%)` |

## Layout and components

### Responsive standards

Use Tailwind CSS 4's default mobile-first breakpoints and CSS layout utilities. The values below assume the standard 16px root size. Base styles must work at 320 CSS pixels.

| Range | Starts at | Intended workspace shell |
| --- | --- | --- |
| Base | 320px support floor | Accessible drawer navigation below `md` |
| `sm` | 640px (`40rem`) | Drawer navigation |
| `md` | 768px (`48rem`) | Compact or collapsible sidebar below `lg` |
| `lg` | 1024px (`64rem`) | Expanded sidebar when space permits, with a persistent header |
| `xl` | 1280px (`80rem`) | Expanded sidebar and persistent header |
| `2xl` | 1536px (`96rem`) | Expanded sidebar and persistent header |

These shell rules apply when the corresponding layouts are built. The provisional workspace uses wrapping top navigation. Theme selection stays exclusively in Settings → Personal Preferences → Appearance at every size.

- Dashboard widgets stack as space tightens and use responsive grids when room permits. Project cards and lists reflow with their content. Keep essential issue columns available and provide an accessible alternative to dense tables. Give tables and Kanban boards their own labelled scroll region when a two-dimensional layout is necessary.
- Present issue details in a desktop side panel or on a full page. Use a full-screen presentation on mobile. When authentication is implemented, use an illustration on the left with the form on the right on desktop, and put the form first on mobile. Stack Settings sections at narrow widths.
- Let flex and grid children shrink and wrap long names, labels and identifiers. Allow text controls to grow vertically where their contents can wrap. Single-line fields scroll their value internally, while text areas wrap multiline input. Preserve 16px narrow-screen field text at the standard root size. Keep dialogs within the viewport with internal scrolling, and keep portalled menus and Select lists within the available space. Reflow in portrait and landscape without masking page overflow.

Use existing components before building new ones. Reuse buttons, forms, dialogs, dropdowns, status and priority indicators, avatars, empty states. Include keyboard alternatives to drag/drop and clear accessible names for icon buttons. Handle loading, empty, no-results, success, error and permission-denied states. Respect reduced motion.

### Accessibility baseline

Target [WCAG 2.2 Level AA](https://www.w3.org/TR/WCAG22/). Check normal text at 4.5:1 and large text at 3:1 against its background. Check essential control boundaries, state indicators and graphics at 3:1 against adjoining colors where the non-text criterion applies. Verify actual pairs in both themes. Communicate selected, invalid and other meaningful states through semantics and visible indicators as well as color.

- Use a descriptive document title, one page-level heading, one main landmark and labelled navigation where present. Put “Skip to main content” first in keyboard order and make it visible on focus. Keep focus visible and clear of sticky headers and overlays. Preserve the DOM's logical focus order and Radix focus containment, Escape and trigger restoration. The Settings group uses its visible legend and native radio names and states. Announce operating system appearance changes in System Default and announce persistence failures separately. Explicit choices already have native radio feedback.
- Give controls visible labels and matching accessible names. Associate requirements, instructions and validation messages with their controls. Explain errors and recovery in text. Preserve read-only and disabled semantics, native checkbox and radio states, and descriptive names for icon-only actions. Respect forced colors and reduced motion.
- Prefer at least 44 by 44 CSS pixels for touch targets. The AA minimum is 24 by 24 CSS pixels unless one of the [target-size exceptions](https://www.w3.org/TR/WCAG22/#target-size-minimum) applies, including sufficient spacing, an equivalent target, inline text, an unmodified user-agent control or an essential presentation. Measure the actual activation region, including a clickable label where applicable.
- Keep browser zoom available and preserve content and function at 200% text size. Verify reflow at 320 CSS pixels, including long content and text-spacing overrides of 1.5 line height, 2 times font size between paragraphs, 0.12em letter spacing, and 0.16em word spacing. Keep genuinely two-dimensional scrolling inside the component.

### Accessibility for future features

Provide named, keyboard-accessible move and reorder actions on boards, with an equivalent single-pointer option that works without dragging. Use native table semantics, associated headers and `aria-sort` on the sorted header, with named sort buttons. Supply text summaries or data tables for charts and keep drill-downs accessible without color or hover. Keep responsive filters and contextual actions reachable by keyboard and touch, with visible applied-filter and selection state.

Use actionable validation messages, preserve input after failures, and give direct access to invalid fields. Announce meaningful loading and status changes without repeating adjacent text. Empty states should describe what is empty and offer a relevant next action when available. Use toasts for supplemental feedback and keep important details discoverable in the view. Label dialogs and mobile drawers, retain keyboard focus while modal, and return it to the trigger or the next logical control on dismissal.

### Core UI primitives

Orbit's Radix Nova primitives live in [`src/components/ui/`](../src/components/ui/). They inherit the global Plus Jakarta Sans family and use the shared typography, spacing, size, radius, semantic color and elevation tokens. Use the existing `cn` helper for `className` overrides. In merged class lists, length-hint semantic text sizes and use variable utilities for custom dimensions and elevation, such as `min-h-(--spacing-control-default)` and `shadow-(--elevation-floating)`. This keeps size, color and shadow overrides independent.

| Primitive | Supported styles and behavior |
| --- | --- |
| Button | `default` (primary), `secondary`, `outline`, `ghost`, `link` and `destructive`. Default, extra-small, small and large text and icon sizes. Hover, active, keyboard focus, invalid and disabled states. Give icon-only buttons an accessible name and hide decorative icons from assistive technology. |
| Input and Textarea | Shared 6px corners, stronger input borders, placeholder, read-only, disabled, invalid and focus styling. Use 16px text on narrow screens. Textarea can resize vertically. |
| Card | Standard 16px and compact 12px spacing, 8px corners, a semantic surface and a 1px border. Choose heading markup according to the surrounding page hierarchy. |
| Label and Checkbox | Labels use the semantic label text style. Use `htmlFor` and the control ID where supported. Checkbox has distinct unchecked, checked, mixed and disabled states, with a 28px standard hit area and a 44px target on coarse pointers. |
| Select | Default and small triggers, with placeholder, focus, invalid and disabled states. Use Radix option navigation, grouping and selection. Label the trigger and give options clear text. |
| Badge | `neutral` (default), `primary`, `success`, `warning`, `danger`, and `info`. Use concise text to communicate meaning and 4px corners for all variants. |
| Dialog | Modal focus containment, Escape and focus restoration through Radix. Provide a title, a description where useful, and a visible close action. Content scrolls within the viewport. The surface uses 12px corners and overlay elevation. |
| Dropdown Menu | Actions, destructive actions, separators, checked and radio items, and nested menus. Use a named trigger and meaningful action labels. Select and Dropdown Menu use popover colors and floating elevation. |
| Tabs | Default and line styles, horizontal and vertical orientation, and clear selected, hover, focus and disabled states. Both styles show a persistent 2px selection mark along the bottom or leading edge. Selection stays visible when focus moves away. Provide an accessible name for each tab list and keep tab panels associated through Radix. |

Badge appearances pair `muted` with `foreground`, `primary` with `primary-foreground`, and each status background with its matching status foreground. Keep status mapping in the consuming feature so the primitive remains reusable.

Pair validation colors with a text explanation and associate it with the control. Check keyboard focus, open and close behavior, disabled states, text resizing, touch targets and contrast in both themes. Preserve visibility in forced colors and respect reduced-motion preferences. Add future shadcn primitives only when a feature needs them and the developer approves. Preview registry changes, retain Orbit's customized files and review dependencies before generation.

### Iconography

Use Lucide React for general-purpose icons. Use a 1.75 stroke by default and a 2 stroke where small marks need additional clarity, such as checkmarks, mixed-state marks and control chevrons. Icons inherit `currentColor` from the surrounding text or a semantic color utility.

| Role | Size at a 16px root | Tailwind utility |
| --- | --- | --- |
| Extra small | 12px | `size-3` |
| Small and inline actions | 16px | `size-4` |
| Navigation and toolbar | 20px | `size-5` |
| Large and prominent actions | 24px | `size-6` |
| Feedback | 32px | `size-8` |
| Illustrative empty states | 40px | `size-10` |

Keep the primary navigation mapping stable. Overview uses `LayoutDashboard`, My Issues `ListChecks`, Projects `FolderKanban`, All Issues `Layers`, Backlog `ListTodo`, Teams `Users`, and Settings `Settings`.

| Action | Lucide icon | Action | Lucide icon |
| --- | --- | --- | --- |
| Create | `Plus` | Search | `Search` |
| Filter | `ListFilter` | Sort | `ArrowDownUp` |
| Edit | `Pencil` | Delete | `Trash2` |
| More actions | `Ellipsis` | Archive | `Archive` |
| Pin | `Pin` | Sign out | `LogOut` |

Hide decorative icons from assistive technology with `aria-hidden="true"` on the SVG or its decorative container. Give icon-only controls action-specific names, such as “Close dialog”. Keep the hit target independent of the SVG size and use the approved 44px target on coarse pointers where appropriate. Use an explicit `size-*` class when overriding a primitive's SVG sizing. Button defaults to 16px inline icons and uses 12, 16, 20 or 24px for its extra-small, small, default or large icon variants. Badge defaults to 12px. Give the component a clear text or accessible name for the state or action the icon represents.

### Interaction states

- Use semantic surface and text colors for default and hover states. Keep selected and open states distinct through indicators such as the active navigation underline, a selected option checkmark, or an expanded trigger border. Preserve the applicable native or ARIA state, including `aria-current`, `aria-selected`, `aria-expanded` and `aria-pressed`.
- Keep visible keyboard focus, including forced-colors fallbacks. Use native disabled controls and Radix's disabled options for unavailable actions. Use read-only fields for values that should remain focusable and selectable.
- Mark invalid controls with `aria-invalid` and use meaningful feedback text linked with `aria-describedby` or `aria-errormessage` as appropriate. Maintain contrast in context and avoid relying on color alone.
- Preserve Radix keyboard navigation, Escape behavior and focus restoration. A pressed control should retain immediate visual feedback when reduced motion disables movement. Cards and other passive content only need interaction states for controls inside them.

A disabled `Button asChild` supports a single native button, native anchor, or React Router `Link` with passive JSX content such as text and icons. Set `disabled` or `aria-disabled` on `Button` itself. The disabled presentation discards activation handlers from Button and the child, retains accessible labelling and styling, and renders links without a destination. `disabled` removes the control from sequential focus, while `aria-disabled` alone can keep it available for keyboard discovery. Disabled composition uses a native host, so it cannot preserve behavior or internally generated content from an arbitrary custom child. Use a native Button or provide explicit passive content for that state.

### Motion

Use Tailwind's existing duration and easing utilities for motion. Scope transitions to the properties that change, usually color or opacity.

| Duration | Timing | Use |
| --- | --- | --- |
| Instant | 0ms (`duration-0`) | Immediate updates and reduced-motion feedback |
| Fast | 100ms (`duration-100`) | Subtle hover changes and floating surfaces fading out |
| Default | 150ms (`duration-150`) | Ordinary control color changes |
| Moderate | 200ms (`duration-200`) | Dialog, popper Select and Dropdown Menu entry fades |
| Slow | 300ms (`duration-300`) | Larger interface transitions when justified |

Use ease-out on entry and for ordinary controls, ease-in on exit, and ease-in-out for a justified transition with equal emphasis in both directions. Keep item-aligned Select immediate so its content stays aligned with the trigger. Gate non-essential motion with `motion-safe:` and keep focus, state indicators and keyboard interaction functional under `prefers-reduced-motion`. Keep `tw-animate-css` for enter and exit keyframes and `shadcn/tailwind.css` for state variants. The imports overlap on accordion keyframe names. The current build emits no accordion animation. Recheck the compiled height variables if an accordion is introduced.

### Loading and feedback

- Use `LoaderCircle` for short indeterminate waits when a spinner is useful. Pair it with a concise loading description and make the icon decorative when text already explains the state. For reduced motion, keep the description and use a static indicator.
- A loading button keeps an understandable action label, prevents repeat submission and can use `aria-busy` while the action is running. Preserve focus when the action completes or fails. Use `aria-busy` on the affected region when content is being refreshed.
- Use skeletons for predictable content shapes, with one loading description for the region. Hide decorative skeleton blocks from assistive technology and avoid pulsing under reduced motion. Use determinate progress only when measured progress is available. Prefer a named native `progress` element or a labelled progress bar with current, minimum and maximum values.
- Pair success, warning, info and error with descriptive text and the corresponding semantic foreground and background colors. Use inline feedback for field errors and feedback that needs to remain visible. Reserve a polite status announcement for routine updates and an assertive announcement for urgent errors. Use toasts for brief supplemental feedback, with a reachable dismiss control when appropriate. Keep essential details and actions in the relevant view.

### Development showcase

Run `npm run dev` and open `/dev/design-system` to inspect the visual foundations and try the current components. The showcase includes the Orbit wordmark and tagline, color and type roles, spacing, dimensions, radii, elevation, iconography, all eleven UI primitives, PageHeader, and EmptyState. Chart swatches are marked provisional. Elevation samples reflect the current appearance, with light and dark token specifications shown for comparison.

Use Settings → Personal Preferences → Appearance to compare Light, Dark, and System Default. Try the keyboard examples for Select, Tabs, Dialog and Dropdown Menu, then check the page at narrow widths with reduced motion and forced colors. The showcase uses existing component exports and temporary examples. Extend it alongside new shared primitives where a representative example helps review variants, states, or accessibility. Keep business behaviors and persistent demonstration records outside the showcase.

## Implementation Scope

This document describes the intended visual design,
screen functionality, and interaction requirements
for Orbit's complete approved MVP.

The MVP is divided into two implementation stages:
- Core MVP.
- Expanded MVP.

The individual screen MVP sections describe the combined
requirements of both stages.

PRODUCT.md defines the authoritative release scope.
ARCHITECTURE.md defines the technical implementation.
PROGRESS.md defines the implementation sequence and
current approved assignment.

Do not implement every documented feature simultaneously.

Implement the Core MVP first and introduce Expanded MVP
features incrementally after core functionality has
been verified.

Future enhancements require explicit developer approval.

If any document conflicts with another, report the
conflict before implementation.

## Screen Specifications

![Logo reference](../src/assets/orbit-logo.png), use this as the logo reference through and through

Before design begins, use ![Design reference](./design-references/design-reference.jpg) as a reference on how the use of orbit brand colors should be used, it should have the feel of this reference, other than that, adhere strictly to all design instructions given to you.

Reference images provided serve as visual inspiration for Orbit. They are not intended to be replicated exactly.

### Authentication Pages

#### Visual Reference

![Authentication reference](./design-references/authentication.png)

#### Layout

Use a split-screen authentication layout.

On desktop:
- Display the authentication illustration on the left.
- Display the authentication form on the right.
- Include Orbit's branding and tagline.
- Maintain consistent spacing and typography.

Use the following illustration:

![Authentication side image](../src/assets/auth-side-image.png)

On mobile:
- Prioritize the authentication form.
- Hide or reposition the illustration where appropriate.
- Maintain accessible form controls.

#### Authentication Flows

Support:
- Login.
- Registration.
- Try Demo.
- Sign Out.

Provide appropriate form validation, loading states,
error feedback, and navigation between authentication
pages.

#### Authentication Behaviour

Authentication is simulated during the frontend-only
development phase.

Registration should create a local user profile and
workspace.

Login should allow users to access an existing local
profile through a simulated sign-in mechanism.

Try Demo should provide access to a preconfigured
workspace containing sample data.

Demo data must remain separate from registered
local profile data.

Do not collect or store real passwords, authentication
tokens, or sensitive credentials.

Do not present simulated authentication as secure
production authentication.

#### Future Authentication Features
- Real email and password authentication.
- Password recovery.
- Email verification.
- Social authentication.
- Two-factor authentication.

## Workspace Dashboard

### Purpose
The dashboard serves as the central overview of the workspace, helping users quickly understand project health, task progress, deadlines, risks, and recent activity.

### Layout
The dashboard should include:
- A persistent sidebar for navigation and workspace utilities
- A top section with summary cards and optional quick actions
- A main content area containing charts, planning widgets, activity feeds, and risk summaries

### Required Sections

#### 1. Sidebar
A sidebar should serve as the main navigation area and contain:
- Orbit branding/logo
- Navigation links (Overview / Dashboard, Projects, My Issues, All Issues, Backlog, Teams, Settings)
- Current workspace name and icon.
- Workspace switching is a future enhancement.
- Quick action button (Create Issue or New Project)
- User profile section
- Optional theme toggle or collapse control

#### 2. Summary Cards
A row of cards at the top should provide quick workspace metrics:
- Total Projects
- Total Issues
- In Progress Issues
- Completed Issues

#### 3. Workflow Status Chart
A donut chart should show how issues are distributed across statuses:
- Backlog
- Todo
- In Progress
- In Review
- Done

The chart should support drill-down interactions so clicking a segment opens the related tasks.

#### 4. Calendar and Milestones
A compact calendar should show relevant dates and highlighted deadlines.
A “View milestones & timeline” action should reveal or navigate to a condensed milestone/timeline view showing:
- upcoming deliverables
- launch dates
- milestone targets
- overdue tasks

#### 5. Recent Activity
A recent activity feed should display important workspace actions such as:
- issue created
- issue updated
- task assigned
- project created
- deadline changed

#### 6. Blocker & Risk Log

A dedicated section should surface:
- Blocked issues.
- Overdue incomplete issues.
- Manually flagged issue risks.
- At-risk and off-track projects.

Each item should clearly display its title,
reason, urgency, responsible member, and
relevant deadline, where applicable.

Clicking an issue should open the shared issue
detail drawer.

Clicking a project should open its Project
Details page.

Risk information should be derived from existing
issue and project records.

#### Extended Risk Features
- Overdue dependency detection.
- Automatic stalled issue detection.
- Automated project risk assessment.
- Predictive risk analysis.

#### 7. Interactive Filters

The dashboard should support:
- Project filter.
- Assignee filter.
- Date range filter.
- Clear filters action.

Apply filters only to widgets for which the
selected filters are relevant.

Clearly communicate the data scope of each widget.

Date-based filters should identify whether they
apply to creation dates, due dates, or activity dates.

Chart drill-downs should preserve the relevant
filters when opening the underlying issue collection.

All filtered data must be derived from existing
workspace records.

#### Extended Filtering Features
- Label or tag filtering.
- Saved dashboard filters.
- Advanced filter combinations.

#### 8. Role-Based Views and Exports
This is a future enhancement. The dashboard may later support different views for different roles and provide export/share functionality.

### Design Guidelines
- Minimal and professional appearance
- No gradients
- Slightly rounded corners
- Subtle borders
- Support light and dark mode
- Clear hierarchy and spacing
- Avoid overcrowding the dashboard
- Use reusable components
- Support responsive layouts

### MVP Scope
Include:
- sidebar
- summary cards
- donut chart
- compact calendar
- milestone/timeline entry point
- recent activity
- blocker & risk log
- basic filters

Postpone:
- advanced role-based customization
- export to PDF/CSV
- shareable dashboard links
- full advanced roadmap visualizations

## Projects Page

### Purpose
The Projects page serves as a centralized directory where users can create, view, organize, track, and manage all projects within their workspace.

### Layout
- Maintain the application's existing sidebar and top navigation.
- Display a page heading and brief description.
- Position a "New Project" button at the top right.
- Include a search bar, filter controls, and sorting options.
- Provide a toggle between Grid and list views ![List view reference](./design-references/project-list-view.jpg).
- Display projects in a responsive card grid by default.

### Project Filters
Allow users to filter projects by:
- All Projects
- Planned
- Active
- On Hold
- Completed
- Archived
- Project health
- Priority
- Project lead
- Team

### Project Cards
Each project card should contain:
- Project icon or identifier.
- Project title.
- Short project description.
- Project lifecycle status.
- Project health indicator.
- Priority indicator.
- Progress bar and completion percentage.
- Number of completed and total issues.
- Team member avatars.
- Target completion date.
- Three-dot action menu.

### Project Lifecycle Statuses
- Planned
- Active
- On Hold
- Completed
- Archived

### Project Health Indicators
- On Track: The project is progressing as expected.
- At Risk: The project requires attention to avoid delays.
- Off Track: The project is experiencing significant delays or challenges.

Project health and lifecycle status should be treated as separate properties.

Project health should initially be assigned manually by authorized users.

### Interactions
- Clicking a project card opens its Project Details page.
- Clicking "New Project" opens a project creation modal.
- The action menu provides options to edit, archive, or delete
  a project, depending on the user's permissions.
- Search, filtering, and sorting should update the displayed
  projects dynamically.
- Switching between grid and list views should preserve
  active filters.
- Destructive actions should require confirmation.

### Application States
- Loading state.
- Empty state when no projects exist.
- No-results state when filters return no matches.
- Error state with appropriate recovery options.


## Project Details Page

### Purpose
The Project Details page provides a dedicated environment for managing an individual project's objectives, issues, progress, team members, milestones, resources, risks, and activities.

### 1. Project Metadata and Status

Maintain a consistent project header across all project views.

The header should contain:
- Breadcrumb navigation.
- Project icon.
- Project title.
- Project lifecycle status.
- Project health indicator.
- Project priority.
- Project lead.
- Start date.
- Target completion date.
- Completion percentage.
- Quick issue creation button.
- Project management action menu.

Project progress should be calculated dynamically from the number of completed issues relative to the total number of issues within the project.

### 2. Project Navigation

Provide a horizontal tab navigation system that allows users to switch between different project views.

Tabs:
- Overview
- List
- Board
- Calendar (extended feature)
- Resources
- Activity

The project header should remain consistent when switching between tabs.

All issue-related views must use the same underlying data. Changes made in one view should automatically reflect in other relevant views.

### 3. Project Overview

The Overview tab should provide a summarized representation of the project's purpose, progress, members, and overall health.

Include the following sections:

#### Project Brief and Goals
Display an editable project brief outlining:
- Project summary.
- Problem being addressed.
- Project scope.
- Key objectives.
- Expected deliverables.
- Success criteria.

The project brief should be easily accessible without requiring users to open a separate document.

#### Project Statistics
Display summary metrics including:
- Total issues.
- Completed issues.
- In-progress issues.
- Outstanding issues.
- Overdue issues.
- Blocked issues.
- Overall completion percentage.

#### Project Progress
Provide a visual representation of project completion using progress bars or other simple data visualizations.

#### Team Roster
Display the people associated with the project.

Each member should be represented by:
- Profile avatar.
- Full name.
- Job title or specialization, where available.
- Project role.

Project roles may include:
- Project Lead.
- Contributor.
- Stakeholder.

Authorized users should be able to add or remove existing workspace members and manage their project responsibilities.

Project roles should remain separate from workspace-level permissions.

Actual email invitations and backend-enforced permissions are outside the initial implementation scope.

#### Milestones and Deliverables
Display upcoming significant project deadlines and achievements.

Each milestone should contain:
- Milestone title.
- Description.
- Target completion date.
- Responsible member.
- Completion status.

Milestone statuses:
- Upcoming.
- In Progress.
- Completed.
- Overdue (derived from the deadline and completion status).

Milestones may be displayed using a compact horizontal progress strip or a chronological list.

Project milestones should also appear in the workspace dashboard calendar and milestone feed.

#### Blockers and Risks
Display project-specific issues requiring attention, including:
- Blocked issues.
- Overdue issues.
- Manually flagged risks.

Each entry should display:
- Issue title and identifier.
- Reason for the blocker or risk.
- Assigned member.
- Priority.
- Relevant deadline.

Clicking an issue should open its detail drawer.

Automatic detection of stalled issues and overdue dependencies should be introduced later.

### 4. Issue List View

Display project issues in a structured, organized table.

Each issue row should contain:
- Issue identifier.
- Issue title.
- Issue type.
- Status.
- Priority.
- Assignee.
- Due date.
- Labels or tags.
- Action menu.

The List view should support:
- Inline issue creation.
- Search.
- Filtering.
- Sorting.
- Collapsible issue groups.
- Editing issue properties where appropriate.
- Opening the issue detail drawer.

Users should initially be able to group issues by:
- Status.
- Priority.
- Assignee.

Custom sections, phases, and sprint-based grouping are extended features.

### 5. Kanban Board

![Kanban reference](./design-references/kanban.jpg)

Display project issues in a visual Kanban board organized according to workflow statuses.

Board columns:
- Backlog.
- Todo.
- In Progress.
- In Review.
- Done.

Each column should contain:
- Status name and indicator.
- Number of issues.
- Issue cards.
- Inline issue creation button.

Each issue card should display:
- Issue identifier.
- Issue title.
- Issue type.
- Priority indicator.
- Labels or tags.
- Assignee avatar.
- Due date, where applicable.
- Subtask completion indicator, where applicable.
- Blocker indicator, where applicable.

#### Kanban Interactions
- Support drag-and-drop between columns.
- Support reordering issues within columns.
- Automatically update issue status when moved.
- Persist issue positions and status changes.
- Allow issue creation directly within a column.
- Open the issue detail drawer when a card is selected.
- Provide an accessible alternative to drag-and-drop.
- Support horizontal scrolling on smaller screens.

Changes made on the Kanban board should automatically reflect in the List view, project overview, workspace dashboard, and other relevant interfaces.

### 6. Search, Filter, Sort, and Group Controls

Provide a consistent toolbar beneath the project navigation tabs in applicable issue views.

The toolbar should contain:
- Search input.
- Filter button.
- Sort button.
- Group-by control, where applicable.
- Clear filters option.

#### Filtering Options
- Assignee.
- Priority.
- Status.
- Issue type.
- Due date.
- Labels or tags.

#### Sorting Options
- Issue title.
- Priority.
- Creation date.
- Last updated date.
- Due date.

Active filters should be visibly displayed and individually removable.

Where appropriate, preserve filters and view preferences when navigating between project views.

### 7. Issue Detail Drawer

Clicking an issue should open a slide-over panel from the right side of the screen while keeping the current project view visible.

The drawer should contain:

#### Header
- Issue identifier.
- Issue title.
- Expand to full-page view button.
- Action menu.
- Close button.

#### Issue Description
Display an editable description explaining the issue, its requirements, and any relevant information.

#### Issue Properties
- Status.
- Priority.
- Issue type.
- Assignee.
- Project.
- Due date.
- Labels or tags.
- Created date.
- Last updated date.

#### Subtasks
- Display subtasks associated with the issue.
- Allow users to create, edit, complete, and remove subtasks.
- Display subtask completion progress.

#### Blocker Information
- Allow authorized users to mark an issue as blocked.
- Provide a field for explaining the blocker.
- Display the blocker clearly until it has been resolved.

Being blocked should be treated as a separate issue property rather than an additional workflow status.

#### Drawer Interactions
- Allow users to edit issue information.
- Synchronize changes across all relevant application views.
- Preserve the user's current project view when closing
  the drawer.
- Provide an option to open the issue as a dedicated page.
- Use a full-screen issue view on smaller mobile devices.
- Support accessible keyboard navigation and focus management.

#### Extended Drawer Features
- Threaded comments.
- Checklists.
- Issue dependencies.
- Time tracking and time logs.
- Attachments.
- Detailed issue activity history.

### 8. Calendar View — Extended Feature

Provide a calendar-based representation of project issues, deadlines, and milestones.

The calendar should support:
- Monthly calendar view.
- Navigation between months.
- Highlighted issue deadlines.
- Highlighted milestone dates.
- Current date indicator.
- Overdue issue indicators.
- Viewing items associated with a selected date.
- Opening the issue detail drawer when an issue is selected.

The calendar must use the same underlying issue and milestone data as other project views.

A full project calendar is an extended feature and should not delay the implementation of the List and Kanban views.

### 9. Files and Resources

Provide a centralized section for accessing resources associated with the project.

Supported resource categories:
- Project documentation.
- Design references and mockups.
- GitHub repositories.
- Technical documentation.
- External links.
- Research materials.
- Meeting notes.
- Other project resources.

Each resource should display:
- Resource title.
- Resource category or type.
- Short description, where applicable.
- External link.
- Added date.
- Member who added the resource.
- Action menu.

#### Interactions
- Add a resource link.
- Edit resource information.
- Remove a resource.
- Open the associated resource.
- Search or filter resources where necessary.

For the initial version, resources should be stored as external links and associated metadata.

Actual file uploads, cloud storage, file previews, and attachment management are deferred to future versions.

### 10. Project Activity and Discussion

Provide an Activity tab that allows users to monitor important changes and events within the project.

#### Activity Feed
Automatically record relevant application actions such as:
- Project creation.
- Project information updates.
- Issue creation.
- Issue status changes.
- Issue priority changes.
- Issue assignments.
- Deadline changes.
- Member additions or removals.
- Resource additions.
- Milestone updates and completion.
- Blocker creation and resolution.

Each activity entry should display:
- Actor's avatar.
- Actor's name.
- Description of the action.
- Associated project, issue, or resource.
- Timestamp.

Display activities in reverse chronological order, with the most recent activities appearing first.

Activity records should be generated from actual application actions, with sample records provided for demo users.

#### Discussion Feed — Extended Feature
A project-wide discussion area may later support:
- Announcements.
- Team discussions.
- Questions and feedback.
- Decision logs.
- Threaded comments and replies.
- Manual project status updates.

Discussion functionality should remain simulated until real multi-user collaboration is introduced.


## Project Management — Design Guidelines

- Follow Orbit's established design tokens and visual identity.
- Maintain a clean, minimalist, and professional appearance.
- Use solid backgrounds and subtle borders.
- Avoid gradients, excessive shadows, and unnecessary
  decorative elements.
- Use slightly rounded corners.
- Maintain consistent typography, spacing, and iconography.
- Support both light and dark modes.
- Maintain consistent layouts across project tabs.
- Avoid overcrowding interfaces with excessive information.
- Use progressive disclosure for detailed information.
- Reuse existing components wherever appropriate.
- Maintain consistent interaction patterns across all views.
- Support desktop, tablet, and mobile layouts.
- Provide accessible keyboard navigation and focus indicators.
- Do not rely solely on color to communicate status or priority.
- Provide appropriate loading, empty, error, and no-results states.
- Display confirmation dialogs for destructive actions.
- Provide clear feedback following successful or failed operations.


## Project Management — Data and Behaviour Rules

- All project-related views must use a single source of truth.
- Project progress must be calculated from issue completion.
- Projects without issues should display 0% completion.
- Project health and lifecycle status must remain separate.
- Blocker information must remain separate from workflow status.
- Changes to issues must reflect across all relevant views.
- Project milestones must synchronize with the workspace dashboard.
- Project activity records must be generated from relevant actions.
- Application data must persist using localStorage.
- Management actions must respect simulated user permissions.
- Demo data and registered user data should remain separate.
- Do not store sensitive information or real authentication
  credentials in localStorage.
- Do not introduce backend-dependent functionality during
  the frontend-only development phase.


## Project Management — MVP Scope

The initial implementation should include:
- Projects directory.
- Project grid and list views.
- Project creation, editing, archiving, and deletion.
- Project metadata and health indicators.
- Project brief, objectives, and success criteria.
- Project statistics and progress tracking.
- Team roster and simulated project membership management.
- Issue List view.
- Kanban board with drag-and-drop.
- Issue search, filtering, sorting, and basic grouping.
- Issue detail drawer and full-page view.
- Subtask management.
- Basic blocker and risk tracking.
- Basic milestone tracking.
- Resource link management.
- Project activity feed.
- Responsive layouts.
- Light and dark themes.
- localStorage persistence.


## Project Management — Future Enhancements

The following features should be introduced after the core project management functionality has been completed:

- Full project Calendar view.
- Sprint management.
- Custom project phases and sections.
- Advanced roadmap and timeline visualizations.
- Issue dependencies.
- Automatic project health assessment.
- Automatic detection of stalled issues.
- Time tracking and time logs.
- Advanced checklists.
- File uploads and attachment management.
- Approval workflows.
- Project discussions and announcements.
- Threaded comments.
- Detailed issue activity history.
- Real member invitations.
- Backend-enforced authorization.
- Real-time team collaboration.
- Advanced reporting and exports.

Do not implement these extended features during the initial MVP unless explicitly approved.

## My Issues Page

### Purpose

The My Issues page provides a personalized workspace where
users can view, prioritize, organize, and manage issues
associated with them across multiple projects.

The page should help users identify urgent work, manage daily
responsibilities, and update their issues efficiently without
navigating through individual projects.

### 1. Page Layout

Maintain the application's existing sidebar and top navigation.

The page should contain:
- Page heading and brief description.
- Quick issue creation button.
- Personal issue navigation tabs.
- Personal summary indicators.
- Search, filter, sort, and grouping controls.
- Pinned issues section.
- Grouped issue list.
- Issue detail drawer.

The layout should prioritize productivity, readability,
and quick access to important information.

### 2. Personal Issue Tabs

Provide horizontal navigation tabs that allow users to switch
between different collections of their personal issues.

#### Assigned to Me
Display issues assigned to the currently active user.

Include incomplete issues from all accessible projects.

#### Created by Me
Display issues created by the currently active user,
regardless of the assigned member.

#### Recently Completed
Display issues assigned to the current user that were
recently marked as Done.

Initially, display issues completed within the last 30 days.

#### Mentioned / Watching — Extended Feature
Display issues where the current user:
- Has been mentioned in a comment or discussion.
- Has subscribed to issue updates.
- Is actively watching an issue.

This feature should be introduced after comments,
mentions, and issue subscriptions are implemented.

### 3. Personal Summary Indicators

Provide compact summary indicators showing:
- Total outstanding assigned issues.
- Issues in progress.
- Issues due today.
- Overdue issues.
- Recently completed issues.

Summary values should be calculated dynamically from the
current user's issue data.

Where appropriate, clicking a summary indicator should
filter the displayed issues.

Avoid large or unnecessarily decorative summary cards.

### 4. Smart Urgency Grouping

Automatically organize outstanding issues according to
their deadlines.

Default groups:
- Overdue.
- Due Today.
- Upcoming.
- No Due Date.

#### Overdue
Display incomplete issues whose due dates have passed.

#### Due Today
Display incomplete issues whose due dates match the
current local calendar date.

#### Upcoming
Display incomplete issues with future due dates.

Sort upcoming issues by their nearest deadlines by default.

#### No Due Date
Display incomplete issues that do not have assigned deadlines.

#### Recently Completed
Completed issues should appear in the Recently Completed
tab rather than urgency-based groups.

Each group should contain:
- Group heading.
- Issue count.
- Expand and collapse control.
- Associated issue rows.

Completed issues must not appear as overdue, regardless
of their original deadlines.

### 5. Personal Focus and Pinned Issues

Provide a dedicated Pinned Issues section above the
main issue list.

Users should be able to:
- Pin important issues.
- Unpin issues.
- Manually reorder pinned issues.
- Quickly access pinned issues from different projects.

Pinned issues should remain associated with their original
projects and should not create duplicate issue records.

Pinning an issue must not change its workflow status,
priority, deadline, or project assignment.

Pinning and ordering preferences should be specific to
the current user and persist across browser sessions.

#### Extended Focus Features
- Personal daily work planning.
- Dedicated Today view.
- Snooze or defer issues.
- Personal reminders.
- Focus mode.

Snoozing an issue should not automatically modify its
actual deadline or workflow status.

### 6. Issue List

Display personal issues in a compact, structured list.

Each issue row should contain:
- Unique issue identifier.
- Issue type icon.
- Issue title.
- Workflow status.
- Priority indicator.
- Project name or context indicator.
- Due date, where applicable.
- Subtask completion indicator, where applicable.
- Blocker indicator, where applicable.
- Pin or unpin control.
- Additional actions menu.

Keep issue rows compact while maintaining sufficient
spacing and readable information.

### 7. Cross-Project Context

Since personal issues may originate from multiple projects,
each issue should clearly identify its associated project.

Display relevant context using compact labels or indicators.

Initial context:
- Project name.
- Project icon or color.
- Issue identifier.

Extended context:
- Sprint.
- Epic.
- Project phase.
- Milestone association.

Do not introduce sprint or epic indicators before their
underlying functionality exists.

### 8. Inline Quick Actions

Allow users to perform common operations directly from
an issue row without opening the issue detail drawer.

Supported actions:
- Change issue status.
- Update issue priority.
- Mark an issue as Done.
- Pin or unpin an issue.
- Update due date, where permitted.
- Open additional actions.

Inline editing controls should only be available when
the current user has permission to perform the operation.

Display appropriate feedback when an operation succeeds
or fails.

#### Extended Quick Actions
- Log time.
- Snooze an issue.
- Add quick comments.
- Update sprint assignment.

### 9. Search, Filter, Sort, and Group Controls

Provide a compact toolbar containing:
- Search input.
- Filter button.
- Sort button.
- Group-by control.
- Clear filters option.

#### Search
Allow users to search by:
- Issue title.
- Issue identifier.
- Project name.

#### Filters
- Project.
- Status.
- Priority.
- Issue type.
- Due date.
- Labels or tags.
- Blocker status.

#### Sorting
- Deadline.
- Priority.
- Issue title.
- Creation date.
- Last updated date.

#### Grouping
- Deadline or urgency.
- Project.
- Status.
- Priority.
- No grouping.

Default grouping should be based on urgency for
outstanding assigned issues.

Active filters should be visibly displayed and
individually removable.

### 10. Issue Detail Drawer

Selecting an issue should open the shared issue detail
drawer from the right side of the screen.

The drawer should:
- Display complete issue information.
- Support editing according to user permissions.
- Provide access to subtasks and blocker information.
- Provide an option to expand into a full-page issue view.
- Preserve the current tab, filters, grouping, and scroll
  position when closed.

Reuse the same issue detail drawer implemented for
the Project Details page.

Do not create a separate issue detail implementation
specifically for the My Issues page.

### 11. Application States

Provide appropriate states for:
- Loading personal issues.
- No assigned issues.
- No overdue issues.
- No pinned issues.
- No recently completed issues.
- No matching search or filter results.
- Unsuccessful data retrieval.
- Failed issue updates.

Empty states should provide helpful guidance without
unnecessary illustrations or decorative elements.

### 12. Responsive Behaviour

- Maintain a structured list layout on desktop.
- Reduce nonessential visible metadata on smaller screens.
- Preserve access to important quick actions.
- Allow navigation tabs to scroll horizontally when necessary.
- Present issue details as a full-screen view on mobile.
- Maintain accessible touch targets and keyboard navigation.

### My Issues — Design Guidelines

- Follow Orbit's established design tokens.
- Maintain a minimal, professional appearance.
- Prioritize urgent and important information.
- Use subtle borders and slightly rounded corners.
- Avoid gradients and excessive shadows.
- Support light and dark modes.
- Use consistent workflow status and priority indicators.
- Use color, icons, and text together to communicate urgency.
- Avoid excessive visual decoration.
- Reuse shared issue components and interaction patterns.

### My Issues — Data and Behaviour Rules

- Display issues associated with the currently active user.
- Only display issues from accessible projects.
- Personal issue collections must be derived from existing
  workspace issue records.
- Do not create separate copies of personal issues.
- Overdue status must be calculated dynamically.
- Record when an issue enters the Done status to support
  recently completed issue filtering.
- If an issue is reopened, it must no longer appear in
  the Recently Completed collection.
- Pinned issue preferences must be user-specific.
- Issue updates must synchronize across all relevant views.
- Application data and personal preferences must persist
  using localStorage.
- Respect simulated user permissions.

### My Issues — MVP Scope

- Assigned to Me tab.
- Created by Me tab.
- Recently Completed tab.
- Personal summary indicators.
- Urgency-based issue grouping.
- Collapsible issue groups.
- Personal pinned issues.
- Manual ordering of pinned issues.
- Cross-project context indicators.
- Inline status and priority updates.
- Search, filtering, sorting, and grouping.
- Shared issue detail drawer.
- Responsive layouts.
- Light and dark themes.
- localStorage persistence.

### My Issues — Future Enhancements

- Mentioned / Watching tab.
- Issue subscriptions.
- Personal daily planning.
- Snooze and defer functionality.
- Personal reminders.
- Time tracking.
- Sprint and epic context.
- Advanced focus mode.
- Personalized productivity analytics.

Do not implement extended features during the initial
MVP unless explicitly approved.

## All Issues Page

### Purpose

The All Issues page provides a centralized environment for
viewing, searching, organizing, and managing issues across
all accessible workspace projects.

The page should enable users to locate specific issues,
monitor development activities, identify outstanding work,
and perform efficient issue management operations.

Unlike the My Issues page, this page focuses on
workspace-wide issue visibility rather than personal
responsibilities.

### 1. Page Layout

Maintain the application's existing sidebar and top navigation.

The page should contain:
- Page heading and brief description.
- Prominent "New Issue" button.
- Issue navigation or view tabs.
- Search and filtering toolbar.
- Sorting and grouping controls.
- Display configuration controls.
- Structured issue table.
- Row selection controls.
- Contextual bulk actions toolbar.
- Issue detail drawer.

The interface should prioritize information density,
readability, and efficient issue management.

### 2. Issue Views

Provide predefined views that allow users to quickly access
commonly used issue collections.

Initial views:
- All Issues.
- Open Issues.
- In Progress.
- Completed Issues.
- Unassigned Issues.
- Overdue Issues.
- Blocked Issues.

Each view should be derived from the same underlying
workspace issue data.

Switching between views should not create duplicate
issue records.

Archived project issues should be excluded from default
active-work views and remain accessible through appropriate
filters.

### 3. Issue Table

Display issues in a structured and responsive table.

Default columns:
- Selection checkbox.
- Issue identifier.
- Issue type.
- Issue title.
- Project.
- Status.
- Priority.
- Assignee.
- Due date.
- Labels or tags.
- Additional actions menu.

Additional metadata columns:
- Created by or reporter.
- Creation date.
- Last updated date.
- Completion date.
- Subtask progress.
- Blocker indicator.

Extended metadata columns:
- Story points.
- Sprint.
- Epic.
- Comment count.
- Time logged.
- Dependency information.

Do not display metadata for functionality that has not
yet been implemented.

### 4. Issue Metadata and Identifiers

Every issue should have a clear and unique human-readable
identifier.

Example identifiers:
- ORB-001.
- ORB-024.
- WEB-104.
- API-032.

Issue identifiers should remain consistent across all
application views.

Each issue should also display an appropriate type icon.

Supported issue types:
- Feature.
- Bug.
- Improvement.
- Task.

Use consistent indicators for:
- Issue type.
- Workflow status.
- Priority.
- Blocker status.
- Subtask completion.
- Project association.

Metadata should remain visually compact and should not
overwhelm the issue title.

### 5. Search and Multi-Facet Filtering

Provide a consistent search and filtering toolbar.

The search functionality should support:
- Issue title.
- Issue identifier.
- Issue description.
- Project name.

#### Filtering Options
- Project.
- Assignee.
- Reporter or creator.
- Workflow status.
- Priority.
- Issue type.
- Labels or tags.
- Blocker status.
- Assignment status.
- Creation date.
- Last updated date.
- Due date.

Assignment status filters should include:
- Assigned.
- Unassigned.

Date filtering should support:
- Specific dates.
- Date ranges.
- Overdue.
- Due today.
- Upcoming deadlines.
- No due date.

#### Multi-Facet Filtering Behaviour

Allow users to combine filters from different categories.

For example:
- Project: Orbit Web Application.
- Issue type: Bug.
- Priority: High.
- Status: In Progress.

Only issues satisfying the combined filter conditions
should be displayed.

Multiple selected values within a single filter category
should use OR logic.

Different filter categories should use AND logic.

Active filters should:
- Be displayed as removable filter indicators.
- Update the issue collection dynamically.
- Display the number of matching issues.
- Support individual removal.
- Provide a Clear All option.

Where appropriate, preserve active filters in URL
search parameters.

#### Extended Filtering Options
- Sprint.
- Epic.
- Story points.
- Dependencies.
- Time logged.
- Advanced query syntax.
- Relative date conditions.

### 6. Sorting and Grouping

#### Sorting Options

Allow users to sort issues by:
- Issue identifier.
- Issue title.
- Priority.
- Status.
- Creation date.
- Last updated date.
- Due date.
- Project.
- Assignee.

Sorting should support ascending and descending order
where appropriate.

#### Grouping Options

Allow users to group issues by:
- Project.
- Assignee.
- Status.
- Priority.
- Issue type.
- No grouping.

Each issue group should contain:
- Group heading.
- Issue count.
- Expand and collapse control.
- Associated issue rows.

Grouping should operate on the currently filtered issue
collection rather than the entire workspace dataset.

Extended grouping options may include sprint,
epic, milestone, and project phase.

### 7. Saved Views and Custom Filters

#### Extended Feature

Allow users to save frequently used filter, sort, and
grouping configurations as reusable views.

Example saved views:
- Unassigned High-Priority Bugs.
- Ready for QA.
- Overdue Frontend Issues.
- Recently Updated Issues.
- Stale Issues — Not Updated in 14 Days.
- Blocked Backend Issues.

Each saved view should contain:
- View name.
- Selected filters.
- Sorting configuration.
- Grouping configuration.
- Visible column configuration, where supported.
- Display density preference.

Users should be able to:
- Create saved views.
- Rename saved views.
- Update saved view configurations.
- Duplicate saved views.
- Delete saved views.
- Switch between saved views.

Saved views should initially be personal to the
current user and persist across browser sessions.

Shared workspace views may be introduced when real
multi-user collaboration becomes available.

Saved views should be implemented after the underlying
search, filtering, sorting, and grouping functionality
is stable.

### 8. Row Selection and Bulk Actions

Provide checkboxes that allow users to select multiple
issues simultaneously.

Selection controls should support:
- Selecting individual issues.
- Deselecting individual issues.
- Selecting all currently visible issues.
- Clearing the current selection.
- Displaying the number of selected issues.

The selection scope must be clearly communicated
to prevent unintended modifications.

#### Contextual Bulk Actions Toolbar

Display a contextual toolbar when one or more issues
are selected.

The toolbar should contain:
- Number of selected issues.
- Change status action.
- Change priority action.
- Assign or reassign action.
- Clear selection action.

Bulk actions must respect the current user's permissions.

Display appropriate feedback following successful
or unsuccessful bulk operations.

When only some selected issues can be updated,
clearly communicate which operations succeeded or failed.

#### Extended Bulk Actions
- Add or remove labels.
- Change due dates.
- Move issues between projects.
- Move issues to a sprint.
- Archive selected issues.
- Delete selected issues.

Destructive bulk operations must require explicit
confirmation.

Do not implement bulk deletion during the initial MVP
unless explicitly approved.

### 9. Customizable Columns and Display Density

Provide display configuration controls that allow users
to adjust how issue information is presented.

#### Column Visibility

Allow users to show or hide supported metadata columns.

The issue identifier, issue title, and essential
interaction controls should remain visible.

Extended column configuration may support:
- Drag-and-drop column reordering.
- Resizable columns.
- Frozen columns.
- Custom column configurations.

#### Display Density

Provide the following display options:
- Compact.
- Comfortable.

Compact mode should display more issue rows using
reduced vertical spacing.

Comfortable mode should provide additional spacing
for improved readability.

Column visibility and display density preferences
should persist across browser sessions.

Use comfortable density as the default.

### 10. Inline Issue Management

Allow users to perform common issue management
operations directly from the issue table.

Supported operations:
- Update status.
- Update priority.
- Change assignee.
- Update deadline, where permitted.
- Open issue details.
- Access the issue actions menu.

The issue actions menu may contain:
- Open issue.
- Edit issue.
- Copy issue identifier.
- Copy issue link.
- Delete issue, where permitted.

Editing controls must respect simulated permissions.

Copied issue links should open the corresponding issue
within the same locally available workspace.

They should not be presented as publicly accessible
collaboration links.

### 11. Quick Issue Creation

Provide a prominent "New Issue" button near the
page heading.

Selecting the button should open the shared issue
creation form.

The form should allow users to specify:
- Issue title.
- Description.
- Project.
- Issue type.
- Status.
- Priority.
- Assignee.
- Due date.
- Labels or tags.

After successful creation:
- Persist the issue.
- Update the issue table and relevant application views.
- Display a success notification.
- Preserve the user's current filters and view settings.

If the new issue does not satisfy the current filters,
inform the user that the issue was created successfully
but is not visible in the current view.

#### Extended Quick Creation Features
- Keyboard shortcut for issue creation.
- Inline issue creation.
- Duplicate existing issue.
- Issue creation templates.

Keyboard shortcuts must not interfere with text inputs,
browser shortcuts, or accessibility controls.

### 12. Issue Detail Drawer

Selecting an issue should open the shared issue detail
drawer without navigating away from the All Issues page.

The drawer should:
- Display complete issue information.
- Support authorized editing.
- Display subtasks and blocker information.
- Provide an option to expand into a dedicated page.
- Preserve active filters, grouping, selection,
  and scroll position when closed.

Reuse the existing issue detail drawer and issue
management components.

### 13. Import and Export

#### Extended Feature

Allow authorized users to export issue information
for external reporting and data analysis.

Potential export formats:
- CSV.
- JSON.

Users should be able to choose whether to export:
- All accessible issues.
- Currently filtered issues.
- Selected issues.

Exports should clearly identify their data scope.

#### Future Import Functionality

Allow users to import issue records from supported
file formats.

Import functionality should include:
- CSV or JSON file selection.
- Data validation.
- Column mapping.
- Duplicate detection.
- Import preview.
- Confirmation before saving.
- Import success and failure summaries.

Import and export functionality should not delay
the implementation of core issue management.

### 14. Application States

Provide appropriate states for:
- Loading issues.
- No workspace issues.
- No matching search results.
- Empty predefined views.
- Empty saved views.
- Failed issue retrieval.
- Failed individual updates.
- Failed bulk operations.
- Restricted management permissions.

Provide meaningful recovery actions where applicable.

### 15. Responsive Behaviour

- Display a full structured table on desktop.
- Support horizontal scrolling on smaller screens.
- Prioritize essential columns on mobile devices.
- Present additional metadata through the issue detail drawer.
- Maintain accessible selection and editing controls.
- Allow navigation tabs to scroll horizontally.
- Provide sufficient touch targets.
- Present issue details in a full-screen mobile view.

### All Issues — Design Guidelines

- Follow Orbit's established design tokens.
- Maintain a clean, minimalist, and professional appearance.
- Prioritize readability and efficient issue management.
- Use solid backgrounds and subtle borders.
- Avoid gradients and excessive shadows.
- Use slightly rounded corners.
- Maintain consistent row heights and spacing.
- Use subtle hover and selected-row indicators.
- Clearly distinguish selected and unselected issues.
- Support light and dark modes.
- Use consistent icons, labels, and status indicators.
- Avoid relying solely on color to communicate information.
- Support accessible keyboard navigation.
- Reuse shared issue components wherever appropriate.

### All Issues — Data and Behaviour Rules

- Display only issues accessible to the current user.
- All issue views must use a single source of truth.
- Search and filters must operate on existing issue records.
- Issue counts must be calculated dynamically.
- Issue identifiers must remain unique and consistent.
- Grouping and sorting must not modify stored issue records.
- Bulk actions must respect simulated user permissions.
- Selected issue IDs must remain accurate when filters change.
- Hidden selected issues must not be modified without
  the user's knowledge.
- Destructive operations must require confirmation.
- Issue changes must synchronize across all related views.
- Saved views and display preferences should be user-specific.
- Application data must persist using localStorage.
- Do not introduce backend-dependent functionality during
  the frontend-only development phase.

### All Issues — MVP Scope

- Workspace-wide issue directory.
- Predefined issue views.
- Structured issue table.
- Issue metadata and unique identifiers.
- Text search.
- Multi-facet filtering.
- Sorting and basic grouping.
- Collapsible issue groups.
- Row selection.
- Basic bulk status, priority, and assignment updates.
- Basic column visibility controls.
- Compact and comfortable display density.
- Inline issue management.
- Quick issue creation.
- Shared issue detail drawer.
- Responsive layouts.
- Light and dark themes.
- localStorage persistence.

### All Issues — Future Enhancements

- Saved views and custom filters.
- Advanced query language.
- Sprint and epic filtering.
- Advanced relative date filtering.
- Advanced bulk operations.
- Bulk deletion.
- Column reordering and resizing.
- Keyboard shortcuts.
- Issue templates.
- CSV and JSON export.
- CSV and JSON import.
- Shared workspace views.
- Advanced reporting.
- Table virtualization for large datasets.
- Real-time issue synchronization.

Do not implement extended features during the initial
MVP unless explicitly approved.

## Backlog Page

### Purpose

The Backlog page serves as a centralized planning and
prioritization environment where users can capture, review,
refine, organize, and prioritize future work across workspace
projects.

Unlike the All Issues page, which focuses on overall issue
management, the Backlog page focuses on preparing issues
for active development.

### 1. Page Layout

Maintain the application's existing sidebar and top navigation.

The page should contain:
- Page heading and brief description.
- Add Issue button.
- Backlog summary indicators.
- Backlog navigation tabs.
- Project selection control.
- Search, filter, sort, and grouping controls.
- Collapsible refinement sections.
- Prioritized issue list.
- Row selection controls.
- Contextual bulk actions toolbar.
- Shared issue detail drawer.

The layout should prioritize planning, organization,
readability, and efficient issue prioritization.

### 2. Backlog Summary Indicators

Provide compact summary cards or indicators displaying:
- Total backlog issues.
- High and urgent priority issues.
- Issues requiring refinement.
- Issues ready for development.

Summary values should be calculated dynamically from
the current backlog data.

Clicking a summary indicator should filter the displayed
issues where appropriate.

### 3. Backlog Navigation Tabs

Provide navigation tabs that allow users to switch between
different collections of backlog issues.

Tabs:
- All Backlog Issues.
- Untriaged.
- Needs Refinement.
- Ready for Development.

All collections must be derived from existing workspace
issue records rather than separate datasets.

### 4. Issue Triage and Refinement

Introduce refinement statuses to indicate how prepared
an issue is for active development.

#### Untriaged
Issues that have been added to the backlog but have not
yet been reviewed or evaluated.

These may include:
- Feature requests.
- Bug reports.
- Improvement suggestions.
- Technical tasks.
- New requirements.

#### Needs Refinement
Issues that require additional preparation before
development can begin.

Reasons may include:
- Incomplete requirements.
- Unclear descriptions.
- Undefined acceptance criteria.
- Unresolved questions.
- Unclear scope.
- Existing blockers.

#### Ready for Development
Issues that have been reviewed and are sufficiently
defined to move into active development.

These issues should generally have:
- A clear title and description.
- An associated project.
- An appropriate issue type.
- An assigned priority.
- Defined requirements or acceptance criteria,
  where applicable.

Refinement status should be managed manually by
authorized users.

Refinement status must remain separate from the
main issue workflow status.

### 5. Backlog Issue List

Display backlog issues in a compact, structured list.

Each issue row should contain:
- Drag handle.
- Selection checkbox.
- Unique issue identifier.
- Issue type icon.
- Issue title.
- Project name or context indicator.
- Priority indicator.
- Refinement status.
- Assignee avatar, where applicable.
- Due date, where applicable.
- Labels or tags.
- Blocker indicator, where applicable.
- Subtask completion indicator, where applicable.
- Additional actions menu.

Avoid overcrowding issue rows with unnecessary information.

### 6. Manual Prioritization and Ranking

Allow authorized users to manually arrange backlog issues
according to their intended order of implementation.

Supported interactions:
- Drag-and-drop reordering.
- Move an issue higher or lower.
- Move an issue to the top or bottom of its ranking group.
- Persist issue ranking across browser sessions.
- Provide accessible alternatives to drag-and-drop.

Backlog rank and issue priority must remain separate.

Priority represents the importance or urgency of an issue,
while backlog rank represents its intended implementation order.

Reordering an issue should not automatically change its
priority, deadline, or workflow status.

Manual ranking should initially operate within individual
projects and refinement groups.

Enable drag-and-drop ranking only when manual sorting
is active and the ranking scope is clearly defined.

### 7. Collapsible Issue Grouping

Allow users to organize backlog issues into collapsible
sections.

Default groups:
- Ready for Development.
- Needs Refinement.
- Untriaged.

Additional grouping options:
- Project.
- Priority.
- Assignee.
- Issue type.
- No grouping.

Each group should contain:
- Group heading.
- Issue count.
- Expand and collapse control.
- Associated issue rows.
- Inline issue creation button.

Moving an issue between refinement groups should update
its refinement status where permitted.

Other grouping arrangements should not modify issue
properties unless explicitly supported by the interaction.

### 8. Search, Filter, Sort, and Group Controls

Provide a consistent toolbar above the backlog issue list.

The toolbar should contain:
- Search input.
- Project selection control.
- Filter button.
- Sort button.
- Group-by control.
- Clear filters option.

#### Search

Allow users to search by:
- Issue title.
- Issue identifier.
- Issue description.
- Project name.

#### Filtering Options

- Project.
- Refinement status.
- Priority.
- Issue type.
- Assignee.
- Labels or tags.
- Due date.
- Blocker status.
- Assignment status.

Assignment status should support assigned and unassigned
issues.

#### Sorting Options

- Manual backlog ranking.
- Priority.
- Issue title.
- Creation date.
- Last updated date.
- Due date.

Manual backlog ranking should be the default sorting mode.

Active filters should be clearly displayed, individually
removable, and dynamically applied to the issue list.

Reuse the shared issue filtering, sorting, and grouping
functionality.

### 9. Quick Issue Creation

Provide a prominent "Add Issue" button near the page heading.

Allow users to capture new work without requiring every
issue property to be completed immediately.

The issue creation form should support:
- Issue title.
- Project.
- Description.
- Issue type.
- Priority.
- Assignee, where applicable.
- Due date, where applicable.
- Labels or tags.

New issues created from the Backlog page should default to:
- Workflow status: Backlog.
- Refinement status: Untriaged.

When an issue is created within a specific refinement
group, its refinement status may be preselected.

Support inline issue creation within appropriate groups.

After successful creation:
- Persist the issue.
- Update relevant application views.
- Display a success notification.
- Preserve the current backlog view and filters.

Reuse the existing shared issue creation form.

### 10. Inline Quick Actions

Allow authorized users to perform common operations
directly from issue rows.

Supported actions:
- Change priority.
- Change refinement status.
- Assign or reassign an issue.
- Update due date.
- Adjust backlog ranking.
- Move an issue to Todo.
- Open the issue detail drawer.
- Access additional issue actions.

Display appropriate feedback following successful
or unsuccessful operations.

### 11. Moving Issues into Active Development

Provide a "Move to Todo" action that allows reviewed
backlog issues to enter active development.

This action should change the issue's workflow status
from Backlog to Todo.

After the issue has been moved:
- Remove it from the default Backlog view.
- Display it in the Todo column of the Kanban board.
- Update the All Issues page.
- Update the My Issues page, where applicable.
- Update relevant project statistics.
- Update the workspace dashboard.
- Generate an appropriate activity record.

Issues marked as Ready for Development should be
prioritized for this operation.

Display a warning when an untriaged or unrefined issue
is moved into active development.

Issues may also be moved back to the Backlog when work
is postponed or requires further planning.

Do not create duplicate issue records when moving
issues between workflow statuses.

### 12. Row Selection and Bulk Actions

Provide selection checkboxes that allow users to manage
multiple backlog issues simultaneously.

Selection controls should support:
- Selecting individual issues.
- Selecting all currently visible issues.
- Deselecting issues.
- Clearing the current selection.
- Displaying the number of selected issues.

Display a contextual bulk actions toolbar when one
or more issues are selected.

Supported bulk actions:
- Change priority.
- Change refinement status.
- Assign or reassign issues.
- Move selected issues to Todo.
- Clear selection.

Bulk operations must respect simulated user permissions.

Clearly communicate the scope of selected issues
before applying changes.

Destructive bulk operations should require confirmation
and are deferred to future versions.

### 13. Issue Detail Drawer

Selecting a backlog issue should open the shared issue
detail drawer from the right side of the screen.

In addition to standard issue information, the drawer
should provide access to:
- Refinement status.
- Issue requirements.
- Acceptance criteria, where applicable.
- Subtasks.
- Blocker information.
- Relevant project information.

Acceptance criteria may initially be included within
the issue description rather than implemented as a
separate management system.

Authorized users should be able to edit issue information
and refinement status directly from the drawer.

The drawer should:
- Preserve the current backlog view when opened.
- Preserve filters, grouping, and scroll position when closed.
- Support accessible keyboard navigation.
- Provide an option to expand into a dedicated issue page.

Reuse the existing shared issue detail drawer.

### 14. Effort Estimation — Extended Feature

Allow development teams to estimate the effort required
to complete backlog issues.

Potential estimation methods:
- Story points.
- Estimated hours.
- Relative complexity.

Effort estimation should support future sprint planning,
workload management, and team capacity planning.

Do not introduce estimation controls before the underlying
functionality has been implemented.

### 15. Sprint Planning — Extended Feature

Once sprint management has been implemented, allow users
to allocate backlog issues to development sprints.

Future functionality may include:
- Creating upcoming sprints.
- Defining sprint goals.
- Setting sprint start and end dates.
- Moving backlog issues into sprints.
- Removing issues from sprints.
- Reordering issues within sprints.
- Calculating estimated sprint workload.
- Comparing workload against team capacity.
- Managing incomplete issues when a sprint ends.

Sprint membership must remain separate from an issue's
workflow status.

During the initial MVP, issues should move directly
from Backlog to Todo without requiring sprint allocation.

### 16. Application States

Provide appropriate states for:
- Loading backlog issues.
- Empty backlog.
- Empty refinement groups.
- No issues ready for development.
- No matching search or filter results.
- Failed issue creation.
- Failed issue updates.
- Failed ranking operations.
- Failed bulk operations.
- Restricted management permissions.

Empty states should provide helpful guidance and
appropriate quick actions.

### 17. Responsive Behaviour

- Maintain a structured issue list on desktop.
- Reduce nonessential metadata on smaller screens.
- Allow toolbar controls to wrap or collapse.
- Allow navigation tabs to scroll horizontally.
- Preserve access to important quick actions.
- Provide alternatives to drag-and-drop on mobile.
- Maintain accessible selection controls.
- Present issue details in a full-screen mobile view.
- Maintain sufficient spacing and accessible touch targets.


## Backlog — Design Guidelines

- Follow Orbit's established design tokens and visual identity.
- Maintain a clean, minimalist, and professional appearance.
- Prioritize planning, readability, and organization.
- Use compact and readable issue rows.
- Use solid backgrounds and subtle borders.
- Avoid gradients and excessive shadows.
- Maintain slightly rounded corners.
- Clearly distinguish refinement sections.
- Display consistent priority and refinement indicators.
- Use subtle hover and selected-row states.
- Provide clear visual feedback during drag-and-drop.
- Do not rely solely on color to communicate information.
- Support both light and dark modes.
- Support desktop, tablet, and mobile layouts.
- Maintain accessible keyboard navigation and focus indicators.
- Reuse shared issue management components.
- Avoid unnecessary duplication of existing application
  layouts and functionality.


## Backlog — Data and Behaviour Rules

- Use existing workspace issue records as the single
  source of truth.
- Display issues whose workflow status is Backlog.
- Exclude issues from archived projects by default.
- Only display issues accessible to the current user.
- Keep refinement status separate from workflow status.
- Keep backlog ranking separate from issue priority.
- Maintain consistent ranking within each project and
  refinement group.
- When moving an issue to another refinement group,
  assign it a valid rank within the destination group.
- Filtering and sorting must not unintentionally modify
  stored ranking values.
- Calculate summary indicators dynamically.
- Moving an issue to Todo must update the existing record.
- Synchronize issue changes across all relevant views.
- Generate activity records for relevant backlog operations.
- Preserve view preferences where appropriate.
- Respect simulated user permissions.
- Persist application data using localStorage.
- Keep demo data separate from registered user data.
- Do not introduce backend-dependent functionality
  during the frontend-only development phase.


## Backlog — MVP Scope

The initial implementation should include:
- Workspace-wide backlog directory.
- Backlog summary indicators.
- Backlog navigation tabs.
- Project selection control.
- Issue triage and refinement statuses.
- Collapsible refinement groups.
- Structured backlog issue list.
- Manual issue ranking.
- Drag-and-drop prioritization.
- Search, filtering, sorting, and basic grouping.
- Quick issue creation.
- Inline issue management.
- Row selection.
- Basic bulk operations.
- Moving issues into active development.
- Shared issue detail drawer.
- Responsive layouts.
- Light and dark themes.
- localStorage persistence.


## Backlog — Future Enhancements

The following features should be introduced after the
core backlog functionality has been completed:

- Story points.
- Effort estimation.
- Sprint planning and management.
- Team capacity planning.
- Epic management.
- Custom project phases and sections.
- Advanced acceptance criteria management.
- Issue dependency visualization.
- Saved backlog views.
- Automated stale issue detection.
- Advanced prioritization frameworks.
- Release planning.
- Backlog analytics.
- Advanced bulk operations.
- AI-assisted issue refinement and prioritization.
- Real-time team collaboration.

Do not implement these extended features during the
initial MVP unless explicitly approved.

## Teams Page

### Purpose

The Teams page serves as a centralized environment for
organizing workspace members, managing teams, assigning
responsibilities, and monitoring team activities.

The page should help users understand how the workspace
is structured, who belongs to each team, and which
projects each team is responsible for.

### 1. Page Layout

Maintain the application's existing sidebar and top navigation.

The page should contain:
- Page heading and brief description.
- New Team button.
- Team summary indicators.
- Team navigation tabs.
- Search, filter, and sort controls.
- Grid and list view toggle.
- Team cards or structured team table.
- Workspace members directory.

The layout should prioritize organization, readability,
and efficient team management.

### 2. Team Summary Indicators

Provide compact summary cards displaying:
- Total teams.
- Total workspace members.
- Active projects.
- Unassigned workspace members.

Summary values should be calculated dynamically from
existing workspace data.

Workspace members belonging to multiple teams should
not be counted more than once in workspace-wide totals.

### 3. Team Navigation Tabs

Provide navigation tabs allowing users to switch between
different team and member collections.

Tabs:
- All Teams.
- My Teams.
- Members.
- Archived Teams.

#### All Teams

Display all teams accessible to the current user.

#### My Teams

Display teams to which the current user belongs.

#### Members

Display a centralized directory of workspace members,
including members who have not been assigned to a team.

#### Archived Teams

Display teams that are no longer actively operating.

Archived teams should be excluded from default active
team views without deleting their historical records.

### 4. Team Cards

Display teams in a responsive card grid by default.

Each team card should contain:
- Team icon or identifier.
- Team name.
- Short team description.
- Team lead.
- Number of members.
- Number of associated projects.
- Member avatars.
- Team status.
- Three-dot action menu.

An optional View Team action may be included.

Clicking a team card should navigate to its dedicated
Team Details page.

The action menu should provide authorized users with
options to edit, archive, restore, or delete a team.

### 5. Team Creation and Management

Provide a prominent New Team button near the page heading.

Selecting the button should open a team creation form.

The form should support:
- Team name.
- Team identifier.
- Team description.
- Team icon or representative color.
- Team lead.
- Initial team members.

The team name and identifier should be validated
for uniqueness within the workspace.

Authorized users should be able to:
- Create teams.
- Edit team information.
- Assign or change the team lead.
- Add existing workspace members.
- Remove team members.
- Archive teams.
- Restore archived teams.
- Delete teams where appropriate.

Destructive actions should require confirmation.

Deleting or archiving a team must not automatically
delete its associated projects, issues, or workspace
member accounts.

A team with associated projects should not be deleted
until those projects have been appropriately reassigned.

### 6. Team Search, Filter, and Sort Controls

Provide a toolbar containing:
- Search input.
- Filter button.
- Sort button.
- Grid and list view toggle.
- Clear filters option.

#### Search

Allow users to search by:
- Team name.
- Team identifier.
- Team description.
- Team lead.

#### Filtering Options

- Team status.
- Team lead.
- Team membership.
- Associated project.

#### Sorting Options

- Team name.
- Creation date.
- Last updated date.
- Number of members.
- Number of associated projects.

Active filters should be visibly displayed and
individually removable.

Switching between grid and list views should preserve
the current search and filter settings.

### 7. Workspace Members Directory

The Members tab should provide a structured directory
of all accessible workspace members.

Each member row should contain:
- Profile avatar.
- Full name.
- Email address.
- Job title or specialization, where available.
- Workspace role.
- Associated teams.
- Account or membership status.
- Additional actions menu.

The directory should support:
- Member search.
- Filtering by team.
- Filtering by workspace role.
- Filtering by membership status.
- Sorting by name.
- Viewing member information.
- Assigning members to teams.
- Managing simulated workspace permissions.

Users may belong to multiple teams.

Removing a member from a team must not remove them
from the workspace or their other teams.

### 8. Member Invitations

Provide an Add Member action for authorized users.

During the frontend-only development phase, this action
should allow users to create simulated workspace member
records or select existing members.

Actual email invitations, invitation acceptance,
account verification, and secure onboarding are
extended features requiring backend integration.

The interface must not claim that an actual email
invitation has been sent when no email service exists.

### 9. Workspace and Team Roles

Maintain a clear distinction between workspace-level
permissions and team-level responsibilities.

#### Workspace Roles

- Admin.
- Manager.
- Member.

Workspace roles determine the user's simulated permissions
across the application.

#### Team Roles

- Team Lead.
- Team Member.

Team roles describe a member's responsibilities within
a particular team.

#### Project Roles

- Project Lead.
- Contributor.
- Stakeholder.

Project roles describe responsibilities within a
particular project.

A user may have different responsibilities across
different teams and projects.

Assigning a team role must not automatically modify
the user's workspace-level permissions.

All permissions during the initial development phase
are simulated and are not a substitute for
backend-enforced authorization.


## Team Details Page

### Purpose

The Team Details page provides a dedicated environment
for managing an individual team's members, projects,
responsibilities, workload, and activities.

### 1. Team Header

Maintain a consistent team header across all team views.

The header should contain:
- Breadcrumb navigation.
- Team icon.
- Team name.
- Team identifier.
- Team description.
- Team lead.
- Team status.
- Number of members.
- Add Member button.
- Team management action menu.

Authorized users should be able to edit relevant
team information directly from the team environment.

### 2. Team Navigation

Provide horizontal navigation tabs allowing users
to switch between team-related views.

Tabs:
- Overview.
- Members.
- Projects.
- Issues.
- Activity.
- Settings.

The team header should remain consistent when
switching between tabs.

All team-related views must use the same underlying
workspace data.

### 3. Team Overview

The Overview tab should provide a summarized
representation of the team's structure, responsibilities,
projects, and current workload.

Include the following sections:

#### Team Description and Responsibilities

Display an editable description outlining:
- Team purpose.
- Primary responsibilities.
- Areas of specialization.
- Team objectives.

#### Team Summary Indicators

Display key metrics including:
- Total team members.
- Active projects.
- Outstanding issues.
- In-progress issues.
- Completed issues.
- Overdue issues.
- Blocked issues.

Metrics should be calculated dynamically from
projects and issues associated with the team.

#### Team Members Preview

Display a compact preview of team members containing:
- Profile avatars.
- Member names.
- Team roles.
- Job titles or specializations.

Provide a View All Members action that navigates
to the Members tab.

#### Active Projects

Display a compact collection of projects assigned
to the team.

Each project preview should contain:
- Project icon and title.
- Project lifecycle status.
- Project health indicator.
- Progress percentage.
- Target completion date.

Clicking a project should open its existing
Project Details page.

#### Upcoming Deadlines

Display upcoming issue deadlines and milestones
associated with the team's projects.

Each entry should contain:
- Issue or milestone title.
- Associated project.
- Responsible member.
- Due date.
- Status or urgency indicator.

#### Team Blockers and Risks

Display issues requiring the team's attention,
including:
- Blocked issues.
- Overdue issues.
- Manually flagged project risks.

Reuse the existing blocker and risk components
wherever appropriate.

### 4. Team Members Tab

Display a structured directory of members belonging
to the selected team.

Each member should display:
- Profile avatar.
- Full name.
- Job title or specialization.
- Team role.
- Workspace role.
- Number of assigned outstanding issues.
- Number of in-progress issues.
- Number of overdue issues.
- Additional actions menu.

The Members tab should support:
- Member search.
- Filtering by team role.
- Adding existing workspace members.
- Removing members from the team.
- Changing team responsibilities.
- Viewing member-specific issue assignments.

Member-related actions must respect simulated
workspace permissions.

### 5. Member Workload Overview

Provide a basic workload visualization that helps
team leads understand how work is distributed
among team members.

Each member's workload should display:
- Outstanding assigned issues.
- Issues in progress.
- Issues due soon.
- Overdue issues.
- Blocked issues.

Use compact horizontal bars, numerical indicators,
or structured member rows.

Clicking a workload indicator should open the
corresponding filtered issue collection.

Workload should initially be measured using
issue counts rather than estimated working hours.

Issue counts should not be presented as definitive
measures of productivity, effort, or team capacity.

Advanced workload assessment should be introduced
after effort estimation and capacity planning
have been implemented.

### 6. Team Projects Tab

Display all accessible projects associated with
the selected team.

The Projects tab should contain:
- Project search.
- Project filtering and sorting.
- Project grid or list view.
- Project status and health indicators.
- Progress indicators.
- Project lead.
- Target completion dates.
- New Project action, where permitted.

Authorized users should be able to create projects
associated with the selected team.

Reuse the existing project cards, project tables,
and project creation form.

Project records must remain synchronized with
the main Projects page and workspace dashboard.

Do not create duplicate project records for
the Teams page.

### 7. Team Issues Tab

Display issues associated with projects belonging
to the selected team.

The Issues tab should support:
- Structured issue list.
- Issue search.
- Filtering.
- Sorting.
- Grouping.
- Inline issue management.
- Quick issue creation.
- Row selection.
- Supported bulk actions.
- Shared issue detail drawer.

Filtering options should include:
- Project.
- Assignee.
- Status.
- Priority.
- Issue type.
- Due date.
- Labels or tags.
- Blocker status.

Grouping options should include:
- Project.
- Assignee.
- Status.
- Priority.
- No grouping.

Reuse existing issue management components from
the All Issues and Project Details pages.

Issue changes must synchronize across all relevant
application views.

### 8. Team Activity Tab

Provide a chronological feed of significant
activities associated with the team.

Activity types may include:
- Team creation.
- Team information updates.
- Member additions.
- Member removals.
- Team role changes.
- Project creation and assignment.
- Issue creation.
- Issue status changes.
- Milestone completion.
- Blocker creation and resolution.

Each activity entry should display:
- Actor's avatar.
- Actor's name.
- Description of the action.
- Associated team, project, or issue.
- Timestamp.

Display activities in reverse chronological order.

Activity records should be generated from actual
application actions, with sample records available
for demo users.

### 9. Team Settings

Provide a dedicated settings area for managing
the selected team's configuration.

#### General Settings

Allow authorized users to update:
- Team name.
- Team identifier.
- Team description.
- Team icon.
- Team representative color.
- Team lead.

#### Membership Settings

Allow authorized users to:
- Add existing workspace members.
- Remove team members.
- Update team roles.
- Transfer team leadership.

#### Team Preferences

Support basic team configuration where appropriate.

Advanced workflow customization, notification rules,
and team-specific automation are extended features.

#### Danger Zone

Provide clearly separated controls for:
- Archiving the team.
- Restoring an archived team.
- Deleting the team.

Explain the consequences of each destructive action.

Require explicit confirmation before permanent deletion.

Do not automatically delete associated workspace
members, projects, or issues.

### 10. Team Capacity Planning — Extended Feature

Introduce advanced workload and capacity planning
after the core team management functionality
has been completed.

Potential features:
- Member availability.
- Working hours.
- Estimated issue effort.
- Story points.
- Sprint capacity.
- Leave and absence tracking.
- Workload balancing.
- Over-allocation indicators.
- Resource allocation across projects.

Do not introduce estimated capacity metrics before
the required underlying data exists.

### 11. Team Performance and Analytics — Extended Feature

Provide additional team-level reporting capabilities
in future development phases.

Potential analytics:
- Issue completion trends.
- Average issue cycle time.
- Sprint velocity.
- Workload distribution.
- Milestone completion rates.
- Project delivery trends.
- Blocker resolution trends.

Analytics should support planning and process
improvement rather than simplistic comparisons
or rankings of individual team members.

### 12. Team Collaboration — Extended Feature

Future team collaboration functionality may include:
- Team announcements.
- Team discussions.
- Shared documents.
- Decision logs.
- Team-specific notifications.
- Mentions.
- Real-time updates.
- Shared team activity.

These features should be introduced after the
necessary backend and multi-user collaboration
infrastructure has been implemented.

### 13. Application States

Provide appropriate states for:
- Loading teams.
- No workspace teams.
- No teams associated with the current user.
- No workspace members.
- Empty team membership.
- No associated projects.
- No assigned issues.
- No matching search or filter results.
- Failed team creation.
- Failed membership updates.
- Failed team configuration updates.
- Restricted management permissions.

Empty states should provide helpful guidance and
appropriate quick actions.

### 14. Responsive Behaviour

- Display team cards in a responsive grid.
- Support structured team and member tables on desktop.
- Reduce nonessential metadata on smaller screens.
- Allow navigation tabs to scroll horizontally.
- Allow toolbar controls to wrap or collapse.
- Maintain access to membership management controls.
- Present issue details in a full-screen mobile view.
- Maintain accessible touch targets.
- Support keyboard navigation and focus management.


## Teams — Design Guidelines

- Follow Orbit's established design tokens.
- Maintain a clean, minimalist, and professional appearance.
- Prioritize people, responsibilities, and team organization.
- Use solid backgrounds and subtle borders.
- Avoid gradients and excessive shadows.
- Use slightly rounded corners.
- Maintain consistent typography and spacing.
- Use consistent avatar sizes and presentation.
- Display initials when profile images are unavailable.
- Use compact member and project previews.
- Maintain clear visual hierarchy.
- Avoid overcrowding team cards with excessive information.
- Use consistent status and role indicators.
- Do not rely solely on color to communicate information.
- Support light and dark modes.
- Support desktop, tablet, and mobile layouts.
- Provide accessible keyboard navigation.
- Reuse existing project and issue management components.


## Teams — Data and Behaviour Rules

- All teams must belong to an existing workspace.
- Workspace members may belong to multiple teams.
- Maintain separate records for workspace membership,
  team membership, and project membership.
- Workspace roles, team roles, and project roles
  must remain separate.
- Each project should initially belong to one team.
- Team membership must not automatically grant
  membership in every project associated with the team.
- Team issue collections must be derived from existing
  project and issue records.
- Do not create duplicate issue or project records.
- Calculate team statistics dynamically.
- Calculate member workload using accessible issues
  associated with the relevant team's projects.
- Removing a team member must not delete their account,
  issues, or other team memberships.
- Existing issue assignments must be reviewed when
  removing a member from a team.
- Changing a team lead must update all relevant
  application views.
- Archived teams should be excluded from default
  active-team views.
- Prevent team deletion while associated projects
  require reassignment.
- Generate activity records for relevant team operations.
- Management actions must respect simulated permissions.
- Persist team information and membership records
  using localStorage.
- Keep demo data separate from registered user data.
- Do not store sensitive personal information or
  real authentication credentials in localStorage.
- Do not introduce backend-dependent functionality
  during the frontend-only development phase.


## Teams — MVP Scope

The initial implementation should include:
- Workspace-wide teams directory.
- Team summary indicators.
- All Teams, My Teams, Members, and Archived tabs.
- Team grid and list views.
- Team creation and editing.
- Team archiving and restoration.
- Team deletion with appropriate safeguards.
- Workspace members directory.
- Simulated member creation and management.
- Team membership management.
- Team lead assignment.
- Workspace and team role indicators.
- Dedicated Team Details page.
- Team overview.
- Team members directory.
- Basic member workload overview.
- Associated project management.
- Team issue collection.
- Team activity feed.
- Basic team settings.
- Responsive layouts.
- Light and dark themes.
- localStorage persistence.


## Teams — Future Enhancements

The following features should be introduced after the
core team management functionality has been completed:

- Actual email invitations.
- Invitation acceptance and onboarding.
- Backend-enforced permissions.
- Custom permission configurations.
- Private teams and advanced visibility settings.
- Multiple teams collaborating on a single project.
- Advanced team workflow customization.
- Team-specific notification preferences.
- Team capacity planning.
- Working hours and availability tracking.
- Leave and absence management.
- Sprint workload management.
- Advanced workload balancing.
- Team performance analytics.
- Team announcements and discussions.
- Shared team documents.
- Team automation.
- Real-time collaboration.

Do not implement these extended features during the
initial MVP unless explicitly approved.

## Settings Page

### Purpose

The Settings page serves as a centralized configuration
and personalization environment where users can manage
their personal accounts, application preferences, workspace
information, permissions, and application data.

The page should allow users to customize their experience
while providing authorized users with appropriate
workspace management controls.

### 1. Page Layout

Maintain the application's existing sidebar and top navigation.

The Settings page should contain:
- Page heading and brief description.
- Secondary settings navigation menu.
- Main settings content area.
- Organized configuration sections.
- Form controls.
- Save and cancel actions.
- Appropriate feedback messages.
- Confirmation dialogs for destructive operations.

Group related settings into clearly defined sections
rather than displaying all settings on a single page.

The layout should prioritize clarity, organization,
readability, and ease of configuration.

### 2. Settings Navigation

Organize the settings navigation into three categories.

#### Personal Settings
- My Profile.
- Account and Security.
- Appearance.
- Notifications.
- Preferences.

#### Workspace Settings
- General.
- Members and Roles.
- Workflow.
- Labels.

#### System Settings
- Data and Storage.
- Integrations (extended feature).
- About Orbit.

The active settings section should be clearly indicated.

Where appropriate, settings sections should have
dedicated routes to support direct navigation.

Workspace administration sections should only be
accessible to users with appropriate simulated permissions.

Do not display functional controls for unimplemented
features unless clearly identified as unavailable or
planned for a future release.


## Personal Settings

### 1. My Profile

Allow users to view and manage their personal information.

#### Profile Information

Display editable fields for:
- Profile avatar.
- Full name.
- Display name, where applicable.
- Job title or specialization.
- Short biography.

Display the user's associated:
- Email address.
- Workspace role.
- Workspace membership.
- Team memberships.

Workspace roles and memberships should not be directly
editable by users without appropriate permissions.

#### Profile Avatar

Allow users to:
- Select a profile avatar.
- Remove an existing avatar.
- Use a default initials-based avatar.

During the initial implementation, support predefined
avatars or locally stored avatar references.

Actual image uploads and cloud-based avatar storage
may be introduced later.

#### Profile Interactions

- Allow users to edit supported profile information.
- Validate required fields.
- Display unsaved changes where appropriate.
- Provide Save Changes and Cancel actions.
- Display feedback following successful or failed updates.
- Synchronize profile information across all relevant views.


### 2. Account and Security

Provide a dedicated section for managing
account-related information and security preferences.

#### Account Information

Display:
- Full name.
- Email address.
- Account creation date, where available.
- Account type.
- Current workspace.

Allow users to manage supported simulated account
information.

#### Account Actions

Provide options to:
- Sign out.
- View account information.
- Delete the local account, where supported.

Deleting an account must require explicit confirmation
and clearly explain which locally stored information
will be affected.

#### Extended Security Features

The following features require appropriate backend
authentication and security infrastructure:
- Secure password changes.
- Password reset.
- Email verification.
- Two-factor authentication.
- Active session management.
- Login history.
- Security alerts.
- Account recovery.
- Connected authentication providers.

Do not present simulated authentication as a secure
production authentication system.

Do not store real passwords, authentication secrets,
or sensitive credentials in localStorage.


### 3. Appearance

Allow users to personalize Orbit's visual appearance.

#### Theme Selection

Provide the following theme options:
- Light.
- Dark.
- System Default.

System Default is selected when there is no valid saved preference and follows the operating system's preferred color scheme. Selecting Light or Dark keeps that appearance until the user changes the selection.

Theme selection is available exclusively in Settings → Personal Preferences → Appearance. Apply changes immediately across all routes and save automatically. Show the selected preference and the active Light or Dark appearance. If the browser cannot save, continue applying the choice for the current session and report the save failure.

Step 9.5 uses a provisional radio group on the existing Settings page with an Appearance legend, visible keyboard focus and an announcement of the active appearance. The final Appearance interface belongs to the Settings feature milestone. See [Appearance provider](ARCHITECTURE.md#111-appearance-provider) for startup, persistence and how future profile preferences take precedence.

Provide visual previews of the available themes
where appropriate.

#### Display Preferences

Allow users to configure:
- Compact or comfortable display density.
- Default sidebar state.
- Sidebar expansion or collapse preference.

Display density preferences should apply consistently
to supported tables and issue lists.

#### Accessibility Preferences

Support appropriate accessibility preferences, including:
- Reduced motion preference.
- Clear focus indicators.
- Accessible contrast.
- Keyboard navigation.

Respect the operating system's reduced motion preference.

Accessibility should remain a fundamental application
requirement rather than depending entirely on optional
user settings.

#### Extended Appearance Features
- Custom accent colors.
- Additional themes.
- Adjustable interface text size.
- Custom workspace branding.
- Advanced layout customization.

All appearance preferences should persist across
browser sessions.


### 4. Notifications

Provide a centralized section for managing
notification preferences.

#### Issue Notifications

Allow users to configure preferences for:
- Issues assigned to them.
- Issue status changes.
- Priority changes.
- Deadline changes.
- Upcoming deadlines.
- Overdue assigned issues.
- Blocker updates.

#### Project Notifications

Allow users to configure preferences for:
- Project updates.
- Upcoming milestones.
- Milestone completion.
- Project health changes.
- Project membership changes.

#### Team Notifications

Allow users to configure preferences for:
- Team membership changes.
- Team role updates.
- Team-related project activities.

Notification preferences should use clearly labeled
toggle controls grouped by category.

#### Initial Notification Behaviour

During the frontend-only development phase, notification
preferences should apply only to supported local
in-application notifications.

Notifications may be generated from relevant
application actions and stored locally.

If the notification system has not yet been implemented,
its settings should be deferred rather than presenting
nonfunctional controls.

#### Extended Notification Features
- Email notifications.
- Browser push notifications.
- Mobile push notifications.
- Notification schedules.
- Daily and weekly summaries.
- Quiet hours.
- Mentions and comment notifications.
- Real-time notification synchronization.

Do not claim that external notifications have been sent
without an appropriate notification service.


### 5. Personal Preferences

Allow users to configure their preferred application
behaviour.

#### Default Application Preferences

Support preferences for:
- Default landing page after login.
- Default project view.
- Default issue sorting.
- Default issue grouping.
- Default display density.

Default landing page options may include:
- Dashboard.
- My Issues.
- Projects.
- All Issues.

Default project view options:
- Overview.
- List.
- Board.

Calendar should become an available option after
the project calendar has been implemented.

#### Regional Preferences

Support:
- Preferred time zone.
- Date format.
- Time format.
- First day of the week.

Time format options:
- 12-hour format.
- 24-hour format.

Date format options:
- DD/MM/YYYY.
- MM/DD/YYYY.
- YYYY-MM-DD.

Regional preferences should affect presentation without
unintentionally modifying stored issue deadlines or
activity timestamps.

#### Extended Personal Preferences
- Application language.
- Custom keyboard shortcuts.
- Personal productivity preferences.
- Working hours.
- Personal reminder schedules.

Personal preferences should remain specific to
the current user.


## Workspace Settings

### 1. General Workspace Settings

Allow authorized users to manage workspace information.

#### Workspace Information

Display:
- Workspace name.
- Workspace identifier.
- Workspace description.
- Workspace logo or icon.
- Representative color.
- Workspace owner.
- Workspace creation date, where available.

#### Workspace Management

Allow authorized users to:
- Edit workspace name.
- Update workspace description.
- Update supported branding preferences.
- Manage general workspace information.

Changes to workspace information should automatically
reflect across all relevant application views.

#### Workspace Danger Zone

Provide a clearly separated section for destructive
workspace operations.

Potential actions:
- Reset workspace data.
- Delete workspace data.

These actions must:
- Be restricted to appropriate simulated roles.
- Clearly explain the affected information.
- Require explicit confirmation.
- Prevent accidental data loss.
- Provide appropriate feedback after completion.

Workspace deletion should be deferred unless the
underlying workspace lifecycle is fully supported.

Do not automatically create additional workspaces
or workspace switching functionality during the
initial single-workspace implementation.


### 2. Members and Roles

Provide a centralized interface for managing
workspace-level membership and permissions.

Display workspace members with:
- Profile avatar.
- Full name.
- Email address.
- Job title or specialization.
- Workspace role.
- Membership status.
- Associated teams.
- Additional actions menu.

#### Workspace Roles

Support the following predefined roles:
- Admin.
- Manager.
- Member.

#### Admin

Administrative responsibilities may include:
- Managing workspace information.
- Managing workspace members.
- Assigning supported workspace roles.
- Creating and managing teams.
- Managing projects and issues.
- Configuring workspace-level settings.

#### Manager

Management responsibilities may include:
- Creating and managing authorized projects.
- Organizing teams where permitted.
- Assigning project responsibilities.
- Managing issues.
- Monitoring project and team progress.

#### Member

Member responsibilities may include:
- Viewing accessible projects.
- Creating issues where permitted.
- Managing assigned issues.
- Updating authorized issue information.
- Managing personal preferences.

These responsibilities should follow the permission
matrix defined in the product and architecture
documentation.

#### Role Management

Allow authorized administrators to:
- View workspace roles.
- Change supported member roles.
- Review membership information.
- Manage simulated membership status.

Prevent operations that would leave the workspace
without an active administrator.

Workspace roles must remain separate from team
roles and project responsibilities.

Reuse the workspace membership management functionality
implemented for the Teams page.

Do not create duplicate workspace member records.

#### Extended Permission Features
- Custom roles.
- Granular permission configuration.
- Private project access.
- Advanced access policies.
- Guest permissions.
- Backend-enforced authorization.
- Permission audit logs.

All authorization during the frontend-only development
phase is simulated and must not be described as
production-grade security.


### 3. Workflow Settings

Provide a centralized reference for Orbit's
issue management workflow.

#### Workflow Statuses

Display the predefined workflow statuses:
- Backlog.
- Todo.
- In Progress.
- In Review.
- Done.

Each workflow status should display:
- Status name.
- Status indicator.
- Representative color.
- Short description.

#### Issue Priorities

Display the supported priority levels:
- Urgent.
- High.
- Medium.
- Low.
- No Priority.

#### Issue Types

Display the supported issue types:
- Feature.
- Bug.
- Improvement.
- Task.

#### Refinement Statuses

Display the predefined backlog refinement statuses:
- Untriaged.
- Needs Refinement.
- Ready for Development.

Refinement statuses must remain separate from
main workflow statuses.

During the initial implementation, these configurations
should primarily serve as read-only references.

Avoid allowing users to modify fundamental workflow
statuses before the application supports configurable
workflows and status migration.

#### Extended Workflow Configuration
- Custom workflow statuses.
- Custom issue types.
- Custom priority levels.
- Status reordering.
- Workflow transition restrictions.
- Project-specific workflows.
- Default issue properties.
- Workflow automation.

Custom workflow configuration should be introduced
after the core issue management system is stable.


### 4. Labels and Tags

Provide a centralized interface for creating and
managing reusable workspace labels.

Labels should help users categorize and filter
issues across projects.

Example labels:
- Frontend.
- Backend.
- UI/UX.
- Documentation.
- Testing.
- Accessibility.
- Technical Debt.
- Performance.

#### Label Management

Each label should contain:
- Label name.
- Representative color.
- Optional description.
- Number of associated issues.

Allow authorized users to:
- Create labels.
- Edit label names.
- Update label colors.
- Update label descriptions.
- Search and filter labels.
- Delete unused labels.
- Remove existing labels with appropriate confirmation.

Label names should be validated for uniqueness
within the workspace.

Deleting a label should remove its associations
from relevant issues without deleting the issues.

Changes to labels should automatically reflect
across all relevant application views.

Labels should be reusable across accessible projects
during the initial implementation.

#### Extended Label Features
- Project-specific labels.
- Label categories.
- Label merging.
- Label usage analytics.
- Automated issue labeling.


## System Settings

### 1. Data and Storage

Provide a centralized section for managing locally
stored application data.

Since Orbit initially operates without a backend,
this section should clearly communicate how
application data is stored.

#### Storage Information

Display appropriate information about:
- Browser-based local data storage.
- Current workspace data.
- Demo data.
- Application preferences.
- Last successful backup, where supported.

Where practical, display the estimated size of
Orbit's locally stored data.

Clearly explain that:
- Data is stored within the current browser.
- Data is not automatically synchronized across devices.
- Clearing browser site data may remove Orbit records.
- Local data is not a substitute for a secure backup.
- Private or sensitive information should not be stored
  in the frontend-only application.

#### Demo Data Management

Provide appropriate controls to:
- Restore default demo data.
- Reset the demo workspace.
- Remove locally stored demo changes.

Resetting demo data must not affect registered
users' separate workspace records.

#### Local Data Management

Allow authorized users to:
- Reset supported application preferences.
- Clear locally stored workspace data where appropriate.

Provide clear descriptions of the scope and consequences
of each reset operation.

Only modify localStorage keys belonging to Orbit.

Do not clear unrelated browser or website data.

All destructive reset operations should require
explicit confirmation.

#### Extended Backup and Restore Features
- Export workspace data as JSON.
- Import a previously exported backup.
- Validate imported data.
- Preview records before restoration.
- Detect incompatible data schema versions.
- Resolve duplicate records.
- Automatic backup reminders.
- Cloud-based backups.

Backup and restore functionality should be introduced
after the local data models and persistence layer
have become stable.


### 2. Integrations — Extended Feature

Provide a future configuration area for connecting
Orbit with external development and productivity tools.

Potential integrations:
- GitHub.
- GitLab.
- Slack.
- Microsoft Teams.
- Google Calendar.
- Google Drive.
- Figma.
- CI/CD platforms.
- Other development services.

Each integration may display:
- Integration name.
- Integration icon.
- Brief description.
- Connection status.
- Connect or Disconnect action.
- Relevant configuration options.

Actual integrations may require:
- External APIs.
- OAuth authentication.
- Backend services.
- Secure credential storage.
- Webhooks.
- Appropriate access permissions.

Do not implement fake connection flows or claim
that an external service has been connected when
no actual integration exists.

Defer integrations until the appropriate architecture
and security infrastructure have been implemented.


### 3. About Orbit

Provide general information about the application.

Display:
- Orbit logo.
- Application name.
- Application tagline.
- Current application version.
- Brief application description.
- Development status.
- Relevant documentation links, where available.
- Project repository link, where appropriate.

Application tagline:
"Keep your team in sync."

Clearly communicate that the initial version is
a frontend-only project management application
with locally persisted data and simulated
collaboration features.

Potential additional information:
- Release notes.
- Changelog.
- Help and support.
- Feedback options.
- License information.
- Privacy information.
- Terms of use.

Do not display fabricated legal documents,
support services, or contact information.


## Settings — Form and Interaction Guidelines

- Organize related settings into separate sections.
- Provide clear labels for all form controls.
- Include short descriptions where a setting's purpose
  may not be immediately obvious.
- Clearly distinguish editable and read-only information.
- Validate user inputs before saving.
- Display validation errors near the relevant fields.
- Disable Save Changes when no valid changes exist.
- Provide Save Changes and Cancel actions for forms.
- Warn users before discarding unsaved changes.
- Apply immediate preferences, such as theme selection,
  without requiring an additional save operation.
- Clearly communicate whether a preference is saved
  immediately or requires confirmation.
- Provide appropriate success and error notifications.
- Require explicit confirmation for destructive actions.
- Display meaningful feedback following reset operations.
- Respect simulated user permissions.


## Settings — Application States

Provide appropriate states for:
- Loading settings.
- Loading workspace information.
- Unsaved changes.
- Invalid form inputs.
- Successfully saved changes.
- Failed settings updates.
- Unavailable extended features.
- Restricted workspace permissions.
- Empty label collections.
- Failed local data operations.
- Successful data reset operations.

Do not display misleading success messages for
operations that have not actually completed.


## Settings — Responsive Behaviour

- Display secondary settings navigation alongside
  the content area on desktop.
- Collapse secondary navigation into an accessible
  menu or section selector on smaller screens.
- Display settings forms in a single-column layout
  on mobile devices.
- Allow form fields to occupy the available width.
- Maintain access to Save and Cancel actions.
- Provide accessible touch targets.
- Maintain keyboard navigation and focus management.
- Ensure confirmation dialogs remain accessible
  across screen sizes.


## Settings — Design Guidelines

- Follow Orbit's established design tokens and visual identity.
- Maintain a clean, minimalist, and professional appearance.
- Prioritize readability and ease of configuration.
- Use solid backgrounds and subtle borders.
- Avoid gradients and excessive shadows.
- Maintain slightly rounded corners.
- Use consistent typography, icons, and spacing.
- Clearly distinguish settings categories.
- Maintain clear visual hierarchy.
- Use consistent form controls and toggle switches.
- Avoid overcrowding configuration sections.
- Use progressive disclosure for advanced settings.
- Visually separate destructive actions from normal settings.
- Do not rely solely on color to communicate warnings.
- Support light and dark modes.
- Support desktop, tablet, and mobile layouts.
- Maintain accessible keyboard navigation.
- Reuse shared form, modal, and notification components.


## Settings — Data and Behaviour Rules

- Personal preferences must be specific to the current user.
- Workspace settings must apply to the associated workspace.
- Personal settings must not unintentionally modify
  another user's preferences.
- Workspace management actions must respect simulated
  user permissions.
- Theme preferences must apply consistently across
  the application.
- System theme selection must respond to system
  appearance changes.
- Profile updates must synchronize across relevant views.
- Workspace updates must synchronize across relevant views.
- Label management must use a single source of truth.
- Workspace, team, and project roles must remain separate.
- Reuse existing workspace membership records.
- Generate activity records for relevant workspace-level
  administrative changes.
- Personal appearance changes should not generate
  workspace activity records.
- Persist supported settings using localStorage.
- Separate personal preferences from workspace records.
- Keep demo data separate from registered user data.
- Validate persisted settings before applying them.
- Provide safe defaults when stored preferences are
  missing or invalid.
- Only modify storage records belonging to Orbit.
- Do not store real authentication credentials,
  API secrets, or sensitive information in localStorage.
- Do not introduce backend-dependent functionality
  during the frontend-only development phase.


## Settings — MVP Scope

The initial implementation should include:
- Organized settings navigation.
- Personal and workspace settings sections.
- Profile information management.
- Default initials-based or predefined avatars.
- Simulated account information.
- Sign-out functionality.
- Light, dark, and system theme selection.
- Display density preferences.
- Sidebar preferences.
- Default landing page preference.
- Default project view preference.
- Supported regional preferences.
- General workspace information management.
- Simulated workspace role management.
- Read-only workflow configuration.
- Workspace label management.
- Local storage information.
- Demo data reset controls.
- Safe local preference reset controls.
- About Orbit section.
- Form validation.
- Success and error feedback.
- Destructive action confirmation.
- Responsive layouts.
- localStorage persistence.


## Settings — Future Enhancements

The following features should be introduced after the
core settings functionality has been completed:

- Real account authentication.
- Secure password management.
- Password recovery.
- Email verification.
- Two-factor authentication.
- Session management.
- Login history.
- Custom roles and permissions.
- Backend-enforced authorization.
- Custom workflows.
- Custom issue types and priorities.
- Project-specific labels.
- In-application notification preferences, once the
  notification system is available.
- Email and push notifications.
- Notification scheduling.
- Custom themes and accent colors.
- Advanced accessibility preferences.
- Multiple language support.
- Custom keyboard shortcuts.
- Advanced workspace branding.
- Multiple workspace management.
- JSON backup and restoration.
- Automatic backups.
- Cloud-based data synchronization.
- External application integrations.
- API access.
- Webhooks.
- Administrative audit logs.
- Secure account and workspace deletion.

Do not implement these extended features during the
initial MVP unless explicitly approved.
