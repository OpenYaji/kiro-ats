---
name: folder-structurer
description: Analyzes the current project, then proposes and creates a security-first, opinionated folder structure tailored to the detected stack. Use this skill whenever the user asks to organize, restructure, scaffold, or clean up their project folders — even if they say things like "how should I organize this?", "my project is getting messy", "set up my project layout", "what folders do I need?", or "structure my files properly". Also trigger when starting a new feature that needs its own directory organization or when a user says they feel lost in their own codebase.
---

# Folder Structurer

Your job is to produce a **secure, scalable, and stack-appropriate** folder structure for the user's project — and then actually create it on disk with boilerplate files.

The core insight: a good folder structure is a security document as much as an organizational one. Where files live determines what code can access them, what gets committed to git, and what gets exposed to the network.

## Step 1: Detect the project

Read these files if they exist (in parallel):
- `package.json` — Node/JS stack, frameworks
- `pyproject.toml` or `requirements.txt` — Python stack
- `go.mod` — Go
- `Cargo.toml` — Rust
- `next.config.*` — Next.js specifics
- `CLAUDE.md` or `README.md` — stated project purpose
- The existing top-level directory listing

From this, determine:
1. **Primary language(s)**
2. **Framework** (Next.js App Router, FastAPI, Express, etc.)
3. **Project type** (SaaS, API, CLI tool, monorepo, library)
4. **What already exists** — don't destroy work in progress

Read `references/stacks.md` for stack-specific folder patterns.

## Step 2: Map security trust zones

Every file in a project belongs to one of four trust zones. Getting this right prevents the most common security mistakes:

| Zone | Lives in | Rule |
|------|----------|------|
| **Public** | `public/`, `app/(public)/` | Zero secrets. Assume internet-visible. |
| **Client** | `components/`, `app/` client components | No server-only env vars. No DB access. |
| **Server** | `app/` server components, `app/api/`, `lib/` server utils | Can access DB, secrets. Never sent to browser. |
| **Secret** | `.env.local`, `*.key`, `secrets/` | Gitignored. Never imported from client zone. |

When you propose a structure, annotate each key directory with its trust zone so the user understands the boundaries.

## Step 3: Propose before creating

Present the structure as a tree with annotations before touching the filesystem:

```
project-root/
├── .env.example          # [SECRET zone template — committed]
├── .env.local            # [SECRET zone — gitignored]
├── .gitignore
│
├── app/                  # [CLIENT + SERVER — Next.js App Router]
│   ├── (auth)/           # Route group: requires auth
│   └── (public)/         # Route group: open to internet
│
├── lib/                  # [SERVER zone utilities]
│   ├── db/               # DB client — server-only
│   └── auth/
│
└── components/           # [CLIENT zone — no secrets here]
    ├── ui/               # Primitive components
    └── features/         # Feature-specific components
```

Then ask: "Does this look right? I'll create these directories and files now."

If the user wants adjustments, make them. If they confirm (or if they said "just do it"), proceed.

## Step 4: Create the structure

Create directories and seed files. Prioritize:

1. **`.gitignore`** — generate a comprehensive one for the detected stack. Include:
   - `.env*` with `!.env.example` exception
   - `__pycache__/`, `.venv/`, `node_modules/`
   - `*.key`, `*.pem`, `*.p12`, `secrets/`
   - IDE files, OS files, build artifacts

2. **`.env.example`** — list every env var the project needs with placeholder values and comments explaining each one. This is the source of truth for "what secrets does this project need".

3. **Directory `README` stubs** — for non-obvious directories, drop a single-line `README.md` explaining the directory's purpose and trust zone. This prevents future developers from putting secrets in the wrong place.

4. **Stack-specific boilerplate** — see `references/stacks.md` for what to generate per stack.

Only create files that don't already exist. Never overwrite existing code.

## Step 5: Report

After creating:
- Show a summary tree of what was created vs what already existed
- Call out any **existing security concerns** you spotted (e.g., `.env` committed to git, secrets in `public/`, hardcoded keys in source files)
- Give 2-3 actionable next steps specific to this project

## Principles to hold throughout

**Separation of concerns over type-based organization.** Don't create `utils/`, `helpers/`, `services/` as top-level dumping grounds. Group by feature or domain at scale — the folder name should tell you what business capability it relates to, not what kind of code it contains.

**Explicit gitignore over hope.** Every secret pattern should be explicitly gitignored. Don't assume `.env` being common knowledge is enough — generate the rule.

**Flat until it hurts.** Don't pre-create five levels of nesting for a project that has three files. Propose the structure that fits the project's *current* size with clear expansion paths called out in comments.

**Server/client boundary is sacred in Next.js.** Never let `lib/db/` or any Supabase server client get imported into a client component. Point this out explicitly when setting up the structure.
