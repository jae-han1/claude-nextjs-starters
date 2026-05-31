---
name: recurring-issues
description: Patterns and bugs found repeatedly across this codebase during code review
metadata:
  type: project
---

Patterns identified during first full review (2026-05-31):

1. **navLinks duplication** — identical `navLinks` array defined separately in `header.tsx` and `mobile-menu.tsx`. Single source of truth missing.
2. **Array index used as React key** — `stats-section.tsx` and `features-section.tsx` use `index` as key. Objects have stable labels that can serve as keys.
3. **Missing aria-label on icon-only buttons** — ThemeToggle and MobileMenu buttons have no `aria-label`, failing WCAG 2.1 SC 4.1.2.
4. **Missing aria-expanded on mobile menu toggle** — isOpen state not surfaced to screen readers.
5. **MobileMenu dropdown positioning bug** — `absolute left-0 right-0` with no anchor: panel detaches from viewport on small screens because parent is `relative` but not full-width.
6. **ThemeToggle "system" theme not handled** — toggle always flips between dark/light; if user prefers system theme, clicking sets dark/light and loses system preference permanently.
7. **CtaSection email validation is incomplete** — only checks `if (!email)` truthy; invalid email strings pass client-side guard (HTML `type="email"` alone is not sufficient for UX).
8. **CtaSection lacks error boundary / abort controller** — setTimeout simulation never cleaned up on unmount; real API call would need AbortController.
9. **External links missing `target="_blank"` + `rel="noopener noreferrer"`** — GitHub, Twitter, LinkedIn links in footer open in same tab.
10. **Container className concatenation** — uses string template `\`...${className}\`` instead of `cn()` utility already available in the project.
11. **Skeleton missing React import** — `skeleton.tsx` uses `React.ComponentProps` without importing React (works due to new JSX transform but is inconsistent with other UI files that do `import * as React`).
12. **`lucide` package installed alongside `lucide-react`** — both in dependencies; only `lucide-react` is used; `lucide` (non-React) adds ~1 MB unnecessarily.

**How to apply:** Flag any of the above patterns immediately when they recur.
