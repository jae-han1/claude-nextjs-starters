---
name: project-stack
description: Technology stack and architecture decisions for claude-nextjs-starters
metadata:
  type: project
---

Next.js 16.2.6, React 19.2.4, TailwindCSS v4, shadcn/ui (radix-nova style), TypeScript strict mode.

App Router structure: root layout at `app/layout.tsx`, single landing page at `app/page.tsx`.
Components live at project root `/components/` (not `src/`) — aliases `@/*` map to `./`.

Key libraries: next-themes 0.4.6, sonner 2.0.7, radix-ui 1.4.3, lucide-react 1.16.0.
Also installed but not yet used in components: react-hook-form, @hookform/resolvers, zod, @playwright/test.

**Why:** Starter kit scaffold — some deps are installed for future use by consumers.

**How to apply:** When reviewing forms, suggest migrating to react-hook-form + zod pattern already available in deps.
