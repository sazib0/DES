# Dynamic Enterprise Suite (DES)

![DES dashboard preview](Demo%20Image/DES.png)

## About

Dynamic Enterprise Suite (DES) is a web-based dashboard and a starting point for a centralized enterprise operations workspace. It is designed to bring operational tools and high-level status information together in one interface, with a modular structure that can grow as an organization's needs change.

The current project is a front-end prototype. Its dashboard metrics and activity feed are sample content, and most destinations in the sidebar are navigation placeholders. There is no backend, authentication, or live enterprise data integration configured yet.

## Intended uses and benefits

DES is intended to provide a foundation for teams building an internal operations portal. It can be extended to:

- Give staff one place to access operational modules.
- Present important status indicators and activity summaries together.
- Organize future workflows for analytics, integrations, collaboration, customization, and support.
- Reuse a consistent set of interface components as the application grows.

These are intended benefits; delivering live data, workflows, and access controls requires connecting and implementing those services.

## Current interface

- Dashboard with sample system status, user, module, task, activity, and system-health information.
- Collapsible sidebar with links grouped by enterprise function.
- Light and dark theme support.
- Reusable UI components for common interface patterns.

## Technology

- Next.js 13 with the App Router
- React 18 and TypeScript
- Tailwind CSS
- Radix UI-based components and Lucide icons

## Getting started

Prerequisites: Node.js 18 or later and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server. |
| `npm run lint` | Run ESLint checks. |
| `npm run build` | Create and validate a production build. |
| `npm run start` | Serve the production build; run `npm run build` first. |

## Project structure

```text
app/
  globals.css          Global styles and theme variables
  layout.tsx           Root layout, metadata, theme, and shared navigation
  page.tsx             Dashboard page
components/
  navigation.tsx       Collapsible sidebar and menu links
  theme-provider.tsx   Theme context provider
  user-profile.tsx     Sidebar account menu
  ui/                  Reusable interface components
hooks/
  use-toast.ts         Toast notification hook
lib/
  utils.ts             Shared utility functions
Demo Image/
  DES.png              Dashboard preview image
```

Root configuration files include `package.json` for dependencies and scripts, `next.config.js` for Next.js, `tailwind.config.ts` and `postcss.config.js` for styling, `tsconfig.json` for TypeScript, and `components.json` for UI component aliases and settings.
