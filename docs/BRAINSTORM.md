# Project Brainstorm: "Plugin"
Status: **DRAFT**
Date: 2026-05-10

## 1. Vision & Purpose
The goal is to build a "Plugin" application. Given the current Next.js 16 stack and the provided architecture references, we are targeting a **Hybrid Next.js + Python Agents** architecture. This allows for a modern, reactive frontend coupled with powerful automation or data processing capabilities.

## 2. Target Architecture: Next.js + Python Agents
This stack is ideal for a "plugin" that needs to interact with external data, perform background tasks, or provide automated intelligence.

### Key Components:
- **Frontend**: Next.js 16 (App Router) for the dashboard, user management, and real-time updates.
- **Backend API**: Next.js Route Handlers (TypeScript) for client-facing logic and auth.
- **Automation Layer**: Python-based agents (located in `/agents`) for specialized tasks (scraping, AI, processing).
- **Data Layer**: Supabase (PostgreSQL + Auth + Storage) as the shared source of truth.

## 3. Core Features (Initial Ideas)
- **Agent Dashboard**: Monitor and trigger Python agents from the web UI.
- **Real-time Logs**: Stream agent execution logs to the frontend via Supabase Realtime or Webhooks.
- **Configuration Engine**: A central UI to manage agent parameters (API keys, target URLs, etc.).

## 4. User Experience (UX)
- **Visual Style**: Clean, high-impact dashboard (Vanilla CSS/Tailwind 4).
- **Feedback Loops**: Instant UI updates when background agents complete tasks.

## 5. Potential Constraints & Risks
- **Secret Management**: Ensuring both Next.js and Python agents have secure access to the same `.env.local` keys.
- **State Synchronization**: Maintaining consistency between the SQL database and the long-running Python processes.
