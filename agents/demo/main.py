import sys
from pathlib import Path

# Add the agents directory to the path so we can import shared modules
sys.path.append(str(Path(__file__).parent.parent))

from shared.config import config

def main():
    print("🚀 Initializing Hello World Agent...")
    
    if not config.validate():
        print("❌ Configuration validation failed. Check your .env.local")
        return

    print(f"✅ Agent connected to Supabase: {config.SUPABASE_URL}")
    print("🤖 Status: Standing by for tasks.")

if __name__ == "__main__":
    main()
