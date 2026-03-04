from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime


class SongGenerateRequest(BaseModel):
    title: str = Field(..., min_length=1, max_length=255)
    prompt: Optional[str] = Field(None, max_length=2000)
    genre: str = Field(..., description="Primary genre")
    sub_genre: Optional[str] = None
    mood: Optional[str] = None
    tempo_bpm: Optional[int] = Field(None, ge=40, le=300)
    key_signature: Optional[str] = None
    duration_seconds: int = Field(180, ge=30, le=600)
    instruments: Optional[list[str]] = None
    lyrics: Optional[str] = Field(None, max_length=5000)
    language: str = "instrumental"
    vocal_style: Optional[str] = None
    reference_style_notes: Optional[str] = None
    artist_name: str = "Ommuo"
    album_name: Optional[str] = None
    tags: Optional[list[str]] = None
    description: Optional[str] = None
    ai_provider: str = "suno"


class SongResponse(BaseModel):
    id: int
    title: str
    status: str
    prompt: Optional[str]
    genre: str
    sub_genre: Optional[str]
    mood: Optional[str]
    tempo_bpm: Optional[int]
    key_signature: Optional[str]
    duration_seconds: int
    instruments: Optional[list[str]]
    lyrics: Optional[str]
    language: str
    vocal_style: Optional[str]
    file_path: Optional[str]
    file_format: str
    artist_name: str
    album_name: Optional[str]
    tags: Optional[list[str]]
    description: Optional[str]
    ai_provider: Optional[str]
    generation_cost: float
    generation_time_seconds: Optional[float]
    created_at: Optional[datetime]
    updated_at: Optional[datetime]

    class Config:
        from_attributes = True


class SongListResponse(BaseModel):
    songs: list[SongResponse]
    total: int
    page: int
    per_page: int


class ProjectCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=255)
    description: Optional[str] = None
    genre: Optional[str] = None


class ProjectResponse(BaseModel):
    id: int
    name: str
    description: Optional[str]
    genre: Optional[str]
    song_ids: list[int]
    created_at: Optional[datetime]

    class Config:
        from_attributes = True


class PresetResponse(BaseModel):
    id: int
    name: str
    category: str
    description: Optional[str]
    parameters: dict

    class Config:
        from_attributes = True


class GenerationStatus(BaseModel):
    song_id: int
    status: str
    progress: Optional[int] = None
    message: Optional[str] = None
