
# AGENTS.md

## 1. Project Overview

This repository contains a personal portfolio website for a
BCIT Computer Systems Technology graduate seeking software
development opportunities.

The website should showcase:
- Professional background and education.
- Selected software development projects.
- Technical skills and interests.
- Resume and contact information.
- Personal interests and personality.

The website should feel like a developer's personal corner
of the internet: technically polished, approachable,
slightly playful, and professional.

It should not feel like a generic AI-generated portfolio
template or an overly corporate business website.

## 2. Technology Stack

- Astro as the primary web framework.
- TypeScript for typed components and logic.
- Tailwind CSS for styling.
- Astro content collections for project information.
- Markdown/MDX where appropriate for project descriptions.
- React components only when genuinely useful for
  interactive functionality.

Prefer Astro's native capabilities over unnecessary
client-side JavaScript.

Do not introduce a backend, database, authentication,
or CMS unless explicitly requested.

## 3. Architecture

The homepage should primarily be a single vertically
scrolling page containing:

1. Introduction / Hero
2. Featured Projects
3. Additional Projects
4. About Me
5. Technical Skills
6. Contact
7. Footer

Individual featured projects should have their own
dedicated detail pages.

Project information should be maintained separately
from presentation components.

Use reusable components and layouts where appropriate.

Avoid unnecessarily complicated abstractions.

## 4. Visual Identity

The initial visual direction is dark, technical,
modern, and approachable.

Use the following palette as the starting design system:

- Background: #0b131a
- Surface: #142532
- Accent: #27c5c2
- Primary text: #f4f7fa
- Secondary text: #b7c7ce
- Borders / separators: #1d3942

Use CSS variables or equivalent design tokens so
the palette can be adjusted centrally.

The cyan accent should be used deliberately for
emphasis, links, interactive states, and selected
headings. Avoid making all text cyan.

Prioritize:
- Strong typography.
- Clear visual hierarchy.
- Intentional whitespace.
- Consistent spacing.
- Subtle technical details.
- Responsive layouts.
- Thoughtful hover interactions.
- Restrained animation.

The website should have some personality without
sacrificing readability or professionalism.

## 5. Design Restrictions

Avoid common generic AI-generated design patterns:

- Excessive gradients and glowing effects.
- Repetitive rounded cards for every section.
- Generic SaaS landing page layouts.
- Excessive decorative icons.
- Unnecessary eyebrow labels above every heading.
- Arbitrary animations.
- Excessive use of glassmorphism.
- Generic marketing language.

Do not force every section into the same layout.

Use visual variety where it improves the experience.

Design decisions should be intentional rather than
following a predetermined template.

## 6. Content and Accuracy

Never invent:
- Project features.
- Technologies used.
- Performance statistics.
- User counts.
- Professional experience.
- Project responsibilities.

Clearly distinguish personal contributions from
group project contributions.

Use placeholder content only when explicitly identified
as placeholder content.

Writing should be concise, natural, and approachable.

A little humour is encouraged where appropriate,
particularly in the introduction and project descriptions.

Avoid excessive jokes, forced humour, or language
that undermines professional credibility.

## 7. Hosting and Deployment

The final website will be hosted using a static
hosting provider, which has not yet been selected.

Prepare the project for deployment to services such
as Cloudflare Pages, GitHub Pages, or Netlify.

Requirements:
- Use Astro static output.
- Ensure the production build works.
- Avoid unnecessary server-side dependencies.
- Avoid hardcoded localhost URLs.
- Ensure assets and navigation work when deployed.
- Keep hosting-specific configuration isolated.

Do not commit to a hosting provider until explicitly
decided.

## 8. Performance and Accessibility

- Use semantic HTML.
- Support keyboard navigation.
- Provide visible focus states.
- Maintain sufficient colour contrast.
- Respect reduced-motion preferences.
- Optimize images and videos.
- Avoid unnecessary JavaScript.
- Test desktop and mobile layouts.
- Include appropriate page titles and metadata.

## 9. Development Workflow

Before implementing substantial features:

1. Inspect the existing project structure.
2. Understand the current design system.
3. Review relevant existing components.
4. Identify the files that need modification.
5. Explain the proposed approach when the change
   involves significant architectural decisions.

Do not rewrite working components unnecessarily.

After implementation:
- Run the production build.
- Check for TypeScript errors.
- Test affected functionality.
- Review the rendered result at different widths.

Do not claim something works without verifying it.

## 10. Coding Agent Collaboration

Read this file before making project changes.

When working with GitHub Copilot or Codex, follow
the same project conventions and design decisions.

Check .agent-work/handoff.md before beginning work
if it exists.

When finishing a substantial task, update the local
handoff notes with:
- What was changed.
- Important implementation decisions.
- Files modified.
- Remaining issues.
- Suggested next steps.

Keep temporary agent notes out of version control.

Do not overwrite another agent's uncommitted work.
Inspect Git status before making significant changes.
