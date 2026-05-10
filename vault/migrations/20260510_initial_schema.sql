-- Initial Schema for Hybrid Plugin Stack
-- Tracks agents, tasks, and real-time logs

-- 1. Agents Table: Represents the distinct Python agents
CREATE TABLE IF NOT EXISTS public.agents (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    description TEXT,
    status TEXT DEFAULT 'idle', -- 'idle', 'running', 'error'
    last_run_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Tasks Table: Represents individual execution runs of an agent
CREATE TABLE IF NOT EXISTS public.tasks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    agent_id UUID REFERENCES public.agents(id) ON DELETE CASCADE,
    user_id UUID REFERENCES auth.users(id), -- Tracks which user started the task
    status TEXT DEFAULT 'pending', -- 'pending', 'processing', 'completed', 'failed'
    input_data JSONB DEFAULT '{}', -- Parameters passed to the agent
    output_data JSONB DEFAULT '{}', -- Result from the agent
    started_at TIMESTAMPTZ,
    completed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Task Logs Table: For real-time execution feedback
CREATE TABLE IF NOT EXISTS public.task_logs (
    id BIGSERIAL PRIMARY KEY,
    task_id UUID REFERENCES public.tasks(id) ON DELETE CASCADE,
    level TEXT DEFAULT 'info', -- 'info', 'warning', 'error'
    message TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS (Row Level Security)
ALTER TABLE public.agents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.task_logs ENABLE ROW LEVEL SECURITY;

-- Policies (Simplified for demo - normally you'd restrict by user_id)
CREATE POLICY "Public agents are viewable by everyone" ON public.agents FOR SELECT USING (true);
CREATE POLICY "Users can view their own tasks" ON public.tasks FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can view logs for their own tasks" ON public.task_logs FOR SELECT 
    USING (EXISTS (SELECT 1 FROM public.tasks WHERE tasks.id = task_logs.task_id AND tasks.user_id = auth.uid()));

-- Functions & Triggers
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_agents_updated_at BEFORE UPDATE ON public.agents
    FOR EACH ROW EXECUTE PROCEDURE public.update_updated_at_column();
