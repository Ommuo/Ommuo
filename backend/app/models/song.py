from sqlalchemy import Column, Integer, String, Float, DateTime, Text, JSON, Enum as SQLEnum
from sqlalchemy.sql import func
import enum

from app.core.database import Base


class SongStatus(str, enum.Enum):
    PENDING = "pending"
    GENERATING = "generating"
    COMPLETED = "completed"
    FAILED = "failed"


class Song(Base):
    __tablename__ = "songs"

    id = Column(Integer, primary_key=True, autoincrement=True)
    title = Column(String(255), nullable=False)
    status = Column(SQLEnum(SongStatus), default=SongStatus.PENDING)

    # Generation parameters
    prompt = Column(Text, nullable=True)
    genre = Column(String(100), nullable=False)
    sub_genre = Column(String(100), nullable=True)
    mood = Column(String(100), nullable=True)
    tempo_bpm = Column(Integer, nullable=True)
    key_signature = Column(String(20), nullable=True)
    duration_seconds = Column(Integer, default=180)
    instruments = Column(JSON, nullable=True)  # List of instruments
    lyrics = Column(Text, nullable=True)
    language = Column(String(50), default="instrumental")
    vocal_style = Column(String(100), nullable=True)

    # Reference song
    reference_file_path = Column(String(500), nullable=True)
    reference_style_notes = Column(Text, nullable=True)

    # Output
    file_path = Column(String(500), nullable=True)
    file_format = Column(String(20), default="mp3")
    file_size_bytes = Column(Integer, nullable=True)
    waveform_data = Column(JSON, nullable=True)

    # Metadata for distribution
    artist_name = Column(String(255), default="Ommuo")
    album_name = Column(String(255), nullable=True)
    tags = Column(JSON, nullable=True)  # List of tags for SEO
    description = Column(Text, nullable=True)
    isrc_code = Column(String(20), nullable=True)

    # AI generation details
    ai_provider = Column(String(50), nullable=True)  # suno, musicgen, etc.
    ai_model = Column(String(100), nullable=True)
    generation_cost = Column(Float, default=0.0)
    generation_time_seconds = Column(Float, nullable=True)

    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())


class Project(Base):
    __tablename__ = "projects"

    id = Column(Integer, primary_key=True, autoincrement=True)
    name = Column(String(255), nullable=False)
    description = Column(Text, nullable=True)
    genre = Column(String(100), nullable=True)
    song_ids = Column(JSON, default=[])  # List of song IDs
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())


class Preset(Base):
    __tablename__ = "presets"

    id = Column(Integer, primary_key=True, autoincrement=True)
    name = Column(String(255), nullable=False)
    category = Column(String(100), nullable=False)  # genre, mood, style
    description = Column(Text, nullable=True)
    parameters = Column(JSON, nullable=False)  # Full parameter set
    is_system = Column(Integer, default=0)  # 1 for built-in presets
    created_at = Column(DateTime(timezone=True), server_default=func.now())
