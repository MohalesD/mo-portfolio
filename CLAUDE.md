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
npm run analyze      # Run project analyzer (tsx scripts/projectAnalyzer.ts)
```

## Architecture

**React 18 + TypeScript SPA** built with Vite and React Router. There is one route: `/` → `src/pages/Index.tsx`. A `src/pages/NotFound.tsx` exists but is not currently wired into `App.tsx`.

### Page structure

All portfolio content lives in `src/pages/Index.tsx`. Data constants (`NAV_ITEMS`, `SKILLS`, `PROJECTS`), sub-components (`HeroHeader`), animation variants (`FADE_UP`, `STAGGER`), and the `useReveal()` hook are all defined in that single file. The five sections are: Hero, About, Skills, Projects, Contact.

`useReveal()` is a local hook that wraps Framer Motion's `useInView` with `once: true` and a `-80px` margin — use it for all new scroll-triggered section reveals.

### Key conventions

- Path alias `@/` maps to `src/` — always use this for imports
- Utility function `cn()` from `@/lib/utils` combines clsx + tailwind-merge for conditional Tailwind classes
- Mobile breakpoint is 768px (see `src/hooks/use-mobile.tsx`)
- Dark mode is class-based via `next-themes`

### Component system

`src/components/ui/` contains shadcn/ui components plus `animated-group.tsx` (a custom animated-entry component supporting presets like `"blur-slide"`). Do not modify these directly. Add new components alongside them, not inside.

### Styling

- Tailwind CSS with CSS variables for theming (defined in `src/index.css`)
- Fonts: `--font-serif: 'Cormorant Garamond'` (used for all headings via `style={{ fontFamily: 'var(--font-serif)' }}`), `--font-sans: 'Inter'` (body default)
- Actual portfolio palette (hardcoded in `Index.tsx`): dark navy `#1B4F72`, steel blue `#5B8DB8`, light blue `#9BB7D4`, very light blue `#EBF3FB`, near-black `#0A0A0A`
- CSS variable `--primary` resolves to steel blue `hsl(210 41% 54%)` — shadcn components use this token
- Custom animations in `tailwind.config.ts`: `fade-in`, `slide-up`, `scale-in`, `shimmer`, `float`, `pulse-slow`, `gradient-x`
- Framer Motion variants `FADE_UP` and `STAGGER` are defined at module scope in `Index.tsx` for scroll reveals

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
