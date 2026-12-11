# Orbit — Development Progress

Last updated: 2026-12-11\
Current milestone: **Step 9 — Design System (9.11 pending commit and push confirmation)**\
Current release target: Core MVP first, then Expanded MVP.

This document records verified development status, developer-approved decisions, and pending milestones. The design system has been implemented and approved. Step 10 application feature development remains pending.

## 1. Planning baseline

- [x] Establish Orbit's product direction: a project management application for software development teams.
- [x] Choose frontend-only development with localStorage, simulated authentication and permissions, and separate demo data.
- [x] Select React, TypeScript and Vite as the foundation; identify additional technologies for progressive adoption.
- [x] Establish the visual direction: light purple identity, geometric typography, subtle borders, slightly rounded corners, light/dark themes and no gradients.
- [x] Design the logo and select online UI inspiration (developer reported); use written screen specifications where references are unavailable. Figma is not required.
- [x] Prepare expanded screen specifications for Dashboard, Projects, My Issues, All Issues, Backlog, Teams and Settings.
- [x] Define a staged product scope: Core MVP, Expanded MVP, and future enhancements.
- [x] Review the local design, product, architecture and AI instructions with the developer. Record the approved decisions and follow-up wording in Section 5.

Assignment 006 (theoretical questions) was deferred during the earlier planning phase. Do not treat it as completed.

## 2. Development setup tracker

| Step | Milestone | Status |
| --- | --- | --- |
| 1 | Development environment | Complete — developer reported |
| 2 | Project initialization | Complete — developer reported |
| 3 | Version control | Complete — developer reported |
| 4 | Project documentation | Complete — developer confirmed |
| 5 | AI Assistant Configuration | Complete — onboarding reviewed and accepted |
| 6 | Project Configuration | Complete — commit `4566dd9` |
| 7 | Foundational Packages | Complete — commit `89a1da9` |
| 8 | Folder Structure and Application Architecture | Complete — commit `c129dda` |
| 9 | Design System | 9.1–9.10.1 complete and approved. 9.11 awaits commit and push confirmation. |
| 10 | Application Development | Upcoming after Step 9.11 |

### Step 1 — Development environment

- [x] Verify Node.js, npm, Git and VS Code are accessible in the VS Code Bash terminal.

### Step 2 — Project initialization

- [x] Initialize React + TypeScript + Vite.
- [x] Install starter dependencies and run the development server (developer reported).

### Step 3 — Version control

- [x] Verify Git identity.
- [x] Create the initial commit and push `main` to GitHub.
- [x] Create and push `develop` to GitHub.

Keep `main` stable, use `develop` for integration, and create focused `feature/*` branches when approved. Verify the active branch and working tree before any Git operation.

### Step 4 — Project documentation

- [x] Prepare the initial project documentation starter kit.
- [x] Prepare expanded DESIGN.md screen specifications in the conversation; developer has been incorporating them locally.
- [x] Prepare revised PRODUCT.md; developer confirmed completion of replacement/review task.
- [x] Prepare revised ARCHITECTURE.md; developer proceeded to the next document.
- [x] Prepare revised AGENTS.md; developer proceeded to the next document.
- [x] Prepare revised PROGRESS.md (this file).
- [x] Confirm all revised files are present at the expected repository paths and the developer has reviewed them.
- [x] Review the actual local DESIGN.md and other documentation for conflicting scope, terminology, permissions, routes, and business rules.
- [x] Verify Markdown reference paths and ensure reference images committed to GitHub are permitted for redistribution.
- [x] Complete the documentation milestone (developer confirmed). Local Git inspection found documentation commit `fbc56c5` at both `develop` and the locally recorded `origin/develop`.

Expected documentation layout:

```text
orbit/
  AGENTS.md
  SETUP-AI.md         # optional human-facing guide
  docs/
    PRODUCT.md
    ARCHITECTURE.md
    DESIGN.md
    PROGRESS.md
    design-references/ # optional approved reference images
```

### Step 5 — AI Assistant Configuration

- [x] Install Codex (developer confirmed) and verify workspace access through read-only inspection.
- [x] Confirm Codex recognizes the repository-root `AGENTS.md` instructions supplied in the session. Verify the project instruction file on disk.
- [x] Configure tool permissions and approval boundaries (developer confirmed). Onboarding operated within the managed workspace permissions.
- [x] Complete read-only onboarding, covering project documentation, design assets, installed and planned dependencies, starter code, configuration, and Git state.
- [x] Review and accept the onboarding report (developer confirmed). Record the approved decisions in Section 5.

Local repository search was exercised during onboarding. Custom indexing and exclusion settings were outside the verification scope.

### Step 6 — Project Configuration

- [x] **6.1 — Starter project cleanup.** Removed the Vite starter UI, styles and asset references. The missing `hero.png`, `react.svg`, and `vite.svg` import issue is resolved. Orbit's logo and authentication illustration remain present.
- [x] **6.2 — Prettier configuration.** Added Prettier `3.10.2`, its configuration and ignore file, formatting scripts, and VS Code formatting settings.
- [x] **6.3 — ESLint configuration.** Applied `eslint-config-prettier` `10.2.0` last in the flat config to disable conflicting formatting rules. The lint check passed.
- [x] **6.4 — TypeScript configuration.** Verified the root project references and typecheck script. Both TypeScript configurations now explicitly set `strict: true`.
- [x] **6.5 — Import aliases.** Mapped `@/*` to `src` in TypeScript and `@` to the same directory in Vite. Typecheck and build resolved the aliased imports in `src/main.tsx`.
- [x] **6.6 — Application metadata.** Set the Orbit title, description, application name, and theme color. The production build resolved the favicon reference and copied the PNG intact.
- [x] **6.7 — Baseline verification.** Completed the read-only configuration review and ran the five checks below.
- [x] **6.8 — Version Control.** Completed in commit `4566dd9` (`Configuring project tooling and development standards`). Local Git inspection found it at `develop` and the locally recorded `origin/develop`.

#### Baseline command results — 2026-12-10

| Command | Actual result |
| --- | --- |
| `npm list --depth=0` | Exit 0. Confirmed the installed top-level dependencies, including Prettier `3.10.2`, `eslint-config-prettier` `10.2.0`, TypeScript `6.0.3`, and Vite `8.4.2`. |
| `npm run format:check` | Exit 0. All matched files passed the Prettier check. |
| `npm run lint` | Exit 0. ESLint reported no diagnostics. |
| `npm run typecheck` | Exit 0. `tsc -b --pretty` reported no diagnostics. |
| `npm run build` | Exit 0. TypeScript and Vite built the production bundle in `dist/`. |

#### Applied review corrections — verified 2026-12-11

- Git ignores `.env` and `.env.*`, including `.env.local`, `.env.production`, and `.env.test`. The `!.env.example` exception allows a nonsecret example to be tracked. `coverage/` is also ignored, and `.vscode/settings.json` is eligible for version control. These rules were verified with `git check-ignore`. [.gitignore](../.gitignore)
- Both the application and tooling TypeScript configurations explicitly set `"strict": true`. The root configuration references both. [App configuration](../tsconfig.app.json) · [Tooling configuration](../tsconfig.node.json) · [Root configuration](../tsconfig.json)

The npm results above are from the original baseline review. The follow-up verified the applied corrections by inspecting the files and checking Git ignore rules.

### Step 7 — Foundational Packages

- [x] **7.1 — Tailwind CSS.** Configured Tailwind CSS v4 through `@tailwindcss/vite` and the CSS entry point at `src/index.css`.
- [x] **7.2 — React Router.** Added `BrowserRouter`, temporary workspace routes, a root redirect and a fallback route for integration testing.
- [x] **7.3 — Lucide React.** Added named icon imports for temporary navigation and the project test action. Decorative icons use `aria-hidden` alongside visible text.
- [x] **7.4 — shadcn/ui.** Initialized Radix Nova (`radix-nova`) and added Button, Card and Input. The configuration uses a neutral base and CSS variables. `src/index.css` maps the light and dark variables to Tailwind tokens through `@theme inline`. [components.json](../components.json) · [index.css](../src/index.css)
- [x] **7.5 — Foundational Package Verification.** Completed the read-only review of package compatibility, configuration and build output. The developer reviewed and approved the report.
- [x] **7.6 — Version Control.** The developer confirmed the commit and push. Commit `89a1da9` (`Integrating foundational frontend packages`) is at `develop` and the locally recorded `origin/develop`.

Step 7 exercised routes, navigation, icons and generated components in a temporary integration screen. See Step 8 for the current location of the test and application routing.

#### Installed packages verified in Step 7.5

| Package | Installed version | Purpose |
| --- | --- | --- |
| `tailwindcss` and `@tailwindcss/vite` | `4.3.5` each | Utility CSS and Vite integration |
| `react-router` | `8.5.4` | Browser routing, navigation and redirects |
| `lucide-react` | `1.90.0` | React icons |
| `shadcn` | `4.24.1` | Component registry CLI and shared Tailwind stylesheet |
| `radix-ui` | `1.8.4` | Radix primitives, including `Slot.Root` for Button composition |
| `class-variance-authority` | `0.7.1` | Typed Button variants and sizes |
| `cn` | `0.5.2` | Conditional class composition and Tailwind conflict resolution |
| `tw-animate-css` | `1.4.0` | Animation utilities for generated components |
| `@fontsource-variable/geist` | `5.3.1` | Locally bundled font for the integration test |

The installed versions matched `package-lock.json`. The metadata review found zero missing required peers and zero incompatible resolved peers.

#### Step 7.5 automated verification results

| Command | Actual result |
| --- | --- |
| `npm list --depth=0` | Exit 0. Confirmed the installed top-level packages. |
| `npm run format:check` | Exit 0. All matched files passed Prettier. |
| `npm run lint` | Exit 0. ESLint reported no diagnostics. |
| `npm run typecheck` | Exit 0. TypeScript reported no diagnostics. |
| `npm run build` | Exit 0. Vite transformed 2,401 modules and emitted the production bundle in `dist/`. |
| `git diff HEAD --check` | Exit 0. No whitespace errors reported. |

The review checked source, installed package metadata and build output. Browser navigation, visual rendering, keyboard interaction and live Fast Refresh remain unverified.

#### Resolved findings and approved changes

- **Fast Refresh lint.** Exporting `buttonVariants` alongside `Button` triggered `react-refresh/only-export-components`. The helper is now private to `button.tsx`, where `Button` still uses it. ESLint passed with the rule enabled. [Button](../src/components/ui/button.tsx) · [ESLint configuration](../eslint.config.js)
- **Favicon.** The developer confirmed and approved the intentional revision to the 64 × 64 `public/favicon.png`. The generated HTML references `/favicon.png`, and the built PNG matched the source. [Favicon](../public/favicon.png)

#### Follow-up considerations

- Steps 9.2 and 9.3 applied Orbit's semantic design tokens and replaced the integration test's Geist font with Plus Jakarta Sans Variable.
- Verify the overlapping accordion keyframes in `tw-animate-css` and `shadcn/tailwind.css` when an Accordion is introduced. See Step 9.10 for the compiler check.
- Refine active-navigation styling during workspace shell design. Step 8 provides a provisional active-link treatment.
- Step 9 verified representative keyboard navigation, focus visibility and control activation in Chrome. Repeat those checks for later feature workflows.
- Extract `buttonVariants` to a shared `.ts` module when a future component needs it. Keep the Fast Refresh rule enabled.

### Step 8 — Folder Structure and Application Architecture

- [x] **8.1 — Architecture and Folder Organization.** Established the hybrid feature-based structure with separate application composition, layouts, features, shared UI and infrastructure. Empty planned directories are reserved for later approved work. [Folder ownership](ARCHITECTURE.md#3-application-layers-and-folder-ownership)
- [x] **8.2 — Application-Level Structure.** Centralized application metadata in `app.config.ts`. `main.tsx` mounts React and composes `AppProviders`, which supplies the single `BrowserRouter`. `App.tsx` delegates routing to `AppRouter`. [App configuration](../src/app/config/app.config.ts) · [Providers](../src/app/providers/AppProviders.tsx) · [Root component](../src/App.tsx)
- [x] **8.3 — Shared Components and Utilities.** Added reusable `PageHeader` and `EmptyState` components alongside the generated UI primitives and shared `cn` helper. [PageHeader](../src/components/common/PageHeader.tsx) · [EmptyState](../src/components/feedback/EmptyState.tsx) · [Class helper](../src/lib/utils.ts)
- [x] **8.4 — Feature Module Structure.** Organized primary page modules for auth, dashboard, projects, issues, My Issues, backlog, teams and settings. My Issues owns its presentation under `features/my-issues/pages/` and will consume the shared issue model when the data layer is implemented. [My Issues page](../src/features/my-issues/pages/MyIssuesPage.tsx)
- [x] **8.5 — Types, Services and Data Layer.** Added a React-independent `localStorage` adapter with typed `get`, `set` and `remove` operations using `StorageResult`. [Storage adapter](../src/services/storage/localStorage.ts) · [Storage result type](../src/services/storage/storage.types.ts)
- [x] **8.6 — Routing Structure and Placeholder Pages.** Composed the primary placeholder routes, redirects and wildcard 404 in `AppRouter`. The authentication and workspace layouts render their child pages through `Outlet`. [AppRouter](../src/app/router/AppRouter.tsx) · [Auth layout](../src/layouts/AuthLayout.tsx) · [Workspace layout](../src/layouts/WorkspaceLayout.tsx)
- [x] **8.7 — Import Conventions and Architectural Boundaries.** Documented dependency boundaries and import, export and naming conventions. Applied the approved type-only React imports in Button, Card and Input, stylesheet import ordering, and My Issues page relocation. [Dependency boundaries](ARCHITECTURE.md#32-dependency-boundaries) · [Module conventions](ARCHITECTURE.md#33-import-export-and-naming-conventions)
- [x] **8.8 — Architecture Verification.** Completed the read-only review and automated checks below. The developer approved the report, which identified no blocking source corrections.
- [x] **8.9 — Version Control.** Completed in commit `c129dda` (`Establishing application architecture and routing foundation`). Local Git inspection found it at `develop` and the locally recorded `origin/develop`.

#### Current scaffold

The layouts and feature pages are provisional. `DashboardPage.tsx` contains the temporary project-name input and test alert. `WorkspaceLayout` includes provisional active-link styling, and workspace routes are intentionally unprotected at this stage. [Dashboard test](../src/features/dashboard/pages/DashboardPage.tsx) · [Workspace navigation](../src/layouts/WorkspaceLayout.tsx)

#### Step 8.8 verification results

| Command | Actual result |
| --- | --- |
| `npm list --depth=0` | Exit 0. Confirmed the approved installed top-level packages. |
| `npm run format:check` | Exit 0. All matched files passed Prettier. |
| `npm run lint` | Exit 0. ESLint reported no diagnostics. |
| `npm run typecheck` | Exit 0. TypeScript reported no diagnostics. |
| `npm run build` | Exit 0. Vite transformed 2,418 modules and emitted the production bundle in `dist/`. |
| `git diff HEAD --check` | Exit 0. No whitespace errors reported. |

Static inspection covered 25 TypeScript files, one stylesheet and 33 local references. It found zero circular dependencies, zero unresolved local imports and zero architectural boundary violations. The comparison with commit `89a1da9` confirmed the previous tooling configuration, foundational packages and approved branding assets. The build copied the approved favicon intact.

Step 8.8 verified the scaffold through static inspection and automated checks. Its storage findings came from source inspection. Step 9 records subsequent browser checks of navigation, appearance, keyboard behavior and theme persistence.

#### Deferred considerations

- Consider centralized route path constants as routing and navigation grow. Step 9.8 added a primary heading to the standalone 404 page.
- Add simulated authentication, permissions and workspace route protection at the approved local identity milestone.
- Introduce authoritative domain models, repositories and shared state management with the relevant approved feature work.
- Add versioned, profile-scoped persistence and runtime validation over the existing storage adapter at the persistence milestone. [Persistence architecture](ARCHITECTURE.md#8-persistence-and-simulated-identity)
- Introduce automated testing infrastructure at the approved milestones. [Verification strategy](ARCHITECTURE.md#13-verification-strategy)

### Step 9 — Design System

- [x] **9.1 — Design Documentation Review and Visual Direction.** Reviewed the design specifications, references, branding and styling baseline. The developer approved the visual direction and the decisions used in the subsequent assignments.
- [x] **9.2 — Color Palette and Semantic Design Tokens.** Established the approved Orbit brand and semantic light and dark palettes, including status colors, control boundaries and focus indicators. The chart palette remains provisional. [Color tokens](../src/styles/colors.css)
- [x] **9.3 — Typography System.** Replaced Geist with locally bundled Plus Jakarta Sans Variable `5.3.1`. Established eight typography roles and their semantic Tailwind utilities. [Typography tokens](../src/styles/typography.css)
- [x] **9.4 — Spacing, Sizing, Borders and Shadows.** Retained Tailwind's 4px spacing unit and defined twelve component sizing tokens, 4px, 6px, 8px and 12px radii, semantic borders, and subtle, floating and overlay elevation for both themes. The shared `theme.css` entry consolidates Tailwind mappings and loads `colors.css`, `typography.css` and `tokens.css` through `index.css`. [Sizing, radius and elevation tokens](../src/styles/tokens.css) · [Shared theme](../src/styles/theme.css)
- [x] **9.5 — Light, Dark and System Theme Management.** Added the application-wide `ThemeProvider` and `useTheme` hook. System Default is the initial fallback. The typed storage adapter persists the browser-level preference under `orbit:theme`, and an early HTML initializer sets the root theme before React mounts. Failed writes retain the chosen appearance for the current session and surface feedback. Theme selection is exclusively in Settings → Personal Preferences → Appearance. [Appearance architecture](ARCHITECTURE.md#111-appearance-provider)
- [x] **9.6 — shadcn/ui Component Customization.** Refined Button, Input and Card and added Label, Textarea, Checkbox, Select, Badge, Dialog, Dropdown Menu and Tabs. All eleven reusable Radix Nova primitives use Orbit's tokens. The shared PageHeader and EmptyState remain integrated with the scaffold and are demonstrated in the showcase. [Core UI primitives](DESIGN.md#core-ui-primitives)
- [x] **9.7 — Iconography and Interaction States.** Standardized Lucide icon sizing, stroke widths, accessible labels, and interaction states. Defined motion conventions using Tailwind's existing durations and reduced-motion variants. [Iconography and interaction](DESIGN.md#iconography)
- [x] **9.8 — Responsive Design and Accessibility Standards.** Documented mobile-first breakpoints and touch-target conventions. Added the skip link, route-specific titles and destination focus, improved page landmarks and headings, and corrected representative reflow and overlay behavior. WCAG 2.2 AA is the target. [Responsive and accessibility standards](DESIGN.md#responsive-standards)
- [x] **9.9 — Design System Showcase.** Added the development-only `/dev/design-system` route, covering tokens, icons, motion, the eleven primitives, PageHeader and EmptyState. Vite guards the lazy route with `import.meta.env.DEV`. Production output excludes its modules, fixture content and showcase-only CSS, and production preview uses the existing 404 page for that path. [Showcase architecture](ARCHITECTURE.md#113-development-design-system-showcase)
- [x] **9.10 — Design System Verification.** Completed the comprehensive read-only review. The developer approved the findings and subsequent corrective maintenance.
- [x] **9.10.1 — Corrective Maintenance.** Completed and approved as a sub-assignment. Corrected both blocking findings and the two showcase reflow defects, then passed the targeted regressions below.
- [ ] **9.11 — Version Control.** Progress documentation is recorded. The design system commit and push await developer confirmation.

#### Step 9.10 comprehensive verification results

- All nine requested commands exited successfully. They were `npm list --depth=0`, `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm run build`, `git diff HEAD --check`, `git status`, `git diff --stat`, and `git ls-files --others --exclude-standard`.
- Static inspection covered 44 TypeScript files, six stylesheets and 94 local references. It found zero unresolved references, circular dependencies or architectural boundary violations. The approved wordmark, favicon and authentication illustration matched commit `c129dda`. The production bundle contained three local Plus Jakarta Sans WOFF2 subsets and no Geist assets or references.
- Headless Chrome passed 140 scaffold route, width and theme checks at 320, 375, 640, 768, 1024, 1280 and 1536 CSS pixels in both themes. The review also checked keyboard interaction, focus, accessible roles and names, forced colors, reduced motion and representative overlay behavior.
- Browser checks verified theme persistence, system preference synchronization and listener cleanup, and fallback behavior for invalid or unavailable storage and failed writes. Production inspection confirmed showcase exclusion, and Vite preview rendered the existing 404 page for `/dev/design-system`.
- The review identified two blocking findings involving disabled Button capture handlers and the default Tabs selection state. It also found two showcase reflow defects. Step 9.10.1 addressed those findings.

#### Step 9.10.1 corrective maintenance results

- Disabled `Button asChild` now discards activation handlers and link destinations for supported composed controls. The supported contract and custom-child limitations are documented in DESIGN.md. Headless Chrome recorded zero prohibited callbacks across five disabled examples. Re-enabled controls recovered their callbacks and link destinations.
- Both Tabs variants now use persistent 2px selection markers. The lowest measured marker contrast was 5.68:1 in light and 6.65:1 in dark. Pointer and keyboard selection, disabled tabs, forced colors and reduced motion passed the targeted checks.
- Icon labels fit their showcase tiles, and the vertical Tabs demonstration stacks at narrow widths while preserving vertical keyboard operation. Both corrections passed at a 320 CSS pixel viewport with 200% CSS root-font enlargement and text-spacing overrides, in light and dark.
- The regression checks and automated commands passed, including package listing, formatting, format check, lint, typecheck, production build and the Git whitespace check. Production inspection and browser preview reconfirmed the showcase exclusion and 404 behavior. No blocking findings remain. The developer approved the corrective maintenance results.

#### Outstanding verification and deferred application work

- Actual browser zoom, screen-reader operation, other browser engines and physical touch devices remain unverified. Text enlargement was simulated through CSS. Full WCAG 2.2 AA conformance has not been established.
- Defer authentication and profile management, the final responsive application shell, dashboard widgets and charts, project and issue management, Kanban interactions, team management, and complete Settings functionality to the relevant application milestones.
- Defer profile-specific preference synchronization, domain models, repositories and business services, specialized UI components, and feature-specific testing infrastructure to their approved milestones.
- Retain the provisional chart palette until the visualization milestone. Verify Accordion animation behavior when an Accordion is introduced. The production build emitted zero Accordion keyframes, and the compiler probe produced one per direction using the Radix height variable with shadcn's panel fallback.

### Step 10 — Application Development

- [ ] Implement and verify the Core MVP one approved vertical slice at a time.
- [ ] Implement and verify the Expanded MVP after core acceptance checks pass.
- [ ] Complete release-readiness checks and deploy only when approved.

## 3. Implementation roadmap

The milestones below follow the dependency sequence in ARCHITECTURE.md and release priorities in PRODUCT.md. All application implementation milestones are pending. A visual prototype is not proof of working functionality.

### Core MVP — implement first

| Milestone | Planned deliverables | Status |
| --- | --- | --- |
| C1 — Development foundation | Complete setup Steps 4–8; documentation, AI onboarding, tooling, approved packages and structure | Complete through Step 8.9, commit `c129dda`. |
| C2 — Design system and shell | Step 9, shared primitives, themes, routing, responsive sidebar and header | Step 9 design system approved through 9.10.1. Version control is pending at 9.11, and the final responsive shell is deferred to application development. |
| C3 — Local identity and data foundation | Domain types and validation, seed fixtures, versioned storage, session and permissions; login, registration, demo and sign-out flows | Pending |
| C4 — Basic teams and projects | Basic member/team records, eligible membership, project creation/editing, directory and overview | Pending |
| C5 — Shared issue management | Issue CRUD, assignments, status/priority, reusable detail drawer/full page, List view, Kanban and accessible status transitions | Pending |
| C6 — Core application views | Basic My Issues, All Issues, Backlog, dashboard counts, essential profile and preferences | Pending |
| Core acceptance gate | Verify integrated project/issue workflow, permissions, demo isolation, responsive behavior and persistence after reload | Pending |

### Expanded MVP — after the core is stable

| Milestone | Planned deliverables | Status |
| --- | --- | --- |
| E1 — Project planning and shared domain extensions | Project brief, health, membership details, subtasks, blockers/risks, resource links, milestones and activity recording | Pending |
| E2 — Advanced issue views | Personal tabs, urgency groups, pinned issues, inline updates, multi-facet filters, grouping, bulk actions, column visibility and density | Pending |
| E3 — Backlog planning | Triage/refinement, project-and-refinement-scoped ranking, promotion to Todo, refinement warnings, accessible ordering | Pending |
| E4 — Team management | Team details, member/leadership safeguards, scoped projects and issues, workload counts, activity and team settings | Pending |
| E5 — Functional dashboard | Donut chart, calendar, condensed milestone timeline, blockers/risks, recent activity, filters and drill-downs | Pending |
| E6 — Expanded settings | Workspace configuration, reusable workspace labels, system theme, user preferences, regional/display settings, safe demo and preference resets, and About Orbit | Pending |
| E7 — Release readiness | Feature acceptance tests, responsive/accessibility review, build checks, README/documentation and approved deployment | Pending |

Introduce shared activity, label and preference infrastructure earlier if required by an approved core dependency. A dashboard layout may be prototyped earlier with clearly identified fixture data, but functional widgets must use actual canonical application records.

### Learning milestones — separate approval required

- [ ] Introduce asynchronous service contracts and TanStack Query when appropriate.
- [ ] Introduce mock REST API integration with MSW after local service contracts are stable.
- [ ] Verify loading, error, cache and mutation behavior against the mock API.

Do not implement a real backend as part of these milestones.

### Future enhancements — outside the initial MVP

Defer until explicitly approved: public landing page, saved views, full project calendar, advanced roadmaps, sprints, epics, custom phases, effort estimation, capacity planning, dependencies, comments/discussions, watching/mentions, snoozing, notifications, time tracking, file uploads, imports/exports, backup/restore, integrations, custom workflows/roles, multiple workspaces, real authentication and collaboration, ASP.NET Core/C# backend, PostgreSQL and AI features. See PRODUCT.md for the authoritative scope.

## 4. Verification gates

Before marking a feature complete:

- [ ] Confirm its approved scope and feature-specific acceptance criteria.
- [ ] Inspect the implementation and review the diff for unrelated changes.
- [ ] Run relevant available lint, typecheck, build and test commands; record the actual outcomes. Report missing scripts or skipped checks explicitly.
- [ ] Manually verify the applicable user flows, empty/error states, responsive behavior and accessibility.
- [ ] Verify data consistency, permission rules, persistence and demo/profile isolation where applicable.
- [ ] Explain the changes and remaining limitations to the developer.
- [ ] Obtain approval before marking the task complete and recording progress.

Core and Expanded MVP acceptance criteria are defined in PRODUCT.md, and testing strategy is defined in ARCHITECTURE.md. Steps 6–9 record setup verification, including browser checks for the scaffold, shared components and design system showcase. Feature-specific application tests and acceptance checks remain pending.

## 5. Current task and next action

**Current assignment** — Step 9.11, Version Control. The developer approved Steps 9.1–9.10.1. The design system commit and push await confirmation.

**Upcoming milestone** — Step 10, Application Development, follows Step 9.11 and begins with the first approved Core MVP assignment.

### Approved onboarding decisions

1. Use simulated local profile selection for sign-in without collecting or storing real passwords. Seed demo personas that can exercise Admin, Manager and Member permissions.
2. Support normal Kanban workflow transitions in Core MVP. Add refinement warnings in Expanded MVP and apply them consistently when unready backlog issues move into active development.
3. Exclude archived projects from active-work views. Authorized users may access archived records read-only through explicit archive views or filters. Block team archiving until its active projects have been archived or reassigned.
4. Derive risks from issue risk flags, blocker information, overdue issues and project health. Use the existing issue and project models.
5. Include workspace-wide reusable labels in Expanded MVP. Defer advanced label customization, registered account deletion, workspace deletion and registered workspace data resets.
6. Review the remaining proposed permission, reporting, date-filter and activity-retention defaults before implementing the affected features.
7. Address the missing Vite starter assets and their imports in Step 6. Resolved in assignment 6.1.

### Documentation follow-ups before the affected features

- Specify local profile selection and the seeded permission personas in the authentication requirements and design. The authentication reference depicts a password field. [Product authentication](PRODUCT.md#51-authentication-and-workspace-access) · [Authentication design](DESIGN.md#authentication-pages)
- State the Expanded MVP timing and transition scope wherever the backlog promotion warning is specified. [Product backlog](PRODUCT.md#57-backlog) · [Kanban and backlog ranking](ARCHITECTURE.md#71-kanban-and-backlog-ranking) · [Backlog promotion design](DESIGN.md#11-moving-issues-into-active-development)
- Specify read-only archive access through explicit views or filters and add the active-project guard to team archiving. [Workspace, teams and memberships](PRODUCT.md#81-workspace-teams-and-memberships) · [Simulated authorization and access](ARCHITECTURE.md#5-simulated-authorization-and-access) · [Team creation and management](DESIGN.md#5-team-creation-and-management)
- Clarify the source of manually flagged risks in Team Overview, the scope of future label customization, and the deferral of account deletion and registered workspace resets. [Team blockers and risks](DESIGN.md#team-blockers-and-risks) · [Future enhancements](PRODUCT.md#11-future-enhancements--outside-initial-mvp) · [Account actions](DESIGN.md#account-actions) · [Workspace Danger Zone](DESIGN.md#workspace-danger-zone) · [Local data management](DESIGN.md#local-data-management)

**Schedule:** the previous 4–6 week target is now provisional for the Core MVP only. Reassess after the core workflow is verified. No completion date is committed for the Expanded MVP. Proceed one approved task at a time.

## 6. Task history

| Date | Task | Status and evidence |
| --- | --- | --- |
| By 2026-12-09 | Environment, project initialization and Git setup | Developer reported tools accessible, Vite app running, Git identity verified, main and develop pushed. Repository not independently inspected. |
| 2026-12-09 to 2026-12-10 | Expanded UI specifications | Screen specifications prepared in conversation; actual local DESIGN.md has not been inspected. |
| 2026-12-10 | Revise PRODUCT.md | Revised file prepared; developer confirmed completion of replacement/review task. |
| 2026-12-10 | Revise ARCHITECTURE.md and AGENTS.md | Revised files prepared; developer proceeded to subsequent tasks. Local copies and diffs not verified. |
| 2026-12-10 | Revise PROGRESS.md | Revised tracker prepared. Local replacement, final review and documentation commit/push pending. |
| 2026-12-10 | Complete Step 4 — Project documentation | Developer confirmed completion. Local Git inspection verified documentation commit `fbc56c5` at `develop` and the locally recorded `origin/develop`. |
| 2026-12-10 | Complete Step 5 — AI Assistant Configuration | Developer confirmed Codex installation and permission setup and accepted the read-only onboarding report. Onboarding verified instruction recognition, installed starter dependencies and unresolved asset imports. The developer approved the decisions recorded in Section 5. |
| 2026-12-10 | Complete Step 6.1–6.7 — Project Configuration and baseline verification | Developer completed the configuration assignments. The read-only baseline review verified the starter cleanup and successful results for all five npm commands. |
| 2026-12-11 | Verify Step 6 review corrections | Confirmed the applied Git ignore rules and explicit TypeScript strict settings. Step 6.8 remains pending developer confirmation of the commit and push. |
| 2026-12-11 | Complete Step 6.8 — Version Control | Verified Step 6 commit `4566dd9` at `develop` and the locally recorded `origin/develop`. Step 6 is complete. |
| 2026-12-11 | Complete Steps 7.1–7.5 — Foundational Packages and verification | The developer completed the integration and approved the review and intentional favicon revision. All five npm commands exited successfully. |
| 2026-12-11 | Complete Step 7.6 — Version Control | The developer confirmed the commit and push. Local Git inspection verified `89a1da9` at `develop` and the locally recorded `origin/develop`. Step 7 is complete. |
| 2026-12-11 | Complete Steps 8.1–8.8 — Folder Structure and architecture verification | The developer approved the read-only review. All five npm checks passed, and static inspection found zero cycles, unresolved local imports or boundary violations. |
| 2026-12-11 | Reconcile Step 8.9 — Version Control | Recorded architecture commit `c129dda`, verified at `develop` and the locally recorded `origin/develop`. Step 8 is complete. |
| 2026-12-11 | Record Steps 9.1–9.10.1 — Design System and corrective maintenance | Recorded the developer's approval of the design system, comprehensive verification and corrective maintenance. Step 9.11 awaits confirmation of the design system commit and push. |

## 7. Task log template

Use this format for each subsequent approved task. Keep entries concise; distinguish developer-reported progress from independently verified results. Do not log speculative completion.

```markdown
### YYYY-MM-DD — Task title
- Milestone / task ID:
- Status: Pending / In progress / Blocked / Complete
- Approved scope:
- Files changed:
- Checks run and actual results:
- Manual verification:
- Decisions / blockers / untested behavior:
- Developer approval:
- Commit / branch (if approved and performed):
- Next approved action:
```

Update this document with verified progress and developer approval. Report conflicts with PRODUCT.md, ARCHITECTURE.md or DESIGN.md instead of silently changing scope or architecture. AGENTS.md governs AI conduct; the roadmap does not authorize independent implementation of pending work.
