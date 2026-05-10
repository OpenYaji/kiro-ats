# Implementation Plan: "Plugin" Hybrid Stack
Status: **PROPOSED**
Author: Gemini CLI

## Phase 1: Foundation & Environment (The "Safe" Zone)
- [ ] **Step 1.1**: Setup shared `.env.local` based on `.env.example`.
- [ ] **Step 1.2**: Initialize Supabase project and link `lib/supabase/server.ts` and `client.ts`.
- [ ] **Step 1.3**: Configure `middleware.ts` for authentication guarding.

## Phase 2: Python Agent Integration
- [ ] **Step 2.1**: Create `/agents/shared/config.py` to bridge environment variables.
- [ ] **Step 2.2**: Implement a "Hello World" Python agent in `/agents/demo/main.py`.
- [ ] **Step 2.3**: Verify the agent can read from the shared `.env.local`.

## Phase 3: Data Schema & Vault
- [ ] **Step 3.1**: Define SQL schema for `agents` and `task_logs` in `vault/migrations/`.
- [ ] **Step 3.2**: Setup Supabase triggers for real-time log updates.

## Phase 4: Frontend "Superpowers"
- [ ] **Step 4.1**: Build the `AgentCard` component in `components/features/agents/`.
- [ ] **Step 4.2**: Create a Server Action to trigger agent execution (via API call or DB signal).
- [ ] **Step 4.3**: Implement the main Dashboard in `app/(auth)/dashboard/page.tsx`.

## Phase 5: Verification & Launch
- [ ] **Step 5.1**: Run full verification suite (Lint, Typecheck, Test).
- [ ] **Step 5.2**: Perform a dry-run of the end-to-end agent triggering flow.
