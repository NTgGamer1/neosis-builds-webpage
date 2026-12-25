# Neosis Builds — Development Roadmap

**Version:** 1.0  
**Status:** Proposed execution plan  
**Primary branches:** `main` and `dev`

---

## 1. Development Strategy

Neosis Builds will be developed through two distinct tracks.

| Track | Branch | Purpose | Ownership |
|---|---|---|---|
| Public announcement | `main` | Establish the public identity | Founder-led |
| Platform development | `dev` | Build the actual community platform | Founder and contributors |

The two tracks must not be confused.

The initial public website is a deliberately limited release. The actual platform is a separate, collaborative development effort.

### Branch policy

- `main` contains the stable public release.
- `dev` contains the ongoing platform development.
- Feature branches should be created from `dev`.
- Completed features are merged into `dev` after review.
- A tested release is merged from `dev` into `main` only when approved.
- Avoid committing unfinished platform functionality directly to `main`.

---

# PART A — FIRST PUBLIC RELEASE

## Phase 0: Planning and Project Foundation

**Branch:** `main`  
**Owner:** Founder

### Tasks
- Finalize the first-release requirements.
- Establish repository structure.
- Prepare PRD and development rules.
- Define initial page architecture.
- Identify content required for the announcement.
- Establish the first deployment target.

### Deliverables
- Approved Release 1 scope.
- Repository documentation.
- Initial Next.js project.
- Basic deployment pipeline.

### Completion criteria
The team understands what the first release includes and what is explicitly excluded.

---

## Phase 1: Brand Identity

### Tasks
- Explore logo concepts.
- Select typography.
- Develop colour palette.
- Establish light and dark themes.
- Define basic visual language.
- Create reusable design tokens.
- Decide interaction and animation principles.

### Deliverables
- Logo and brand assets.
- Typography specification.
- Colour system.
- Initial design system.
- Brand usage guidelines.

### Completion criteria
The founder and core team approve a consistent visual direction.

---

## Phase 2: UI/UX Design

### Tasks
- Design homepage.
- Design About page.
- Design Founder introduction.
- Design Core Team section/page.
- Design activities and work presentation.
- Design Contact and social presence.
- Establish desktop and mobile layouts.
- Review accessibility and navigation.

### Deliverables
- Page designs.
- Component references.
- Responsive layouts.
- Interaction specifications.

### Completion criteria
The founder approves the initial website design before implementation.

---

## Phase 3: Implementation

### Tasks
- Initialize Next.js application.
- Configure Tailwind CSS.
- Implement global typography and theme.
- Create reusable components.
- Implement navigation.
- Build the approved pages.
- Add animations and transitions.
- Add SEO and social metadata.
- Implement responsive behaviour.

### Deliverables
- Working announcement website.
- Reusable component structure.
- Responsive page layouts.

### Completion criteria
All Release 1 pages are functional and reflect the approved design.

---

## Phase 4: Testing and Quality Assurance

### Tasks
- Check navigation and links.
- Test desktop and mobile layouts.
- Check theme switching.
- Test keyboard navigation.
- Check screen-reader semantics.
- Review reduced-motion behaviour.
- Run Lighthouse.
- Check SEO metadata.
- Verify image and asset optimization.
- Fix console errors and layout defects.

### Quality targets
- Lighthouse Performance: 90+ target, 95+ ambition.
- Accessibility: 90+ target, 95+ ambition.
- Best Practices: 90+ target, 95+ ambition.
- SEO: 90+ target, 95+ ambition.

These are targets, not reasons to compromise accessibility or functionality to inflate scores.

### Completion criteria
No known critical defects; the founder approves the release.

---

## Phase 5: Public Preview and Announcement

### Tasks
- Deploy the first release through Vercel.
- Configure the public domain when available.
- Verify deployment and metadata.
- Publish the repository README.
- Announce Neosis Builds through the founder's network.
- Introduce the initial core team.

### Deliverable
A live public identity website.

### Definition of done
Visitors can understand what Neosis Builds is, who is behind it and why it exists.

**This completes Release 1.**

---

# PART B — ACTUAL PLATFORM DEVELOPMENT

**Branch:** `dev`  
**Owners:** Founder and approved contributors

The platform begins after the public announcement release.

Development will proceed through the following milestones. Each milestone requires planning, implementation, testing and review.

## Milestone 1: Architecture and Foundation

### Planning
- Revisit the PRD with the core team.
- Define the complete platform architecture.
- Finalize frontend/backend boundaries.
- Define database entities and relationships.
- Design the authentication flow.
- Establish the permission model.
- Define data privacy requirements.
- Decide the final hosting and deployment architecture.

### Implementation
- Establish development environment.
- Configure Supabase.
- Set up PostgreSQL schema.
- Configure GitHub OAuth.
- Establish environment variables and secrets.
- Implement initial database access policies.
- Set up development and preview deployments.

### Completion criteria
A secure and testable application foundation exists.

---

## Milestone 2: Authentication and Membership

### Features
- GitHub authentication.
- Account creation.
- Unique Neosis usernames.
- Internal member IDs.
- Membership approval.
- Basic account settings.
- Profile privacy controls.

### Completion criteria
An approved member can authenticate and access the correct member experience.

---

## Milestone 3: Member Profiles and Discovery

### Features
- Public member profiles.
- Skills and technology lists.
- Social links.
- GitHub profile association.
- Hackathon history.
- Achievements.
- Availability status.
- Member directory.

### Completion criteria
Members can create, update and discover profiles according to privacy settings.

---

## Milestone 4: Team Management

### Features
- Team creation.
- Unique team IDs.
- Team leadership.
- Leadership transfer.
- Invitations.
- Team membership management.
- Multiple team participation.
- External hackathon team-name association.

### Completion criteria
Members can create teams and collaborate with other members.

---

## Milestone 5: Hackathon Management

### Features
- Hackathon submission.
- Listing review.
- Approval workflow.
- Reviewer identity and timestamp.
- Public hackathon listings.
- Eligibility information.
- Participation interest.
- Team association.
- Result submission and verification.

### Completion criteria
Members can discover hackathons and manage participation through Neosis.

---

## Milestone 6: Project Management

### Features
- Project creation.
- Private-by-default project entries.
- Project details.
- Team and contributor association.
- Technology stack.
- Repository and demo links.
- Project development history.
- Achievement records.
- Publication controls.
- Verification workflow.

### Completion criteria
Teams can maintain their project records and control publication appropriately.

---

## Milestone 7: Recognition and Leaderboard

### Features
- Verified participation records.
- Achievement tracking.
- Approved contribution points.
- GitHub public activity synchronization.
- Team reviews.
- Individual contribution records.
- Leaderboard calculations.
- Leaderboard views/categories.

### Completion criteria
Rankings are transparent, explainable and resistant to obvious manipulation.

---

## Milestone 8: Ideas and Collaboration

### Features
- Idea submission.
- Anonymous aggregate voting.
- Idea discovery.
- Collaboration requests.
- Team formation around ideas.
- Association with open-innovation hackathons.

### Completion criteria
Members can discover ideas and find collaborators.

---

## Milestone 9: Communication

### Features
- One-to-one messaging.
- Messaging preferences.
- Collaboration request management.
- Notifications.
- Blocking and reporting.
- Privacy and retention controls.

### Completion criteria
Members can communicate safely and manage unwanted interactions.

---

## Milestone 10: Administration and Founder Analytics

### Shared administration
- Membership review.
- Hackathon review.
- Project verification.
- Content moderation.
- Approval history.
- Permission-controlled reviewer access.

### Founder-only analytics
- Verified builders.
- Active teams.
- Projects under development.
- Participation metrics.
- Daily achievements.

### Completion criteria
Administrative responsibilities are controlled and founder-only analytics remain inaccessible to ordinary admins.

---

## Milestone 11: Community Growth and Stabilization

### Tasks
- Security review.
- Performance optimization.
- Accessibility review.
- Backup and recovery planning.
- Monitoring and error reporting.
- Documentation.
- Contributor onboarding.
- Deployment migration evaluation.
- Operational testing with real members.

### Completion criteria
The platform is ready for a controlled community rollout.

---

# 3. Collaboration and Execution Rules

1. Every feature must have a defined scope before implementation.
2. No contributor should independently expand the agreed feature scope.
3. Large features should be divided into smaller tasks.
4. Contributors should work on separate feature branches.
5. Pull requests must explain what changed and how it was tested.
6. No unreviewed feature should be merged into `dev`.
7. Do not merge unstable development code into `main`.
8. Database changes require migration files and review.
9. Security-sensitive changes require explicit review.
10. Documentation should be updated with significant architectural changes.

---

# 4. Release Management

A release is ready only when:

- Required functionality is complete.
- Testing has passed.
- Known critical issues are resolved.
- Documentation is updated.
- The founder approves the release.
- Deployment and rollback considerations are understood.

---

# 5. Important Scope Rule

The roadmap describes the intended direction, not permission to implement everything immediately.

The founder and core team will prioritize milestones based on actual capacity, learning requirements and community needs.

**Build the foundation correctly. Release incrementally. Grow with the community.**
