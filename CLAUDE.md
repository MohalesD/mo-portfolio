# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev          # Start dev server on http://localhost:5175 (hot reload)
npm run build        # TypeScript check + Vite production build (outputs to /dist)
npm run preview      # Preview production build locally
npm run lint         # Run ESLint
npm run lint:fix     # Auto-fix ESLint issues
npm run format       # Prettier format (src/**/*.{ts,tsx,js,jsx,json,css,md})
npm run type-check   # Run TypeScript strict type checking
npm run test         # Run Vitest unit tests
```

## Architecture

**React 18 + TypeScript SPA** built with Vite and React Router (single route `/` → `src/pages/Index.tsx`).

### Key conventions

- Path alias `@/` maps to `src/` — always use this for imports
- Utility function `cn()` from `@/lib/utils` combines clsx + tailwind-merge for conditional Tailwind classes
- Mobile breakpoint is 768px (see `src/hooks/use-mobile.tsx`)
- Dark mode is class-based via `next-themes`

### Component system

`src/components/ui/` contains 49 shadcn/ui components — do not modify these directly. They are excluded from ESLint. Add new components alongside them, not inside.

### Styling

- Tailwind CSS with CSS variables for theming (defined in `src/index.css`)
- Light theme: background `#F8F7F4`, foreground `#1C1C1C`, primary purple `hsl(265 89% 50%)`
- Custom animations defined in `tailwind.config.ts`: fade-in, slide-up, scale-in, shimmer, float, pulse-slow, gradient-x
- Framer Motion is used for scroll-triggered reveals and stagger effects in `src/pages/Index.tsx`

### State & data

- **TanStack React Query** — server/async state
- **Zustand** — client state
- **Supabase** — backend/database (requires env vars)
- **@anthropic-ai/sdk** and **openai** packages are installed for AI integrations

### CodePup plugins

The Vite config includes CodePup-specific plugins (componentTagger, codepupPreview, codepupElementSelector, codepupSourceInjector). These support live component inspection in the CodePup environment and should not be removed.

### ESLint behavior

- `no-unused-vars` and `no-explicit-any` are intentionally OFF
- `src/components/ui/` and `src/main.tsx` are ignored by ESLint
