# Stack-Specific Folder Patterns

## Next.js App Router (SaaS)

```
project-root/
├── .env.example
├── .env.local                    # gitignored
├── .gitignore
├── next.config.ts
├── tsconfig.json
│
├── app/                          # [App Router root]
│   ├── (auth)/                   # Auth-gated routes
│   │   ├── dashboard/
│   │   │   └── page.tsx
│   │   ├── settings/
│   │   │   └── page.tsx
│   │   └── layout.tsx            # Wraps with auth check
│   ├── (public)/                 # Open routes
│   │   ├── page.tsx              # Landing/home
│   │   └── layout.tsx
│   ├── api/                      # API route handlers
│   │   └── webhooks/
│   │       └── route.ts
│   ├── globals.css
│   └── layout.tsx                # Root layout
│
├── components/                   # [CLIENT zone]
│   ├── ui/                       # Design system primitives
│   │   ├── button.tsx
│   │   └── input.tsx
│   └── features/                 # Feature-specific components
│       └── [feature-name]/
│
├── lib/                          # [SERVER zone — never import in client components]
│   ├── supabase/
│   │   ├── server.ts             # createServerClient — server only
│   │   └── client.ts             # createBrowserClient — safe for browser
│   ├── auth/
│   │   └── index.ts
│   └── utils.ts
│
├── types/                        # TypeScript interfaces
│   └── index.ts
│
├── config/                       # Non-secret app config
│   └── app.ts                    # Constants, feature flags (no keys)
│
├── public/                       # [PUBLIC zone — zero secrets]
│   └── images/
│
└── scripts/                      # Dev scripts
    └── setup.sh
```

**Boilerplate to generate:**
- `lib/supabase/server.ts` — standard server client setup with cookie handling
- `lib/supabase/client.ts` — standard browser client setup
- `.env.example` with: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`
- `.gitignore` with Next.js + Node.js patterns

**Security notes:**
- `SUPABASE_SERVICE_ROLE_KEY` — server only, never `NEXT_PUBLIC_`
- `middleware.ts` or `proxy.ts` (Next.js 16) for auth guards at the route level
- Server components can import `lib/supabase/server.ts`, client components cannot

---

## Python Backend (FastAPI / Flask)

```
backend/
├── .env.example
├── .env                          # gitignored
├── .gitignore
├── pyproject.toml                # or requirements.txt
│
├── app/                          # Application code
│   ├── __init__.py
│   ├── main.py                   # Entry point
│   ├── config.py                 # Settings via pydantic-settings
│   ├── routes/                   # API route handlers
│   │   └── __init__.py
│   ├── services/                 # Business logic
│   │   └── __init__.py
│   ├── models/                   # DB models / schemas
│   │   └── __init__.py
│   └── middleware/               # Auth, logging, rate limiting
│       └── __init__.py
│
├── tests/
│   ├── conftest.py
│   └── test_*.py
│
├── scripts/
│   └── migrate.py
│
└── Dockerfile
```

**Boilerplate to generate:**
- `app/config.py` using `pydantic-settings` (reads from `.env`)
- `.env.example` with all required vars documented
- `.gitignore`: `__pycache__/`, `.venv/`, `*.pyc`, `.env`

**Security notes:**
- All config through `pydantic-settings` — never `os.environ.get()` scattered in code
- No hardcoded URLs, keys, or credentials in source files
- `tests/` uses `.env.test` — separate from production secrets

---

## Next.js + Python Agents (Full-Stack SaaS like HermesHunt)

This is a hybrid: Next.js frontend/API + Python automation agents sharing a Supabase backend.

```
project-root/
├── .env.example                  # All vars for both Next.js + Python
├── .env.local                    # gitignored
├── .gitignore                    # Covers Node + Python patterns
│
├── app/                          # Next.js App Router
│   ├── (auth)/
│   ├── (public)/
│   └── api/
│
├── components/                   # React components
│   ├── ui/
│   └── features/
│
├── lib/                          # Next.js server utilities
│   ├── supabase/
│   └── auth/
│
├── agents/                       # Python automation layer
│   ├── scraper/                  # Job URL extraction
│   │   ├── main.py
│   │   └── requirements.txt      # Isolated deps
│   ├── stealth/                  # Browser automation
│   │   ├── main.py
│   │   └── requirements.txt
│   └── shared/                   # Common Python utilities
│       ├── supabase_client.py    # Python Supabase client
│       └── config.py
│
├── vault/                        # Data layer (DB-adjacent, not DB itself)
│   ├── migrations/               # Supabase migration files
│   ├── schemas/                  # Shared type definitions
│   └── seeds/                    # Dev-only seed data (gitignored in prod)
│
├── config/                       # Non-secret app config
│   └── app.ts
│
├── types/                        # TypeScript types
│
├── public/                       # Static assets
│
└── scripts/                      # Dev/CI scripts
    ├── setup.sh
    └── migrate.sh
```

**Boilerplate to generate:**
- `.gitignore` covering: `.env*`, `!.env.example`, `__pycache__/`, `.venv/`, `node_modules/`, `.next/`
- `.env.example` documenting all vars for both stacks
- `agents/shared/config.py` — loads from `.env` via `python-dotenv`
- `vault/migrations/.gitkeep`

**Security notes:**
- Python agents read the same `.env.local` as Next.js (or a dedicated `.env.agents`)
- `agents/shared/supabase_client.py` uses the service role key — this module is server-only
- Seeds in `vault/seeds/` should be gitignored in production environments
- Each agent subdirectory has its own `requirements.txt` to prevent dependency bleed

---

## Monorepo (Multiple Apps)

```
project-root/
├── .gitignore                    # Root-level gitignore
├── package.json                  # Workspace root (if JS monorepo)
│
├── apps/
│   ├── web/                      # Next.js app
│   ├── api/                      # Backend service
│   └── docs/                     # Documentation site
│
├── packages/
│   ├── ui/                       # Shared component library
│   ├── types/                    # Shared TypeScript types
│   └── config/                   # Shared ESLint, TS config
│
├── scripts/                      # Repo-wide scripts
│
└── .env.example                  # Top-level: shared vars
```

Each `apps/*` has its own `.env.example` for app-specific vars.

---

## .gitignore Template (Node + Python combined)

```gitignore
# Environment secrets — NEVER commit these
.env
.env.local
.env.*.local
.env.production
# Exception: the template is safe to commit
!.env.example

# Python
__pycache__/
*.py[cod]
.venv/
venv/
*.egg-info/
dist/
*.pyc

# Node
node_modules/
.next/
.turbo/
out/
build/

# Secrets and keys
*.key
*.pem
*.p12
*.pfx
secrets/
.secrets/

# Database
*.sqlite
*.db

# IDE and OS
.DS_Store
Thumbs.db
.idea/
.vscode/settings.json

# Logs
*.log
logs/
```
