# Mono-Repo Project

## Overview
A learning monorepo with a React frontend and TypeScript Express backend, managed with **pnpm workspaces**.

## Structure
```
mono-repo/
├── packages/
│   ├── api/       # Express + TypeScript backend (port 3001)
│   ├── web/       # React + Vite frontend (port 5173)
│   └── shared/    # Shared types/utilities (not yet created)
├── pnpm-workspace.yaml
└── package.json
```

## Tech Stack
- **Package Manager**: pnpm (workspaces)
- **Backend**: Express + TypeScript, dev runner: `tsx`
- **Frontend**: React + TypeScript, bundled by Vite

## Commands
- Install all deps: `pnpm install` (from root)
- Run commands in a workspace: `pnpm --filter <name> <command>`
- Run API dev server: `pnpm --filter api dev`
- Run web dev server: `pnpm --filter web dev`

## Current Goal
Build a simple **todo app** to learn:
1. Shared packages — sharing types between frontend and backend
2. Bundling and compiling for deployment

## Learning Mode
This project is being built step-by-step in learning mode. See `progress.md` for current status and next steps.

**Rules for teaching:**
1. **Only give ONE step at a time** — wait for the user to complete it before moving on.
2. **Invoke thinking** — before each step, ask the user a question that makes them reason about *why* we're doing it, not just *what* to do.
