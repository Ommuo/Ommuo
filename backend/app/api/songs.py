"""Song generation and management API endpoints."""

import os
from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Query
from sqlalchemy import select, func, desc
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import settings
from app.core.database import get_db
from app.models.song import Song, SongStatus
from app.schemas.song import (
    SongGenerateRequest,
    SongResponse,
    SongListResponse,
    GenerationStatus,
)
from app.services.ai_music import ai_music_service

router = APIRouter(prefix="/songs", tags=["Songs"])


@router.post("/generate", response_model=SongResponse)
async def generate_song(
    request: SongGenerateRequest,
    db: AsyncSession = Depends(get_db),
):
    """Generate a new AI song based on the provided parameters."""

    # Create song record
    song = Song(
        title=request.title,
        status=SongStatus.GENERATING,
        prompt=request.prompt,
        genre=request.genre,
        sub_genre=request.sub_genre,
        mood=request.mood,
        tempo_bpm=request.tempo_bpm,
        key_signature=request.key_signature,
        duration_seconds=request.duration_seconds,
        instruments=request.instruments,
        lyrics=request.lyrics,
        language=request.language,
        vocal_style=request.vocal_style,
        reference_style_notes=request.reference_style_notes,
        artist_name=request.artist_name,
        album_name=request.album_name,
        tags=request.tags,
        description=request.description,
        ai_provider=request.ai_provider,
    )

    db.add(song)
    await db.commit()
    await db.refresh(song)

    try:
        # Generate music using AI service
        result = await ai_music_service.generate(
            prompt=request.prompt or request.title,
            genre=request.genre,
            duration_seconds=request.duration_seconds,
            tempo_bpm=request.tempo_bpm,
            key_signature=request.key_signature,
            instruments=request.instruments,
            lyrics=request.lyrics,
            language=request.language,
            vocal_style=request.vocal_style,
            mood=request.mood,
            reference_style_notes=request.reference_style_notes,
            provider=request.ai_provider,
        )

        # Update song with results
        song.status = SongStatus.COMPLETED
        song.file_path = result.get("file_path")
        song.ai_model = result.get("model")
        song.generation_cost = result.get("cost", 0)
        song.generation_time_seconds = result.get("generation_time_seconds")

        if result.get("file_path") and os.path.exists(result["file_path"]):
            song.file_size_bytes = os.path.getsize(result["file_path"])

    except Exception as e:
        song.status = SongStatus.FAILED
        song.description = (song.description or "") + f"\nError: {str(e)}"

    await db.commit()
    await db.refresh(song)
    return song


@router.post("/{song_id}/upload-reference")
async def upload_reference(
    song_id: int,
    file: UploadFile = File(...),
    db: AsyncSession = Depends(get_db),
):
    """Upload a reference song file for style matching."""

    song = await db.get(Song, song_id)
    if not song:
        raise HTTPException(status_code=404, detail="Song not found")

    # Validate file type
    allowed_types = {"audio/mpeg", "audio/wav", "audio/mp3", "audio/ogg", "audio/flac"}
    if file.content_type not in allowed_types:
        raise HTTPException(status_code=400, detail=f"File type {file.content_type} not supported")

    # Validate file size
    max_size = settings.MAX_UPLOAD_SIZE_MB * 1024 * 1024
    content = await file.read()
    if len(content) > max_size:
        raise HTTPException(status_code=400, detail=f"File too large. Max {settings.MAX_UPLOAD_SIZE_MB}MB")

    # Save file
    os.makedirs(settings.UPLOAD_DIR, exist_ok=True)
    file_path = os.path.join(settings.UPLOAD_DIR, f"ref_{song_id}_{file.filename}")
    with open(file_path, "wb") as f:
        f.write(content)

    song.reference_file_path = file_path
    await db.commit()

    return {"message": "Reference uploaded", "file_path": file_path}


@router.get("/", response_model=SongListResponse)
async def list_songs(
    page: int = Query(1, ge=1),
    per_page: int = Query(20, ge=1, le=100),
    genre: Optional[str] = None,
    status: Optional[str] = None,
    search: Optional[str] = None,
    db: AsyncSession = Depends(get_db),
):
    """List all generated songs with pagination and filtering."""

    query = select(Song)

    if genre:
        query = query.where(Song.genre == genre)
    if status:
        query = query.where(Song.status == status)
    if search:
        query = query.where(Song.title.ilike(f"%{search}%"))

    # Count total
    count_query = select(func.count()).select_from(query.subquery())
    total_result = await db.execute(count_query)
    total = total_result.scalar()

    # Paginate
    query = query.order_by(desc(Song.created_at)).offset((page - 1) * per_page).limit(per_page)
    result = await db.execute(query)
    songs = result.scalars().all()

    return SongListResponse(songs=songs, total=total, page=page, per_page=per_page)


@router.get("/{song_id}", response_model=SongResponse)
async def get_song(song_id: int, db: AsyncSession = Depends(get_db)):
    """Get details of a specific song."""
    song = await db.get(Song, song_id)
    if not song:
        raise HTTPException(status_code=404, detail="Song not found")
    return song


@router.delete("/{song_id}")
async def delete_song(song_id: int, db: AsyncSession = Depends(get_db)):
    """Delete a song and its files."""
    song = await db.get(Song, song_id)
    if not song:
        raise HTTPException(status_code=404, detail="Song not found")

    # Delete files
    for path in [song.file_path, song.reference_file_path]:
        if path and os.path.exists(path):
            os.remove(path)

    await db.delete(song)
    await db.commit()
    return {"message": "Song deleted"}


@router.get("/{song_id}/status", response_model=GenerationStatus)
async def get_generation_status(song_id: int, db: AsyncSession = Depends(get_db)):
    """Check the generation status of a song."""
    song = await db.get(Song, song_id)
    if not song:
        raise HTTPException(status_code=404, detail="Song not found")

    progress = None
    if song.status == SongStatus.COMPLETED:
        progress = 100
    elif song.status == SongStatus.GENERATING:
        progress = 50

    return GenerationStatus(
        song_id=song.id,
        status=song.status.value,
        progress=progress,
        message=f"Song is {song.status.value}",
    )
