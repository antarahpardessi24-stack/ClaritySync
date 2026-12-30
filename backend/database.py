
import os
from dotenv import load_dotenv
from sqlalchemy import create_engine
from sqlalchemy.engine import URL, make_url
from sqlalchemy.orm import sessionmaker, declarative_base

# Load environment variables
load_dotenv()

# Database connection
DATABASE_URL = os.getenv("DATABASE_URL")

if DATABASE_URL:
    # Production: Neon PostgreSQL
    database_url = make_url(DATABASE_URL)

    # Ensure SQLAlchemy uses psycopg2
    database_url = database_url.set(
        drivername="postgresql+psycopg2"
    )

    # Require SSL for the Neon connection
    query = dict(database_url.query)
    query.setdefault("sslmode", "require")
    database_url = database_url.set(query=query)

else:
    # Local development: PostgreSQL
    database_url = URL.create(
        drivername="postgresql+psycopg2",
        username=os.getenv("DB_USER"),
        password=os.getenv("DB_PASSWORD"),
        host=os.getenv("DB_HOST", "localhost"),
        port=int(os.getenv("DB_PORT", "5432")),
        database=os.getenv("DB_NAME"),
    )

# Create engine
engine = create_engine(
    database_url,
    pool_pre_ping=True,
)

# Create database sessions
SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine,
)

# Base class for database models
Base = declarative_base()


# FastAPI database dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
