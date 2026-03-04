"""Preset and configuration API endpoints."""

from fastapi import APIRouter

from app.services.presets import (
    GENRE_PRESETS,
    MOOD_PRESETS,
    INSTRUMENT_LIBRARY,
    KEY_SIGNATURES,
    LANGUAGES,
)
from app.services.ai_music import ai_music_service

router = APIRouter(prefix="/presets", tags=["Presets"])


@router.get("/genres")
async def get_genre_presets():
    """Get all available genre presets."""
    return {"presets": GENRE_PRESETS}


@router.get("/moods")
async def get_mood_presets():
    """Get all available mood presets."""
    return {"moods": MOOD_PRESETS}


@router.get("/instruments")
async def get_instruments():
    """Get the full instrument library organized by category."""
    return {"instruments": INSTRUMENT_LIBRARY}


@router.get("/keys")
async def get_key_signatures():
    """Get all available key signatures."""
    return {"keys": KEY_SIGNATURES}


@router.get("/languages")
async def get_languages():
    """Get supported languages for song generation."""
    return {"languages": LANGUAGES}


@router.get("/providers")
async def get_providers():
    """Get available AI music generation providers and their status."""
    return {"providers": ai_music_service.get_available_providers()}


@router.get("/config")
async def get_full_config():
    """Get the complete configuration for the frontend form."""
    return {
        "genre_presets": GENRE_PRESETS,
        "mood_presets": MOOD_PRESETS,
        "instruments": INSTRUMENT_LIBRARY,
        "key_signatures": KEY_SIGNATURES,
        "languages": LANGUAGES,
        "providers": ai_music_service.get_available_providers(),
        "tempo_range": {"min": 40, "max": 300},
        "duration_range": {"min": 30, "max": 600},
    }
