# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

MangoNote AI is an AI-powered learning companion built with Next.js 16, React 19, and TypeScript.

## Development Commands

```bash
pnpm dev          # Start development server
pnpm build        # Build for production
pnpm start        # Start production server
pnpm lint         # Run ESLint
```

## Architecture

### Tech Stack
- **Framework**: Next.js 16 with App Router (React Server Components enabled)
- **UI**: shadcn/ui (new-york style) with Radix UI primitives
- **Styling**: Tailwind CSS 4 with CSS variables for theming
- **Forms**: react-hook-form with zod validation
- **Icons**: lucide-react

### Directory Structure
- `app/` - Next.js App Router pages and layouts
- `components/ui/` - shadcn/ui components
- `components/layout/` - Layout components (navbar, etc.)
- `lib/` - Utilities (includes `cn()` helper for class merging)
- `hooks/` - Custom React hooks

### Path Aliases
Use `@/*` for imports from the project root:
```typescript
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
```

### Adding shadcn Components
```bash
npx shadcn@latest add <component-name>
```

## Key Conventions

- Use the `cn()` utility from `@/lib/utils` for conditional class names
- CSS variables are defined in `app/globals.css`
- Components use Tailwind CSS with the neutral base color
