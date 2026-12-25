# Neosis Builds — Agent and Contributor Guidelines

**File:** `AGENTS.md`  
**Version:** 1.0  
**Applies to:** All contributors, AI coding agents and development workflows.

---

## 1. Project Identity

Neosis Builds is a community-driven engineering collective.

Its philosophy is:

**Celebrate. Compete. Learn. Together.**

The project is intended to bring builders together through hackathons, collaborative projects, engineering and shared learning.

This repository contains both the public identity website and the future community platform.

All contributors and AI agents must understand the distinction between these two development tracks.

---

## 2. Branch Responsibilities

### `main` — Public Release

The `main` branch contains the public announcement website.

Its purpose is to establish the identity of Neosis Builds.

The initial scope includes:
- Homepage.
- About Neosis.
- Founder introduction.
- Core team.
- Activities and work.
- Contact and social presence.

Do not introduce unfinished platform functionality into `main`.

Do not add authentication, dashboards, member management or other future platform features unless explicitly approved as part of a release.

### `dev` — Platform Development

The `dev` branch contains the actual community platform.

It will eventually include:
- Authentication.
- Member profiles.
- Teams.
- Hackathons.
- Projects.
- Leaderboards.
- Ideas and collaboration.
- Messaging.
- Administration.
- Founder analytics.

All collaborative platform development must happen through `dev` and its feature branches.

---

## 3. Technology Guidelines

Follow the established technology direction:

- Next.js for the application framework.
- React for UI components.
- Tailwind CSS for styling.
- Supabase for backend services.
- PostgreSQL through Supabase.
- Lottie for selected animations.
- GitHub for version control.
- Vercel for the first public release.
- Cloudflare as the planned future deployment destination, subject to compatibility evaluation.

Do not introduce additional frameworks or major dependencies without justification and approval.

---

## 4. Design Principles

Neosis Builds should feel like a serious engineering collective while retaining a youthful, energetic and collaborative identity.

### Required principles

- Premium visual presentation.
- Clear typography and visual hierarchy.
- Consistent spacing.
- Responsive layouts.
- Accessible interactions.
- Consistent light and dark themes.
- Thoughtful animations.
- Reusable UI components.
- Multi-page navigation.

### Avoid

- Generic AI-generated website aesthetics.
- Unnecessary gradients.
- Excessive animations.
- Excessively long scrolling pages.
- Crowded layouts.
- Inconsistent component styling.
- Decorative elements that interfere with usability.
- Arbitrary design decisions that conflict with the design system.

The founder and core team will collectively decide the final brand identity and UI/UX direction.

Do not invent a final logo, palette or typography system before approval.

---

## 5. Development Principles

### Understand before modifying

Before changing code:

1. Inspect the existing project structure.
2. Read the relevant documentation.
3. Understand the existing implementation.
4. Identify the exact requested scope.
5. Check for existing components and utilities.
6. Plan the smallest appropriate change.

Do not rewrite existing working functionality without a clear reason.

### Keep changes scoped

- Implement only the requested functionality.
- Avoid unrelated refactoring.
- Do not create unnecessary abstractions.
- Avoid duplicate components.
- Do not leave unused files, imports or dependencies.
- Do not add placeholder features without approval.
- Do not silently change existing behaviour.

### Reusable architecture

- Prefer reusable components.
- Keep components focused on their responsibilities.
- Separate presentation from application logic where appropriate.
- Avoid unnecessarily large components.
- Keep data models and UI responsibilities distinct.
- Follow consistent naming conventions.

### Code quality

- Write readable and maintainable code.
- Use descriptive names.
- Avoid unnecessary complexity.
- Handle errors deliberately.
- Avoid suppressing TypeScript errors without justification.
- Remove debugging statements before merging.
- Follow the existing formatting and linting conventions.

---

## 6. Tailwind CSS Guidelines

Tailwind CSS is the project's standard styling approach.

Every contributor working on UI development should learn the required Tailwind conventions.

- Use consistent spacing and typography.
- Reuse design tokens.
- Avoid arbitrary values when a shared token exists.
- Do not introduce another styling framework.
- Avoid conflicting global styles.
- Maintain responsive behaviour.
- Keep dark-mode behaviour consistent.

Custom CSS is permitted when Tailwind alone is not appropriate, but it should remain intentional and documented.

---

## 7. Animation and Interaction

Animations should improve the experience, not distract from it.

Use animations for:
- Page transitions.
- Subtle entrance effects.
- Dialogs and pop-ups.
- Feedback and state changes.
- Meaningful illustrations.
- Small interaction details.

Lottie may be used where it offers a meaningful visual advantage.

Avoid:
- Continuous unnecessary motion.
- Excessive bouncing.
- Large animation files without optimization.
- Animations that delay interaction.
- Motion that cannot respect reduced-motion preferences.

Prefer smooth and immediate navigation through appropriate rendering, caching and prefetching.

Never introduce artificial delays merely to display an animation.

---

## 8. Accessibility and SEO

Target WCAG 2.2 AA.

Contributors must consider:
- Semantic HTML.
- Keyboard navigation.
- Focus visibility.
- Accessible names.
- Form labels.
- Colour contrast.
- Screen-reader support.
- Reduced-motion preferences.
- Responsive layouts.

Public pages must use appropriate:
- Page titles.
- Meta descriptions.
- Open Graph metadata.
- Canonical URLs.
- Structured metadata where relevant.
- Sitemap and robots configuration.

Do not sacrifice accessibility for visual appearance.

---

## 9. Security Rules

Security is a major requirement, particularly for the future platform.

Never:
- Expose service-role credentials.
- Commit secrets or `.env` files.
- Trust client-provided roles.
- Assume hiding a UI element provides authorization.
- Bypass server-side permission checks.
- Expose private member information.
- Publish unpublished project data.
- Disable database protection for convenience.

Future platform development must explicitly account for:
- Role-based access control.
- Supabase Row Level Security.
- Authentication and session handling.
- Server-side authorization.
- API input validation.
- Secret management.
- Audit history for important administrative actions.

Security-sensitive changes require review.

---

## 10. Database and Backend Rules

For platform development:

- Database schema changes must be documented.
- Use version-controlled migrations.
- Keep relational constraints consistent.
- Use stable internal IDs.
- Avoid duplicate sources of truth.
- Validate input on the server.
- Apply appropriate database access policies.
- Never assume a user is authorized because they can access a page.

Do not introduce database dependencies into Release 1 unless explicitly required.

---

## 11. Git and Pull Request Rules

### Branch naming

Use descriptive feature branches, for example:

- `feature/member-profiles`
- `feature/hackathon-listings`
- `feature/team-management`
- `fix/mobile-navigation`
- `docs/contribution-guidelines`

### Commit messages

Use concise, meaningful commit messages.

Examples:

- `feat: add member profile layout`
- `fix: correct mobile navigation`
- `docs: update platform roadmap`
- `refactor: simplify team components`

Avoid noisy commits and unrelated changes.

### Pull requests

Every PR should explain:
- What was changed.
- Why it was changed.
- Which requirements it addresses.
- What testing was performed.
- Any remaining limitations.

Do not merge unfinished or unreviewed changes.

---

## 12. AI Agent Operating Rules

AI coding agents must follow these rules:

1. Read `AGENTS.md` and the relevant project documentation before working.
2. Confirm the current branch before making changes.
3. Inspect the working tree before modifying files.
4. Understand the existing implementation.
5. Do not assume missing requirements.
6. Ask for clarification when an important requirement is ambiguous.
7. Do not expand the requested scope.
8. Do not modify unrelated files.
9. Do not install dependencies without justification.
10. Do not expose secrets or sensitive data.
11. Run relevant checks after modifications.
12. Report tests accurately; never claim a check passed if it was not run.
13. Summarize changed files and outstanding issues.
14. Never commit, push, merge or deploy unless explicitly authorized.

### Planning before implementation

For substantial work, provide:
- Current understanding.
- Proposed implementation.
- Files expected to change.
- Potential risks.
- Validation plan.

Wait for approval when the task requires a design or architectural decision that has not already been approved.

For small, clearly scoped tasks, avoid unnecessary planning overhead.

---

## 13. Contributor Expectations

All contributors are expected to:
- Understand the project guidelines.
- Learn the project's Tailwind CSS conventions.
- Communicate before making major architectural changes.
- Respect existing work.
- Document important decisions.
- Review changes carefully.
- Give credit to other contributors.
- Keep the collective's interests above individual recognition.

---

## 14. Scope Protection

The first public release and future platform are separate development responsibilities.

Never add a future feature to the public release merely because it appears in the long-term roadmap.

When in doubt:
1. Identify the branch.
2. Identify the release.
3. Check the PRD.
4. Confirm the feature is in scope.
5. Ask the founder if the decision remains unclear.

---

**Core principle: Build deliberately. Keep the code understandable. Respect the scope. Give contributors credit.**
