import os
from pathlib import Path
from dotenv import load_dotenv

# Shared configuration for Python agents.
# Zone: SERVER (Internal Agent Use)

# Load environment variables from the project root's .env.local
ROOT_DIR = Path(__file__).parent.parent.parent
env_path = ROOT_DIR / '.env.local'
load_dotenv(dotenv_path=env_path)

class Config:
    SUPABASE_URL = os.getenv("NEXT_PUBLIC_SUPABASE_URL")
    SUPABASE_KEY = os.getenv("SUPABASE_SERVICE_ROLE_KEY") # Agents use service role for full access
    DATABASE_URL = os.getenv("DATABASE_URL")

    @classmethod
    def validate(cls):
        """Simple validation to ensure required vars are present."""
        required = ["SUPABASE_URL", "SUPABASE_KEY"]
        missing = [var for var in required if not getattr(cls, var)]
        if missing:
            print(f"⚠️ Warning: Missing environment variables: {', '.join(missing)}")
            return False
        return True

config = Config()
