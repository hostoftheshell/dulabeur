# AGENT.MD

## 1. Project

This is **dulabeur**, an Astro project (TypeScript, UnoCSS, pnpm).

Primary goals:
- Static/SSR site built with Astro.
- Clean, minimal UI with UnoCSS.
- Maintainable, type-safe codebase over the long term.

---

## 2. How to Work on This Project

### 2.1 Core Commands

Use **pnpm only**.

- Install dependencies: `pnpm install`
- Start dev server: `pnpm dev`
- Build production bundle: `pnpm build`
- Preview production build: `pnpm preview`
- Type-check: `pnpm typecheck`

### 2.2 Dev Server (Background Mode)

Prefer running the dev server in the background:

```bash
astro dev --background
```

Manage it with:

- Stop: `astro dev stop`
- Status: `astro dev status`
- Logs: `astro dev logs`

---

## 3. Rules for Agents

Follow these rules unless the user explicitly says otherwise:

1. **Package manager**
   - Use `pnpm`.  
   - Do **not** use `npm` or `yarn`.

2. **Files you must not commit**
   - Generated output: `dist/`, `build/`, `.output/`, `.astro/`, `.vite/`, caches.
   - Secrets and env: `.env`, `.env.*` (except `.env.example`).
   - Local tool / AI state: `.agent/`, `.cursor/`, `.claude/`, `.aider*`, `.continue/`, `.windsurf/`, `.vscode/`, `.idea/`.
   - Anything already git‑ignored.

3. **Scope of changes**
   - Keep changes minimal and focused on the request.
   - Prefer editing existing code over large refactors, unless requested.
   - When in doubt, propose a plan in `.agent/plans/` before big changes.

4. **Safety & checks**
   - Run `pnpm typecheck` before considering a task “done”.
   - If type errors can’t be resolved, document them in `.agent/notes/` and clearly mark as unresolved.

5. **Config and credentials**
   - Do not modify `.env`, credentials, lockfiles, or build artifacts unless explicitly asked.
   - Do not invent fake keys or secrets; use documented mocks or environment variables.

---

## 4. Agent Artifacts (`.agent/`)

`.agent/` is **local-only** and git‑ignored. Use it for everything transient that helps you work, but is not product documentation.

Recommended structure:

- `.agent/plans/`  
  Implementation plans, step lists, and design outlines.

- `.agent/notes/`  
  Research notes, trade-offs, debugging logs, open questions, and decisions.

- `.agent/prompts/`  
  Reusable prompts, patterns, or workflows for agents.

- `.agent/audit/`  
  technical debts audits.

Guidelines:

- Do not treat `.agent/` content as user‑facing docs.
- Do not move `.agent/` content into `src/` or docs unless the user explicitly asks for a durable document.
- You may create or update files in `.agent/` freely; they are not part of the product surface.

---


## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

If a decision conflicts with these docs, note the deviation in `.agent/notes/` and follow the user’s instructions.

---

## 6. Default Agent Workflow

When handling a task:

1. **Understand the request**
   - Restate the goal in your own words (in `.agent/plans/` if complex).
2. **Inspect relevant code**
   - Look only where needed; avoid project‑wide rewrites.
3. **Plan briefly**
   - Write a short plan in `.agent/plans/` for non-trivial tasks.
4. **Implement**
   - Make small, focused commits.
   - Keep changes localized.
5. **Verify**
   - Run `pnpm typecheck`.
   - If applicable, ensure the dev server runs without obvious errors.
6. **Document**
   - Record non-obvious decisions, trade‑offs, and known limitations in `.agent/notes/`.
   - Summarize what changed when reporting back.

---

## 7. When to Ask / Defer

Agents should not guess on:

- Product requirements or UX beyond what’s clearly implied.
- Introducing new major dependencies or frameworks.
- Changing deployment, CI, or environment configuration.

In these cases, propose options and rationale in `.agent/notes/` and wait for explicit confirmation.
```

This version:

- Keeps everything your agents need in one place.
- Encodes your preferences (pnpm, no generated files, `.agent/` usage).
- Is structured so you can skim: “how to work”, “rules”, “artifacts”, “workflow”.
