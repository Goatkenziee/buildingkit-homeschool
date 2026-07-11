# BRAIN.md

## What this app does
BuildingKit Homeschool Hub — a complete learning platform for homeschooling parents. Includes worksheets, educational games, guided lesson plans, and milestone tracking — everything a parent needs to run school at home.

## Current state
✅ **Fully built and pushed to GitHub.** 45 files covering the full curriculum platform:
- Homepage dashboard with hero, stats, subject grid
- Worksheets page with search + subject filter
- Games page with search + subject + type filters
- Lesson Plans page with search + subject filter
- Subject detail pages (dynamic route `/subjects/[subject]`)
- Milestone Tracker component
- Curriculum data layer with 8 subjects, worksheets, games, lesson plans
- Design system: electric cobalt palette, production UI components
- TypeScript, strict mode, accessibility-ready

Deployment to Vercel is blocked due to platform infra being temporarily unavailable. User can deploy manually from the GitHub repo.

## Tech stack
- Next.js 14 (App Router), TypeScript (strict), Tailwind CSS
- Framer Motion for animations
- Lucide React for icons
- clsx + tailwind-merge for class management

## What has been built (45 files)
- `app/` — 5 pages: homepage, worksheets, games, lesson-plans, subjects/[subject]
- `components/features/` — SubjectCard, WorksheetCard, GameCard, LessonPlanCard, MilestoneTracker
- `components/ui/` — Button, Card, Input, Badge, Table, Tabs, Dialog, Toast, Skeleton, Spinner, StatCard, CommandPalette
- `components/layout/` — AppShell, Container, PageHeader
- `components/states/` — EmptyState, ErrorState, LoadingRows
- `features/auth/` — AuthForm
- `lib/` — utils.ts (cn), curriculum-data.ts (all content)
- `types/` — curriculum.ts (TypeScript types)
- Config: tailwind, postcss, next.config, tsconfig, package.json

## What's still pending
- [ ] Deploy to Vercel (blocked — platform infra temporarily unavailable)
- [ ] Add user authentication for saving progress
- [ ] Add printable PDF generation for worksheets
- [ ] Add interactive game play (actual quiz/puzzle mechanics)

## User preferences
- Electric cobalt palette (confident, editorial)
- Dark mode support
- Loading → Empty → Error → Data pattern everywhere
- Accessible, production-ready code
