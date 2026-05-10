-- vault/migrations/20260510_job_tracker_schema.sql

-- Master CV storage
CREATE TABLE IF NOT EXISTS profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES auth.users(id),
    master_cv_json JSONB NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Applications tracker
CREATE TABLE IF NOT EXISTS applications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES auth.users(id),
    job_url TEXT NOT NULL,
    company_name TEXT,
    job_title TEXT,
    job_description_raw TEXT,
    tailored_cv_json JSONB,
    status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'scraping', 'tailoring', 'ready', 'applied', 'interviewing', 'rejected', 'offered')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
