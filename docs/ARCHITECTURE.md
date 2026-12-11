# Orbit — Technical Architecture


**Scope:** Frontend-only project management application for software development teams. Core MVP first, expanded MVP second. Future features require explicit approval. See `PRODUCT.md` for requirements and `DESIGN.md` for screen specifications.

## 1. Architectural objectives

- Maintain a single authoritative source of application records across Dashboard, Projects, My Issues, All Issues, Backlog, Teams and Settings.
- Build a modular, readable React application that supports learning and incremental implementation.
- Separate UI, business rules, application services and persistence so that a future backend can replace local storage without a complete UI rewrite.
- Support typed domain data, runtime validation, responsive and accessible interfaces, and predictable error handling.
- Simulate authentication and permissions locally; do not describe them as real security or collaboration.
- Avoid speculative abstractions, unnecessary dependencies and implementation of future features before approval.

## 2. Technology stack and adoption

| Technology | Responsibility | Adoption |
| --- | --- | --- |
| React + TypeScript | Components, application logic and strict typing | Foundation |
| Vite | Development server and build tooling | Foundation |
| npm + Git/GitHub | Dependency and version control | Foundation |
| ESLint | Code quality checks | Foundation |
| Tailwind CSS + CSS custom properties | Styling and semantic design tokens | Foundation, after setup approval |
| React Router | Navigation, nested layouts, route and query state | Foundation, after setup approval |
| Lucide React | Consistent icons | Foundation, after setup approval |
| shadcn/ui | Accessible UI primitives and reusable components | Introduce selectively |
| React Hook Form + Zod | Form handling and runtime schemas | Introduce when forms/storage validation require them |
| Zustand | Shared synchronous application state, session and preferences | Introduce at persistence milestone |
| TanStack Query | Async record caching, mutations and invalidation | Later learning milestone, when services become async |
| dnd kit | Kanban, backlog and personal pin reordering | Introduce with first approved drag-and-drop feature |
| TanStack Table | Shared issue tables and display controls | Introduce when table complexity warrants it |
| Recharts | Dashboard charts and other approved visualizations | Dashboard visualization milestone |
| date-fns | Calendar and date utilities, if helpful | Introduce when needed |
| Sonner | Success/error feedback | Introduce with shared notification feedback |
| Prettier | Formatting consistency | Approved tooling setup |
| Vitest + React Testing Library | Unit and component/integration tests | Introduce before complex domain features |
| Playwright | Browser end-to-end tests | Core workflow verification milestone |
| MSW | Mock REST API transport for learning | Later, after local services are stable |

Verify installed versions, peer compatibility, package APIs and available scripts in the repository before using a library. Do not assume planned packages are installed. Use npm and commit `package-lock.json`; avoid mixing package managers. Add packages only for an approved task. Exact versions are determined at installation, not by this document.

No production backend, database, external authentication provider, file-storage service, AI API or live collaboration service is required for the initial release. The future backend direction is C# / ASP.NET Core and PostgreSQL, subject to separate design approval.

## 3. Application layers and folder ownership

Orbit uses a hybrid feature-based architecture. Features own product-specific code. Application composition, layouts, shared code and infrastructure have separate directories.

```text
src/
  app/                 # router, providers, configuration and composition
  assets/              # application logo and runtime assets
  components/          # shared UI primitives and feature-neutral composites
    ui/                # buttons, dialogs, inputs, table primitives, etc.
  hooks/               # reusable cross-feature hooks
  layouts/             # auth shell, workspace shell, settings layouts
  lib/                 # shared library helpers such as shadcn's cn re-export
  features/
    auth/              # simulated registration, login, demo, logout
    workspace/         # workspace info, membership and labels
    dashboard/         # derived overview, calendar, charts and risks
    projects/          # project directory and project details
    issues/            # shared issue domain, list, board, detail, form
    my-issues/          # personal issue views and pins
    backlog/           # triage and ranking workflows
    teams/             # team directory, members and scoped views
    milestones/        # shared milestone operations
    activity/          # activity records and feed
    settings/          # personal and workspace settings UI
  services/            # shared persistence and transport infrastructure
  stores/              # central record/session/preference state as approved
  styles/              # semantic tokens, themes, global styles
  types/               # shared domain types and enums
  utils/               # pure cross-feature helpers
  mocks/               # deterministic seed data; later MSW handlers
  test/                # common test setup and fixtures
```

This is a target ownership map, not a requirement to create all folders now. A feature may contain `components/`, `pages/`, `hooks/`, `services/`, `schemas/`, `types/` and `utils/` as needed. Add folders when there is actual code to own. Tests can be colocated with features. Keep design reference images in `docs/design-references/`, not runtime assets.

Shared issue components and rules belong to the issues feature. Consuming pages compose them with their own scope and presentation. Reuse shared project membership, milestone and label rules across pages. Keep generic UI independent of product domain types where practical.

### 3.1. Data flow

```text
Route / page
  -> shared or feature UI components
  -> feature hooks and selectors
  -> application commands / services (validation + permissions)
  -> authoritative record repository / state
  -> centralized versioned persistence adapter
  -> browser localStorage
```

A successful mutation updates authoritative state and all derived views. Application commands own multi-record changes and activity creation. Components do not call localStorage directly, implement authorization independently, or persist derived statistics. Reads use selectors/queries over the same records. Keep pure calculations separate from I/O.

### 3.2. Dependency boundaries

- Application routing may import feature page entry points and layouts. Layouts may consume shared components and application configuration.
- Features may consume shared components, utilities, hooks, types and infrastructure services. Keep a feature's implementation private. Introduce an explicit public interface when another feature has a justified need for access, such as reusing shared issue UI.
- Keep shared components independent of feature implementations. Keep infrastructure and storage services independent of React UI. Application configuration stays independent of its consumers.
- Keep the import graph acyclic. Consumers of shared entities use the authoritative model and records defined in [Domain model](#4-domain-model) and [State ownership](#61-ownership).

### 3.3. Import, export and naming conventions

Use relative imports for closely related files within a feature or module, `@/` for imports across architectural directories, and package names for external dependencies. Avoid long relative traversals. Use `import type` for type-only declarations and the `type` modifier for type specifiers in mixed imports.

Generally group imports in this order while preserving meaningful side-effect ordering, including the CSS cascade.

1. External packages.
2. Application configuration and shared types.
3. Shared components, services, hooks and utilities.
4. Feature modules.
5. Relative imports.
6. Stylesheets and other side-effect imports, where appropriate.

Prefer named exports for custom components, layouts, feature pages, hooks, utilities, services and types. Preserve the default export of `App.tsx` and generated shadcn/ui export conventions. Keep `buttonVariants` local to `button.tsx` as in the approved Fast Refresh correction. If a future consumer needs it, extract it to a separate TypeScript module and keep the lint rule enabled. Avoid unnecessary barrel files and wildcard exports.

- Use PascalCase for custom React component and page names and filenames. Preserve generated shadcn/ui names and filenames.
- Use camelCase for hooks and utilities, with hook names starting with `use`.
- Use descriptive `.config.ts` and `.types.ts` filenames where appropriate.
- Use lowercase or kebab-case feature folders.

## 4. Domain model

The following are proposed logical field contracts, not finished TypeScript declarations. Adopt them incrementally and define exact schemas with each approved feature. Use consistent camelCase property names, string IDs, typed unions and explicit nullable optional relations. Do not create speculative future fields or duplicate relationships. All mutable records should have `createdAt` and `updatedAt` where relevant. Foreign keys are internal IDs, never display names or readable issue keys.

### 4.1. Identity, workspace and team

| Model | Principal fields |
| --- | --- |
| User | `id`, `fullName`, optional `displayName`, simulated `email`, `jobTitle`, `bio`, `avatarRef`, timestamps |
| Workspace | `id`, `name`, `identifier`, `description`, `ownerId`, optional `icon`, `color`, timestamps |
| WorkspaceMembership | `id`, `workspaceId`, `userId`, `role`, `status`, timestamps |
| Team | `id`, `workspaceId`, `name`, `identifier`, `description`, `leadId`, `status`, optional `icon`, `color`, timestamps |
| TeamMembership | `id`, `teamId`, `userId`, `role`, timestamps |

- Workspace roles: `admin`, `manager`, `member`. Membership states: `active`, `inactive` (proposed internal values; actual invitations deferred).
- Team roles: `lead`, `member`. Team lifecycle: `active`, `archived`.
- A user may belong to multiple teams; each membership pair must be unique. The team lead must be an active workspace member and a member of that team. Keep the lead role and `leadId` consistent through a single leadership-change command.
- A workspace must retain at least one active administrator. Workspace owner is a reference, not a fourth role; owner removal must resolve ownership explicitly.
- User records must never contain password fields, tokens, or real authentication secrets. A local profile is a simulated persona, not a verified identity.

### 4.2. Projects and project membership

| Model | Principal fields |
| --- | --- |
| Project | `id`, `workspaceId`, `teamId`, `identifier`, `name`, `description`, `leadId`, `status`, `health`, `priority`, `startDate`, `targetDate`, optional `icon`, `color`, `brief`, timestamps |
| ProjectBrief (embedded value) | `summary`, `problem`, `scope`, `objectives`, `deliverables`, `successCriteria` |
| ProjectMembership | `id`, `projectId`, `userId`, `role`, timestamps |

- Lifecycle: `planned`, `active`, `onHold`, `completed`, `archived`.
- Health: `onTrack`, `atRisk`, `offTrack`; manually assigned. Health is independent of lifecycle.
- Project roles: `lead`, `contributor`, `stakeholder`.
- Each project belongs to exactly one team in this release. Members may belong to multiple projects. Team membership does not automatically grant project membership.
- Lead must be an eligible active project member of the owning team. Keep lead reference and membership role consistent. A stakeholder may be outside the owning team but must belong to the workspace.
- Require name and owning team. Validate project identifier and date range. A stable project identifier is proposed to generate issue display keys; avoid changing existing issue keys if a project identifier is renamed.
- Do not store completion percentage, issue counts or member avatar collections as independent project records. Derive them from relations.

### 4.3. Issues, subtasks and classification

| Model | Principal fields |
| --- | --- |
| Issue | `id`, `key`, `projectId`, `title`, `description`, `type`, `status`, `priority`, `assigneeId` (nullable), `createdBy`, `dueDate` (nullable), `labelIds`, `isBlocked`, `blockerReason`, `refinementStatus`, `backlogRank`, `boardPosition`, `completedAt`, timestamps |
| Subtask | `id`, `issueId`, `title`, `isCompleted`, `position`, timestamps |
| Label | `id`, `workspaceId`, `name`, `color`, optional `description`, timestamps |

Canonical domain values (UI labels may use spaces and title case):

- Issue status: `backlog`, `todo`, `inProgress`, `inReview`, `done`.
- Issue type: `feature`, `bug`, `improvement`, `task`.
- Priority: `urgent`, `high`, `medium`, `low`, `none` (also usable for project priority).
- Refinement status: `untriaged`, `needsRefinement`, `readyForDevelopment`.

Model rules:

- An issue has one immutable internal ID and one unique human-readable key within its workspace (e.g. ORB-024). Generate keys using a persisted, monotonic workspace/project counter; never use the current issue count, which can cause collisions after deletion. Do not reuse deleted keys. Use internal IDs for routing and relationships.
- Assignee is optional; when assigned, the person must be active in the workspace, owning team and project roster. An outside-team stakeholder is not eligible. Validate on creation and reassignment.
- Blocker is independent of workflow status; require a nonempty reason while blocked. Clear active blocker details when resolved and record the action. Do not introduce a separate Blocked workflow column.
- A move into Done sets `completedAt`; leaving Done clears it. Edits while already Done do not reset it. Completion activity preserves historical events.
- New backlog issues default to untriaged. `backlogRank` is meaningful only in the backlog and is scoped to project + refinement group. `boardPosition` is independent and scoped to project + workflow column.
- Subtask completion is independent of parent workflow status; progress is derived. Acceptance criteria can be included in the description initially.
- Use workspace label IDs rather than copying label names/colors into issues. Prevent duplicate label associations. Validate unique normalized label names within the workspace.

### 4.4. Milestones, resources, risks and activity

| Model | Principal fields |
| --- | --- |
| Milestone | `id`, `projectId`, `title`, `description`, `dueDate`, optional `responsibleUserId`, `status`, optional `completedAt`, timestamps |
| ProjectResource | `id`, `projectId`, `title`, `category`, optional `description`, `url`, `addedBy`, timestamps |
| Activity | `id`, `workspaceId`, `actorId`, `action`, `entityType`, `entityId`, optional `teamId`, `projectId`, `issueId`, minimal safe `summary`/change metadata, `createdAt` |

Milestone explicit states: `upcoming`, `inProgress`, `completed`. Overdue is derived from date and completion state. A responsible member, if present, should be eligible for the project. The dashboard and project views share milestone records. Launch dates can be milestone titles/types; do not build a second roadmap dataset.

Resources store links and metadata only. Validate URL protocol (`https:` or `http:`); never execute links as code or inject unsanitized HTML. No uploaded file contents in localStorage.

For the initial risk panel, derive blocked and overdue issues from issue records and at-risk/off-track projects from project health. A separate manually flagged issue risk may be represented by optional `riskFlag` and `riskReason` fields when the expanded risk feature is approved; no standalone risk registry, dependencies or automated risk scoring yet. Require explanatory text when a manual risk is flagged. Deduplicate items that satisfy multiple risk conditions and display their reasons.

Activity records are appended only for successful relevant domain mutations, including creation, status changes, assignments, leadership/member changes, resources, milestones and blockers. Do not log theme changes or fabricated remote actions. Historical entries can include minimal display snapshots to render safely after a target is deleted; do not keep dangling live links or sensitive values. Filter activity by current access rules, not by actor alone. Proposed retention: preserve non-sensitive historical entries with tombstoned references for deleted targets; deleted/inaccessible project history is admin-only by default. Confirm retention policy before implementing permanent deletion.

### 4.5. Personal preferences and pins

| Model | Principal fields |
| --- | --- |
| UserPreferences | `userId`, `theme`, `displayDensity`, `sidebarCollapsed`, `defaultLandingPage`, `defaultProjectView`, `defaultIssueSort`, `defaultIssueGrouping`, `dateFormat`, `timeFormat`, `firstDayOfWeek`, optional `timeZone`, per-view table visibility overrides |
| PinnedIssue | `userId`, `issueId`, `position`, optional `createdAt` |
| LocalSession | `profileId`, `userId`, `mode` (`demo` or `local`) |

- Theme: `light`, `dark`, `system`; density: `compact`, `comfortable`.
- Preference records are scoped to local profile and user. View-specific preferences override global defaults when set. Avoid persisting transient search/selection unless approved.
- Pin pairs are unique per user/issue. Pins reference existing issues; pinning does not change actual issue priority, rank or due date. Hide inaccessible pins and clean up pins for deleted issues. The pinned area can show separate shortcuts without creating duplicate records or counts.
- The browser-level appearance is available before authentication and applies across routes. Once profile preferences are implemented, the active user's theme takes precedence inside the app. Use the browser preference as the fallback when an active user theme is unavailable.
- Regional preferences format dates/timestamps. For initial urgency calculations use the device calendar date, as specified in PRODUCT.md. Do not imply that changing a display timezone changes deadline calculations. Only expose options that actually work.

### 4.6. Relationships and integrity

```text
Workspace 1 --- * WorkspaceMembership * --- 1 User
Workspace 1 --- * Team
Team      1 --- * TeamMembership      * --- 1 User
Team      1 --- * Project
Project   1 --- * ProjectMembership   * --- 1 User
Project   1 --- * Issue
Issue     1 --- * Subtask
Issue     * --- * Label (workspace-owned; via labelIds)
Project   1 --- * Milestone
Project   1 --- * ProjectResource
Workspace 1 --- * Activity (optional entity scope references)
User      1 --- * PinnedIssue         * --- 1 Issue
User      1 --- 1 UserPreferences (per local profile)
```

Use normalized collections indexed by ID or arrays with consistent indexed selectors. Do not embed full copies of users, issues, teams or labels across domain records. Embedded project brief and minimal activity snapshots are value objects, not independent entities. Validate uniqueness, required relations, membership eligibility and workspace boundaries before committing mutations.

## 5. Simulated authorization and access

Implement one permission module (for example `can(action, context, target)` and scoped selectors). Use it in route guards, button visibility, form options and command/service validation. Hiding UI alone is not sufficient even for a reliable simulation. Default to deny unrecognized actions. All checks use the active session and canonical membership records, not caller-supplied role strings.

| Action family | Admin | Manager | Member |
| --- | --- | --- | --- |
| Access project | All in workspace | Explicit project membership | Explicit project membership |
| Own profile, preferences, pins | Yes | Yes | Yes |
| Workspace settings, labels, membership/role administration | Yes | No | No |
| Team CRUD, leadership and membership | Yes | No | No |
| Create project | Valid team | Team they belong to; add creator to project | No |
| Edit/archive/restore project; manage roster, brief, health, milestones, resources | Yes | Authorized project | No |
| Permanently delete project/team | Yes, with safeguards | No | No |
| Create issue | Accessible project | Accessible project | Accessible project |
| Assign, priority, deadline, refinement, ranking, label/type management | Yes | Authorized project | No by default |
| Update status, description, subtasks, blocker | Yes | Authorized project | Own assigned issues only |
| Delete issue | Yes | Authorized project | No |
| Bulk update | Per-record permission | Per-record permission | Per-record permission |

Manager authorization means explicit project membership for management within that project; team roles and project roles do not independently elevate workspace privileges. Non-admin archived data is visible only through authorized archive views; regular active-work views exclude archived records. Proposed conservative rule: archived projects/teams are read-only until restored; admins may perform explicit archive-management actions. Team views show only accessible project/issue records to non-admins; use team membership for team-specific access, not to bypass project access. Workspace member directory visibility is separate from project access; directory administration is admin-only.

When a design specification offers an action (such as member inline priority update), render it only for users authorized by this matrix. Do not silently grant access based on UI descriptions. Member issue creation accepts safe initial defaults (e.g. unassigned, default priority, Backlog/Todo as approved) rather than permitting creation to bypass assignment/priority restrictions. Final creation defaults and any disputed role behavior must be confirmed before implementation.

These are frontend simulations only: anyone with local browser access may inspect or modify records. Never claim confidential data protection or production authorization. Actual access enforcement is deferred to a backend.

## 6. State management and derived data

### 6.1. Ownership

| State category | Location |
| --- | --- |
| Domain records | One normalized record store/repository per active profile |
| Session and active profile | Shared session state backed by validated session adapter |
| Persistent user preferences | User-scoped preference state and adapter |
| Form drafts, popovers, temporary row selection | Local component or feature state |
| Page routes, selected issue, shareable local filter context | Router params and validated URL search params |
| Counts, progress, grouping, filtered rows, risks | Pure derived selectors; never independently persisted |

Start with a small shared React state/repository or Zustand when approved. Keep exactly one authoritative in-memory record collection; persistence is a durable representation of that collection, not a second independently editable store. Use a single update path for issue and project mutations. Zustand may own the synchronous domain store initially, with separate session/preferences slices as appropriate.

When moving to async service contracts and TanStack Query, transfer authoritative UI record ownership to the query cache for migrated data; do not mirror entire collections in Zustand. Keep the underlying repository as the mock data source. Invalidate relevant queries after mutations; avoid duplicating entities through unrelated caches without consistent invalidation. Introduce the transition as an approved milestone, not parallel competing implementations.

### 6.2. Shared calculations

- Project progress: `doneIssueCount / totalIssueCount * 100`; zero issues = 0%; round only for display. Lifecycle completion is manually managed, not automatically set by progress.
- Workspace/team totals: count unique accessible records; workspace members in multiple teams count once. Team issue scope is the set of accessible projects belonging to the team, not all issues assigned to its members.
- Outstanding: status is not Done. In progress: exactly In Progress. Overdue: outstanding and date earlier than today's local date. Due today and completed issues are not overdue.
- Recently completed: current assignee, Done, valid completion instant in the last 30 days; exclude reopened issues.
- Milestone overdue: incomplete and due date earlier than today. Do not persist overdue as a status.
- Workload: counts of assigned outstanding, in-progress, due-soon, overdue and blocked issues within team project scope. Proposed due-soon window: today through next seven calendar days; label it and test boundaries. Counts do not measure hours, effort or productivity.
- Risk aggregation: derive from blocker, overdue, health and explicitly flagged issue properties; display each underlying item once with multiple reasons if applicable.

Store date-only deadlines as validated `YYYY-MM-DD` strings; compare them as calendar dates, not UTC-midnight instants. Store event timestamps as ISO UTC instants. Use an injectable clock/date helper in calculations and tests. Recalculate time-dependent selectors on day change or returning to the app; no background notification service is implied.

### 6.3. Filters, grouping and dashboard drill-down

Use a typed shared issue filter object (project IDs, assignee IDs/unassigned, creator IDs, statuses, priorities, types, labels, blocker, refinement, relevant date range and search text). Normalize URL values, ignore or report invalid values and apply access restrictions before filters. OR within one multi-value category and AND across categories, as defined in PRODUCT.md. Sort with stable tie-breakers; group the filtered results. Never mutate source arrays through sorting.

Dashboard widgets should identify their scope. Proposed baseline: project filter scopes project and issue widgets; assignee filter scopes issue metrics/deadlines and issue-related activities; date filter uses explicitly labeled due dates for deadline widgets and creation dates for issue counts, activity timestamps for activity. Project totals and milestone counts retain their own relevant scope rather than implying an issue assignee/date filter applies to unrelated records. Document the actual mapping in the UI and test it. Chart drill-down routes to All Issues with equivalent filters and status, not a separately computed data copy. Calendar selects a local date and shows matching due dates/milestones.

Bulk selection tracks internal IDs and explicitly represents the visible selection scope. Proposed MVP rule: clear selection when filter/view scope changes; no silent modification of hidden selections. Recheck permissions and validity per record before any bulk operation. Report rejected records and successful changes accurately.

## 7. Ordering, transitions and safe domain mutations

### 7.1. Kanban and backlog ranking

Use integer positions within a defined scope initially. Reindex the affected source/destination groups in a single command after a valid move; no global ordering or fractional ranking algorithm is needed for demo-scale data.

- Board scope: project + workflow status. A cross-column move updates status, board position, completion timestamp and relevant activity atomically. Reordering within a column does not change status or priority.
- Backlog scope: project + refinement status, only issues in Backlog. Default grouping by refinement and ordering by rank. Workspace-wide groups can show ranks per project, but enable reorder only for an unambiguous project/refinement group and full ranking scope. Disable reordering if filters hide relevant peers or non-manual sorting is active. Explain why.
- Move between refinement groups: update refinement status and assign a valid destination rank. Promotion to Todo preserves ID/key and creates/updates board position. Warn before promotion if not ready; apply the same rule in board, drawer, inline and bulk transitions. On return to Backlog, restore a valid refinement state and append to its ranking scope.
- Pins: user-specific ordering independent of board/backlog ordering. Support keyboard-accessible move controls alongside drag-and-drop.

### 7.2. Referential integrity and deletion

- Validate all references before saving. Prevent deletion of teams with associated projects; resolve/reassign projects explicitly before deletion. Archive preserves data.
- Membership removal must resolve affected leadership and issue assignments first; require reassignment or unassignment. Do not silently delete member accounts or unrelated memberships. Also review responsible milestone assignments when relevant.
- Issue deletion removes dependent subtasks and personal pins. Project deletion requires explicit affected-record summary and removes associated issues, subtasks, pins, memberships, milestones and resources as one validated change. Shared labels and users are preserved. Team deletion removes team membership records only after dependent relations are resolved. Apply approved activity retention policy.
- Label deletion removes all corresponding label IDs without deleting issues. Last-admin and lead invariants must hold after membership changes.
- Recheck the permission and consequences at execution time, after confirmation. Do not implement unapproved destructive actions.

## 8. Persistence and simulated identity

### 8.1. Storage layout

Retain the original Orbit-owned namespace, with per-profile isolation made explicit:

| Key | Purpose |
| --- | --- |
| `orbit:profiles` | Minimal local profile directory (simulated identifiers, no credentials) |
| `orbit:session` | Current simulated active profile/user reference |
| `orbit:data:<profileId>` | Versioned domain envelope for one local profile or explicit demo profile |
| `orbit:preferences` | Planned versioned map of preferences scoped by profile ID and user ID |
| `orbit:theme` | Browser-level appearance preference used by Step 9.5 and reserved as the public fallback when profile preferences are introduced |

`orbit:data:<profileId>` contains `schemaVersion`, `workspaceId`, normalized collections, issue key counters and other approved domain metadata. Choose one canonical location for pins (domain envelope, keyed by user) and preferences (preferences envelope); do not duplicate them. A single domain envelope supports coherent multi-record changes. Include a deterministic demo profile ID and seed only when the corresponding key is absent. Registration creates a fresh local profile/workspace and initial administrator, not a real online account. Demo/reset operations must never touch registered profile envelopes.

Suggested adapter API: `loadProfileData`, `saveProfileData`, `loadSession`, `saveSession`, `clearSession`, `loadPreferences`, `savePreferences`, and scoped reset functions. Actual signatures may evolve with implementation. Storage access remains centralized; no component-level raw localStorage calls.

### 8.2. Validation and failures

- Parse persisted JSON defensively and validate schema version, field types, IDs, references and invariants (Zod when introduced). TypeScript alone does not validate runtime input.
- Missing data and invalid/corrupt data are different states. Never silently replace corrupt data with demo records. Report an error and offer an explicit scoped recovery/reset when supported. Unsupported newer versions must not be overwritten.
- Implement versioned, tested migrations only when data schemas change; do not fabricate migration history. The initial approved schema starts at version 1 unless existing data requires another version.
- For a domain mutation: validate permissions and input, calculate next complete snapshot plus activity, validate integrity, serialize and save, then publish successful in-memory state. If persistence fails (quota, disabled storage or serialization), retain previous state and show a truthful error. Do not show success before persistence succeeds.
- Multiple localStorage keys do not form a transaction. Prefer one domain envelope for related mutations; handle profile creation/reset that spans keys with recoverable sequencing and clear errors. Revalidate stored session at startup, fail closed on missing/inactive profile and never fall back silently into another profile's data.
- MVP assumes one active editing tab. Browser storage events may later support refresh/conflict handling, but no multi-tab synchronization guarantee is provided.
- Reset only keys/records owned by Orbit and explicitly selected by the user. Never call `localStorage.clear()`. Sign out clears the simulated session, not all profile data.

Do not collect or persist real passwords, access tokens, confidential files, API secrets or sensitive organization records. If a visual reference contains password inputs, reconcile the simulation requirements with DESIGN.md before implementing; use an explicitly local demo sign-in mechanism, not fake password verification. Provide clear local-only disclosures.

## 9. Application services and future transport

Suggested service/command boundaries (names illustrative):

| Boundary | Responsibilities |
| --- | --- |
| Auth/profile service | Local profile creation, demo entry, session validation, sign out |
| Workspace/member service | Workspace info, member records, role checks and label management |
| Team service | Team CRUD, lead/membership changes, archive/restore, integrity checks |
| Project service | Project CRUD, brief, health, roster, archive/restore |
| Issue service | Issue CRUD, assignment, status transitions, subtasks, blockers and batch updates |
| Ranking service or issue commands | Board moves, backlog ranking/refinement and promotion |
| Milestone/resource service | CRUD and validation scoped to project |
| Activity service | Append activity as part of domain mutation; scoped chronological reads |
| Preferences/pins service | User-specific preferences, pin operations, scoped reset |

Keep service contracts typed with explicit success/error outcomes (validation, permission, not found, persistence, conflict). Share error mapping and domain commands across inline edits, forms, boards and bulk actions. Avoid unnecessary separate repository interfaces for every tiny record; grow boundaries when needed.

Learning progression:

1. Synchronous local repository and shared state; verify data integrity, core CRUD and persistence.
2. Introduce approved async interfaces with loading/error/retry behavior; use TanStack Query for migrated reads/mutations, preserving domain rules.
3. Introduce MSW handlers representing mock REST endpoints; route through the same repository instead of creating a second dataset. Verify transport behavior and avoid uncontrolled artificial delays.
4. Future ASP.NET Core/PostgreSQL backend replaces mock transport after separate API, auth, storage and security design.

Illustrative future API resources: `/api/projects`, `/api/projects/:id`, `/api/projects/:id/issues`, `/api/issues`, `/api/issues/:id`, `/api/teams`, `/api/users`, `/api/milestones`, `/api/labels`. REST method, pagination, auth, error and versioning contracts are deferred until the mock API milestone. Do not call real external endpoints for the MVP. Optimistic updates are optional for reversible operations with explicit rollback; prefer verified successful mutations first.

## 10. Routing and navigation

Use React Router nested routes and layouts. The following is the proposed route map (not evidence routes exist). Implement only approved screens; unavailable future tabs must not pretend to be functional.

```text
/login
/register
/workspace                        -> authorized default landing page
/workspace/overview
/workspace/my-issues
/workspace/projects
/workspace/projects/:projectId     -> project overview
/workspace/projects/:projectId/list
/workspace/projects/:projectId/board
/workspace/projects/:projectId/backlog  # scoped reuse, if approved
/workspace/projects/:projectId/resources
/workspace/projects/:projectId/activity
/workspace/issues
/workspace/issues/:issueId         # full issue page
/workspace/backlog
/workspace/teams
/workspace/teams/:teamId           -> team overview
/workspace/teams/:teamId/members
/workspace/teams/:teamId/projects
/workspace/teams/:teamId/issues
/workspace/teams/:teamId/activity
/workspace/teams/:teamId/settings
/workspace/settings                -> profile
/workspace/settings/profile
/workspace/settings/account
/workspace/settings/appearance
/workspace/settings/preferences
/workspace/settings/workspace
/workspace/settings/members
/workspace/settings/workflow
/workspace/settings/labels
/workspace/settings/data
/workspace/settings/about
```

Full project calendar, notifications settings, integrations and public landing page routes are deferred until their features are approved. Try Demo is an action on public auth pages. Settings route segments and nested paths can be refined without changing the product scope.

- Use a shared protected workspace layout with sidebar, header and `Outlet`. Auth layout stays separate. Validate session and entity access before rendering scoped data.
- Use query params for selected issue (`?issue=<internalId>`), applicable tab/filter/sort/group state and drill-downs. Validate params and preserve view context on closing detail drawer. Open the full issue route on expansion; support back navigation and direct access when the local record exists.
- Include not-found, access-denied and invalid/missing local-record states. Never expose an inaccessible issue through a direct link. Copied links only work where corresponding local data exists, not as public collaboration links.
- Route defaults must fall back to an available authorized page. Do not redirect endlessly when data is missing.
- For deployment, configure the selected host for SPA route fallback and correct Vite base path; if host cannot support fallback, choose an approved alternative routing strategy. Test direct navigation and refresh on nested routes.

## 11. Shared UI and design-system architecture

Use `DESIGN.md` for visual requirements. Define semantic CSS variables for light/dark backgrounds, surfaces, text, borders, accent, focus, semantic status and priority colors. Reuse tokens instead of page-specific hardcoded colors. Apply system theme via `prefers-color-scheme`, respond to changes when system mode is active, and respect reduced motion. Use existing logo and design references; no gradients or unapproved redesigns.

Build UI primitives once: button, input/select, dialog, drawer, popover, tabs, card, table, avatar, tooltip and feedback states. Compose domain components where reuse is real:

- Issues: `IssueTable`, `IssueRow`, `IssueCard`, `IssueDetailDrawer`, `IssueForm`, `IssueFilters`, `IssueGroup`, `BulkActionsToolbar`, status/priority/type indicators, assignee selector, subtask progress.
- Projects: shared project card/table, project form, project header, progress indicator, milestone list and resource list.
- Teams: member avatar/roster, team card, shared project/issue views scoped to team.
- Dashboard: metric card, chart wrapper, calendar, risk list, activity feed; consume domain selectors rather than inventing separate widget stores.
- Settings: shared form sections, secondary navigation, theme selector, confirmation dialogs.

Names are suggested ownership boundaries, not mandatory component files. Prefer composition and simple props over excessive generic wrappers. A full-page issue view and drawer share issue content and editing logic; on small screens show an accessible full-screen experience. Reuse table/filter infrastructure but allow My Issues and Backlog to retain their distinct purposes.

Use semantic HTML, accessible names, keyboard focus, escape-to-close where appropriate, focus restoration, non-drag alternatives, responsive layouts, and readable status indicators with text/icons as well as color. Charts require accessible text/legend and equivalent drill-down controls. Include accurate loading/empty/no-results/error/restricted states, not decorative placeholders for unfinished features. Validate input and show feedback close to the relevant control.

### 11.1. Appearance provider

`AppProviders` renders `ThemeProvider` above its single `BrowserRouter` so public and workspace routes use the same theme. The provider module owns the React context and exposes `useTheme()` as its public hook. The hook returns `theme`, `resolvedTheme` and `setTheme(theme)`, and reports misuse outside the provider. `Theme` is `light`, `dark` or `system`. `ResolvedTheme` is `light` or `dark`.

Initialize the selected preference from the validated string at `orbit:theme` using the typed storage adapter. Missing, invalid or unreadable values fall back to `system`. System Default resolves through `matchMedia('(prefers-color-scheme: dark)')` and uses Light when the media query API is unavailable. The provider subscribes to query changes only in System Default mode and removes the listener when that mode ends or the provider unmounts, including React StrictMode's development cleanup. An explicit Light or Dark choice resolves directly.

`setTheme(theme)` applies the selection for the current session and returns the adapter's `StorageResult<void>`. Store the selected preference, including `system` when selected. A failed write leaves the session choice usable and is reported by the temporary Settings control. Step 9.5 reads and writes only `orbit:theme`. Future profile preferences belong in `orbit:preferences` and take precedence for that profile. Keep the browser preference as the public fallback without mirroring the same choice into both records.

The inline `index.html` bootstrap reads the same key with the same accepted values and fallback. Before React mounts, it toggles the root `dark` class and sets `color-scheme`. The bootstrap only applies the initial DOM appearance. The provider takes over synchronization after React mounts, preserves unrelated root classes, and updates `theme-color` from the computed `--background` token once CSS is available. The static HTML metadata provides the initial fallback. First-paint behavior also depends on stylesheet loading and browser rendering.

### 11.2. Responsive and keyboard foundations

Follow the [responsive and accessibility standards](DESIGN.md#responsive-standards). Use CSS breakpoints and intrinsic sizing for layout. Keep scrolling inside a labelled region when a view needs two-dimensional presentation. Check minimum sizes alongside viewport maxima on portalled overlays, including text enlargement and short landscape viewports.

`AppRouter` uses page metadata for route titles. Its skip link leads to the active `main` landmark, which has the stable `main-content` ID and a programmatic tab stop. On client-side page changes, reset scroll and move focus to the destination main. Initial direct loads and redirects from the root leave focus in its normal starting position. Query, fragment, theme and overlay state changes within a page preserve focus. Let Radix manage modal focus containment and trigger restoration. Revisit route focus and scroll restoration when implementing full-page issue detail and nested settings.

Verify representative pages and primitives at 320, 375, 640, 768, 1024, 1280 and 1536 CSS pixels in both themes. Include keyboard-only navigation, coarse pointer, reduced motion, forced colors, text enlargement, spacing overrides, and constrained dialog and menu scrolling. Record viewport, text scaling, and actual browser zoom separately. Inspect accessible names, roles and states where tools permit. Accessibility-tree inspection and automated checks cover selected behaviors. A conformance assessment also needs assistive-technology testing, cross-browser checks, and complete feature workflows.

The Step 9.8 scaffold checks used headless Chrome, CSS viewport resizing, root font enlargement, text-spacing overrides and accessibility-tree inspection. Actual browser zoom, screen-reader operation, other browser engines and physical touch devices remain to be checked.

### 11.3. Development design system showcase

`src/dev/design-system/DesignSystemPage.tsx` composes foundations, component, iconography and interaction examples from its `components/` directory. It consumes the shared UI primitives, branding and the app-wide appearance provider. The examples use local component state and fixture text. The page links to the existing Settings selector and displays resolved appearance for reference.

`AppRouter` registers and lazy-loads `/dev/design-system` inside Vite's `import.meta.env.DEV` branch. It retains the normal skip target and route-title behavior, including when the lazy content is loading. Production builds omit the route and its module graph, so the path uses the normal not-found page. The main stylesheet (`src/index.css`) excludes `src/dev` from Tailwind's automatic source detection. The showcase utility stylesheet scans the showcase directory and references `src/styles/theme.css`, the shared definitions also loaded by the main stylesheet. Put showcase-only styling and fixture utilities in the development module graph so they stay out of production CSS.

Add representative examples when introducing reusable components where appropriate. Keep showcase dependencies directed toward the public application and shared UI interfaces. Keep feature modules, repositories and workspace data outside the examples. Verify interactions with actual shared components, switch appearance through Settings, and check a production preview of the showcase path alongside a scan of the build output.

## 12. Implementation sequence and dependency gates

Implement one approved vertical slice at a time. This sequence reconciles the core and expanded MVP in PRODUCT.md; PROGRESS.md records actual completion, not this plan.

### Core MVP

1. Development foundation: complete documentation, AI setup, tooling and approved packages; establish project structure.
2. Design system and shell: semantic tokens, themes, shared primitives, routing, responsive sidebar/header.
3. Local identity and data foundation: types, schemas, seed fixtures, persistence, session and permission helpers; login/register/demo flows.
4. Basic team/member and project operations: create/edit/list, membership eligibility, project overview. Establish real local data before dependent widgets.
5. Shared issues: CRUD, assignment, status, priority, detail drawer/full page, list, Kanban and accessible transitions.
6. Basic My Issues, All Issues, Backlog, dashboard counts and essential profile/preferences; verify an end-to-end workflow and reload persistence.

### Expanded MVP (after core verification)

7. Project brief, health, membership details, subtasks, blocker/risk fields, resources, milestones and shared activity recording. Introduce basic activity commands as soon as mutations need them, then expose feeds.
8. Advanced basic issue filters/grouping, personal tabs/urgency/pins, inline updates, bulk selection/actions and table preferences.
9. Backlog triage/refinement, project/group-scoped ranking, promotion warnings and accessible ordering.
10. Team details, scoped projects/issues, membership/leadership safeguards, workload counts, activity and settings.
11. Dashboard donut, calendar, condensed milestone timeline, risks, recent activity and scoped filters/drill-downs.
12. Expanded settings, labels, system theme, regional/display preferences, safe reset and About Orbit. Introduce label and preference infrastructure earlier where core dependencies require it.
13. Quality assurance, responsive/accessibility review, tests, documentation, production build and approved deployment.

The visual dashboard may be built earlier with clearly labeled fixture data, but its functional widgets depend on canonical project/issue/milestone/activity records. Deferred features (sprints, epics, full calendar, advanced roadmaps, dependencies, comments, time tracking, uploads, imports/exports, integrations and backend) must not create implementation dependencies for the MVP. The initial 4–6 week target applies provisionally to the core workflow, not the expanded scope.

## 13. Verification strategy

Use strict TypeScript and runtime validation at input/storage boundaries. Do not bypass compiler or lint errors through unsafe assertions, unnecessary `any`, disabled rules or fabricated test outcomes.

| Level | Representative acceptance checks |
| --- | --- |
| Unit | Zero-issue progress; urgency/date boundaries; reopened issue completion; unique keys; filter AND/OR; stable sort; scoped ranking; membership eligibility; permission matrix; milestone and risk selectors |
| Component | Forms and errors; tabs; drawer focus and close; keyboard alternatives to drag; filters and clear; bulk selection; theme control; responsive empty states |
| Integration | Profile/demo isolation; create/edit/assign/move issue across views; atomic persistence and activity; failed writes; corrupt/unsupported storage; label/membership cleanup; archive/delete safeguards; pins and preferences after reload |
| End-to-end | Demo entry and sign out; core project/issue workflow; accessible status update; reload persistence; direct nested routes; light/dark/system appearance; expanded dashboard drill-down and backlog promotion when implemented |

Use deterministic fixtures and injectable clock/ID generation where useful. Test role access at command level as well as UI. For each feature define acceptance checks before implementation, run relevant existing scripts (`npm run lint`, `npm run build`, typecheck/test scripts if present), and report actual results and untested behavior. Add tests once tooling is approved; provide manual verification steps meanwhile. Check mobile and keyboard behavior. No claims of passing tests or completed features without evidence.

## 14. Git, configuration and documentation governance

- Keep `main` stable and `develop` for integration; use focused feature branches from develop as approved. Review diffs, prefer conventional commit messages and keep lockfiles consistent.
- Do not commit, push, deploy, install dependencies, alter architecture or make unrelated edits without explicit approval. Never commit secrets, node_modules or generated build output.
- Use approved ESLint/formatting rules and TypeScript configuration. If introducing import aliases, configure the TypeScript and Vite resolution consistently and verify the build; do not assume aliases already exist.
- `PRODUCT.md` defines what and why, scope, permissions and business rules; `DESIGN.md` defines layout and behavior; this file defines technical implementation; `AGENTS.md` defines AI workflow; `PROGRESS.md` records verified status; `SETUP-AI.md` guides AI setup.
- If documents conflict, report the conflict and request approval before making a consequential change. Do not treat future requirements as currently approved implementation tasks.
- Decisions introduced in this revision include canonical enum naming, per-profile preference mapping, integer ordering, scoped activity retention proposal, due-soon window, route segment choices and dashboard filter mapping. They are proposed defaults to review before the corresponding implementation, not new user-approved functionality.

