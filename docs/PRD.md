# Neosis Builds — Product Requirements Document

**Project:** Neosis Builds  
**Document:** Product Requirements Document (PRD)  
**Version:** 1.0  
**Status:** Initial specification  
**Founder:** Nikhil Maurya  
**Repository:** `Neosis-Builds`  
**Initial release:** Public announcement website

---

## 1. Product Overview

Neosis Builds is a community-driven engineering collective founded to bring builders, developers and students together through hackathons, collaborative projects, engineering and shared learning.

It is intended to become a platform where people can discover opportunities, find teammates, build projects, participate in hackathons, share achievements and grow together.

Neosis is not intended to be a personal portfolio or a conventional student club website. It represents a collective identity in which every contributor receives recognition for their work.

### Brand philosophy

**Celebrate. Compete. Learn. Together.**

### Long-term vision

Build a sustainable engineering community that begins within the founder's college, develops a presence across Delhi NCR and potentially expands nationally.

The initial focus is on building a connected local community. Wider expansion will depend on the collective's ability to coordinate members, teams, communication and participation in hackathons.

---

## 2. Product Objectives

1. Establish a recognizable identity for Neosis Builds.
2. Bring interested students and builders together.
3. Encourage participation in hackathons and collaborative engineering.
4. Recognize individual and team contributions.
5. Create a public record of the collective's projects, experiences and achievements.
6. Develop a platform that can gradually support a larger engineering community.

## 3. Target Audience

### Primary audience
- College classmates and batchmates.
- Seniors and juniors.
- Students interested in software development, AI/ML, robotics and engineering.
- People looking for hackathon teammates and collaborators.

### Secondary audience
- Recruiters and companies looking for emerging talent.
- Organizations interested in student builders.
- Hackathon organizers and potential community partners.
- Developers and contributors outside the initial college community.

---

# PART A — RELEASE 1: PUBLIC WEBSITE

## 4. Release 1 Overview

**Branch:** `main`

The first release is a public announcement and identity website.

It announces the existence of Neosis Builds and introduces the people, vision and initiative behind it.

It is not the complete community platform.

### Primary objective

Make Neosis Builds publicly visible and communicate:

- What Neosis Builds is.
- Why it exists.
- Who founded it.
- Who is building it.
- What the collective aims to achieve.
- How interested people can connect with it.

### 4.1 Functional Requirements

#### A. Homepage
- Introduce Neosis Builds.
- Clearly communicate its purpose and philosophy.
- Present a strong visual identity.
- Explain the initiative in a concise and engaging way.
- Provide navigation to relevant public pages or sections.

#### B. About Neosis
- Explain the vision and mission.
- Describe the collective's purpose.
- Communicate its college-first starting point and future ambitions.

#### C. Founder Introduction
- Introduce the founder.
- Explain the motivation behind starting Neosis.
- Present the founder's vision and commitment.
- Keep the focus on the initiative rather than turning the site into a personal portfolio.

#### D. Core Team
- Introduce the people helping establish Neosis.
- Display names, roles and relevant public links.
- Give contributors appropriate recognition.

#### E. Activities and Work
- Present the initiative's activities and direction.
- Feature available projects or achievements only when genuine information exists.
- Do not invent projects, results or accomplishments to fill empty sections.

#### F. Contact and Social Presence
- Provide available official contact and social links.
- Make it easy for interested people to follow or contact the initiative.

### 4.2 Release 1 Non-Functional Requirements

- Premium, distinctive and consistent design.
- Multi-page identity rather than one excessively long scrolling page.
- Responsive desktop and mobile layouts.
- Light and dark themes, with a switcher.
- Tailwind CSS styling.
- Smooth page transitions and restrained animations.
- Lottie animations where they add meaningful value.
- Semantic HTML and accessibility-conscious components.
- SEO-friendly page structure and metadata.
- Social sharing previews.
- WCAG 2.2 AA as the accessibility target.
- Lighthouse target of 90+ across all categories, aiming for 95+.
- No unnecessary loading delays or decorative loading screens that harm usability.

### 4.3 Release 1 Exclusions

The following are explicitly outside the first release:

- User registration and authentication.
- GitHub OAuth integration.
- Member dashboards.
- Role-based access control.
- Team creation and management.
- Hackathon submission workflows.
- Project submission and publication workflows.
- Leaderboards.
- Direct messaging.
- Idea boards.
- Collaboration requests.
- Admin/reviewer panel.
- Founder analytics dashboard.
- Automated GitHub activity synchronization.
- Database-backed member management.

These belong to the future platform and must not unnecessarily complicate the announcement website.

### 4.4 Release 1 Success Criteria

The first release is successful when:

1. Neosis Builds has a live public website.
2. Visitors understand the initiative and its purpose.
3. The founder and initial core team are represented.
4. The website establishes a recognizable initial brand identity.
5. The site works across desktop and mobile.
6. Search engines can discover and index the intended public pages.
7. The codebase is organized well enough to support future development.

There is no requirement to achieve a particular membership count or launch the complete platform in this release.

---

# PART B — FUTURE PLATFORM

## 5. Platform Overview

**Development branch:** `dev`

The future platform will turn Neosis Builds from a public identity into a functioning engineering community.

It will use the same overall brand and application identity, with public pages and authenticated member functionality.

Development will happen incrementally and collaboratively.

## 6. Functional Requirements

### 6.1 Authentication and Membership

- Initially support GitHub OAuth.
- Initial membership cohort may be limited to approximately 50 people.
- Membership requires account creation and approval/verification.
- Every member receives a unique Neosis username and internal member ID.
- Members can manage their public profile and privacy preferences.
- Additional authentication methods can be considered later.

### 6.2 Member Profiles

Profiles may contain:

- Name and profile photo.
- Short introduction.
- Member title and skills.
- Technologies and areas of interest.
- GitHub, LinkedIn, portfolio and Discord links.
- Hackathon participation history.
- Achievements.
- Project contributions.
- Availability to join hackathons or teams.
- Resume, subject to member-controlled privacy settings.
- Contact information, subject to privacy preferences.

### 6.3 Teams

- Any eligible member can create a team.
- Each team receives a unique team ID.
- Team creator becomes the initial leader.
- Leadership can be transferred to another member.
- Members can belong to multiple teams.
- Teams can invite members and manage their membership.
- Neosis team identity and external hackathon registration name remain separate fields.
- Team members and contributions must be identifiable.

### 6.4 Hackathons

Members can submit hackathon listings containing:

- Name.
- Organizer.
- Date.
- Location.
- Registration URL.
- Eligibility requirements.

Submissions go to authorized reviewers.

After approval:
- The listing becomes publicly available.
- The reviewer and approval time are recorded.
- The verified submitter receives contribution credit.

Members can express interest, find teammates and create Neosis teams for listed hackathons.

Multiple Neosis teams may participate in the same hackathon.

### 6.5 Projects

Each project has a reusable, dynamically generated detail page.

Potential project information:

- Project name and description.
- Problem statement.
- Status: Idea, Planning, Building, Complete or Active.
- Associated hackathon.
- Team and individual contributors.
- Technology stack.
- Repository link.
- Live demo.
- Achievements and results.
- Development journey.
- Team thoughts.
- Lessons learned.

Projects should remain private by default during active hackathons.

Publication must account for hackathon completion, verification and the team leader's publication preference. Postponed events and changed dates must be handled safely.

### 6.6 Builder Leaderboard

The leaderboard should recognize participation and meaningful contribution, not only wins.

Potential scoring inputs:

- Verified hackathon participation.
- Hackathon achievements.
- Public GitHub activity.
- Verified contributions to Neosis.
- Open-source project contributions.
- Approved hackathon submissions.
- Structured peer reviews.

Review-based scoring must be designed to reduce manipulation, retaliation and popularity bias.

The founder receives no automatic ranking advantage. Ranking must reflect actual participation and contribution.

Multiple leaderboard views or categories may be explored.

### 6.7 Idea and Collaboration System

- Members can publish ideas.
- Other members can provide anonymous aggregate voting feedback.
- Members can discover ideas and seek collaborators.
- The idea creator initially leads the project team.
- Members can invite potential collaborators.
- Ideas can be associated with open-innovation hackathons.

### 6.8 Communication

Potential functionality:

- Member discovery.
- Collaboration requests.
- One-to-one messaging.
- Message and request privacy controls.
- Blocking and reporting.
- Notification preferences.

Messaging availability should be controlled by member preferences.

### 6.9 Administration

Authorized reviewers can use a shared administration workspace to:

- Review membership requests.
- Approve hackathon submissions.
- Verify project and achievement information.
- Moderate community content.
- Record approval actions.

The founder retains final control over permissions.

### 6.10 Founder Analytics

A separate founder-only dashboard may display:

- Verified builders.
- Active teams.
- Projects under development.
- Participation statistics.
- Daily achievements.

It must not be accessible to ordinary administrators.

---

## 7. Technology Direction

| Layer | Planned technology |
|---|---|
| Frontend framework | Next.js |
| Styling | Tailwind CSS |
| UI | Reusable React components |
| Animation | Lottie and lightweight React interactions |
| Backend services | Supabase |
| Database | PostgreSQL through Supabase |
| Initial public deployment | Vercel |
| Future deployment | Cloudflare, after compatibility evaluation |
| Version control | Git and GitHub |

The first release should not integrate every planned backend service merely because the future platform will need them.

### 7.1 Data and Integration Principles

- Every member must have a stable internal identity.
- Every team must have a unique team identity.
- Public GitHub data is the intended initial source for GitHub contribution metrics.
- Synchronization should happen through scheduled jobs rather than on every page request.
- Sensitive credentials must never be exposed in client-side code.
- Supabase Row Level Security must be designed before exposing database operations to users.
- Member privacy must be respected.

---

## 8. Security and Privacy

Security is a major requirement for the future platform.

The detailed security design is intentionally deferred to the platform architecture phase.

It must address:

- Role-based access control.
- Authentication and session management.
- Database Row Level Security.
- API authorization and validation.
- Secret and credential management.
- Private project protection.
- Member privacy.
- Admin permission boundaries.
- Audit history for important administrative actions.

No user should be able to gain access merely by modifying a client-side role or request.

---

## 9. Design and Accessibility

### Brand identity
To be developed collaboratively by the founder and core team.

Decisions required:
- Logo.
- Typography.
- Colour palette.
- Visual system.
- Component design.
- Interaction language.

### Design principles
- Premium and distinctive.
- Youthful but professional.
- Collaborative and energetic.
- Minimal unnecessary movement.
- Clear hierarchy.
- Multi-page navigation.
- Desktop-first visual design with responsive mobile support.

### Accessibility
Target WCAG 2.2 AA.

### SEO
Public-facing pages should have:
- Appropriate title and description metadata.
- Open Graph metadata.
- Structured metadata where appropriate.
- Canonical URLs.
- Sitemap and robots configuration.
- Search-engine-friendly content.

---

## 10. Budget and Licensing

### Budget
Initial objective: zero budget.

Prefer free tiers and open-source technologies. Future expenses should be justified and, if necessary, community-driven.

### Repository visibility and licensing

This project is licensed under the GNU General Public
License v3.0. See the [LICENSE](LICENSE) file.

## 11. Product Principles

1. Recognition should be based on contribution, not ownership or popularity.
2. The founder does not receive automatic leaderboard privileges.
3. The first release must remain small and achievable.
4. Platform features should be developed incrementally.
5. Unpublished projects must be protected.
6. Member privacy is a first-class requirement.
7. The community should be collaborative, competitive and supportive.
8. Engineering quality should take priority over unnecessary complexity.
9. Design decisions should be made collaboratively.
10. Every feature must have a clear purpose.

---

## 12. Product Roadmap Direction

The project will proceed through separate releases:

- Release 1: Public identity and announcement website.
- Platform foundation: Authentication, database, member identity and permissions.
- Community: Profiles, teams and member discovery.
- Hackathons: Listings, participation and results.
- Projects: Submissions, details and publication.
- Recognition: Leaderboards and contribution tracking.
- Collaboration: Ideas, requests and messaging.
- Growth: Analytics, community expansion and operational improvements.

The detailed development roadmap is maintained separately in `ROADMAP.md`.

---

**Document owner:** Founder, Neosis Builds  
**Status:** Initial specification; subject to collaborative review and approval.
