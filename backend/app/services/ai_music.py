"""
AI Music Generation Service

Handles integration with multiple AI music generation providers:
- Suno API (primary, best quality)
- Replicate/MusicGen (secondary, self-hostable)
- Future: Custom fine-tuned models

This service abstracts the provider-specific logic so the rest of the app
doesn't need to know which AI is being used.
"""

import asyncio
import json
import os
import time
import uuid
from typing import Optional

import httpx

from app.core.config import settings


class AIMusicService:
    """Main service for AI music generation."""

    def __init__(self):
        self.providers = {
            "suno": SunoProvider(),
            "musicgen": MusicGenProvider(),
            "mock": MockProvider(),
        }

    async def generate(
        self,
        prompt: str,
        genre: str,
        duration_seconds: int = 180,
        tempo_bpm: Optional[int] = None,
        key_signature: Optional[str] = None,
        instruments: Optional[list[str]] = None,
        lyrics: Optional[str] = None,
        language: str = "instrumental",
        vocal_style: Optional[str] = None,
        mood: Optional[str] = None,
        reference_style_notes: Optional[str] = None,
        provider: str = "suno",
    ) -> dict:
        """Generate a song using the specified AI provider."""

        # Build the enhanced prompt
        enhanced_prompt = self._build_prompt(
            user_prompt=prompt,
            genre=genre,
            mood=mood,
            tempo_bpm=tempo_bpm,
            key_signature=key_signature,
            instruments=instruments,
            vocal_style=vocal_style,
            reference_style_notes=reference_style_notes,
        )

        # Select provider
        ai_provider = self.providers.get(provider)
        if not ai_provider:
            # Fallback to mock for development
            ai_provider = self.providers["mock"]

        start_time = time.time()

        result = await ai_provider.generate(
            prompt=enhanced_prompt,
            lyrics=lyrics,
            language=language,
            duration_seconds=duration_seconds,
        )

        result["generation_time_seconds"] = round(time.time() - start_time, 2)
        result["provider"] = provider

        return result

    def _build_prompt(
        self,
        user_prompt: str,
        genre: str,
        mood: Optional[str] = None,
        tempo_bpm: Optional[int] = None,
        key_signature: Optional[str] = None,
        instruments: Optional[list[str]] = None,
        vocal_style: Optional[str] = None,
        reference_style_notes: Optional[str] = None,
    ) -> str:
        """Build an enhanced prompt from user parameters."""

        parts = []

        # Genre and mood
        if mood:
            parts.append(f"{mood} {genre} song")
        else:
            parts.append(f"{genre} song")

        # User's description
        if user_prompt:
            parts.append(user_prompt)

        # Musical parameters
        params = []
        if tempo_bpm:
            params.append(f"{tempo_bpm} BPM")
        if key_signature:
            params.append(f"key of {key_signature}")
        if instruments:
            params.append(f"featuring {', '.join(instruments)}")
        if vocal_style:
            params.append(f"{vocal_style} vocals")

        if params:
            parts.append(", ".join(params))

        # Reference style
        if reference_style_notes:
            parts.append(f"Style reference: {reference_style_notes}")

        return ". ".join(parts)

    def get_available_providers(self) -> list[dict]:
        """Return list of available providers and their status."""
        available = []
        for name, provider in self.providers.items():
            available.append({
                "name": name,
                "display_name": provider.display_name,
                "available": provider.is_available(),
                "cost_per_generation": provider.cost_per_generation,
                "supports_lyrics": provider.supports_lyrics,
                "max_duration": provider.max_duration,
            })
        return available


class SunoProvider:
    """Suno AI music generation provider."""

    display_name = "Suno AI"
    cost_per_generation = 0.10
    supports_lyrics = True
    max_duration = 240

    def is_available(self) -> bool:
        return bool(settings.SUNO_API_KEY)

    async def generate(
        self,
        prompt: str,
        lyrics: Optional[str] = None,
        language: str = "instrumental",
        duration_seconds: int = 180,
    ) -> dict:
        if not self.is_available():
            raise ValueError("Suno API key not configured. Set SUNO_API_KEY in .env")

        async with httpx.AsyncClient(timeout=300) as client:
            payload = {
                "prompt": prompt,
                "duration": min(duration_seconds, self.max_duration),
                "make_instrumental": language == "instrumental",
            }

            if lyrics and language != "instrumental":
                payload["lyrics"] = lyrics

            response = await client.post(
                f"{settings.SUNO_API_URL}/generate",
                json=payload,
                headers={"Authorization": f"Bearer {settings.SUNO_API_KEY}"},
            )
            response.raise_for_status()
            data = response.json()

            # Save the generated audio file
            audio_url = data.get("audio_url", "")
            file_path = None

            if audio_url:
                file_path = await self._download_audio(audio_url, client)

            return {
                "file_path": file_path,
                "cost": self.cost_per_generation,
                "model": "suno-v3.5",
                "metadata": data,
            }

    async def _download_audio(self, url: str, client: httpx.AsyncClient) -> str:
        os.makedirs(settings.GENERATED_DIR, exist_ok=True)
        filename = f"{uuid.uuid4().hex}.mp3"
        file_path = os.path.join(settings.GENERATED_DIR, filename)

        response = await client.get(url)
        with open(file_path, "wb") as f:
            f.write(response.content)

        return file_path


class MusicGenProvider:
    """Meta MusicGen via Replicate API."""

    display_name = "MusicGen (Meta)"
    cost_per_generation = 0.05
    supports_lyrics = False
    max_duration = 30

    def is_available(self) -> bool:
        return bool(settings.REPLICATE_API_TOKEN)

    async def generate(
        self,
        prompt: str,
        lyrics: Optional[str] = None,
        language: str = "instrumental",
        duration_seconds: int = 30,
    ) -> dict:
        if not self.is_available():
            raise ValueError("Replicate API token not configured")

        async with httpx.AsyncClient(timeout=300) as client:
            # Start prediction
            response = await client.post(
                "https://api.replicate.com/v1/predictions",
                json={
                    "version": "b05b1dff1d8c6dc63d14b0cdb42135571e41c36abc183b26e6e15f35842c7164",
                    "input": {
                        "prompt": prompt,
                        "duration": min(duration_seconds, self.max_duration),
                        "model_version": "stereo-melody-large",
                    },
                },
                headers={"Authorization": f"Token {settings.REPLICATE_API_TOKEN}"},
            )
            response.raise_for_status()
            prediction = response.json()

            # Poll for completion
            prediction_url = prediction["urls"]["get"]
            for _ in range(120):  # Max 10 minutes
                await asyncio.sleep(5)
                status_response = await client.get(
                    prediction_url,
                    headers={"Authorization": f"Token {settings.REPLICATE_API_TOKEN}"},
                )
                status_data = status_response.json()

                if status_data["status"] == "succeeded":
                    audio_url = status_data["output"]
                    file_path = await self._download_audio(audio_url, client)
                    return {
                        "file_path": file_path,
                        "cost": self.cost_per_generation,
                        "model": "musicgen-stereo-melody-large",
                        "metadata": status_data,
                    }
                elif status_data["status"] == "failed":
                    raise ValueError(f"Generation failed: {status_data.get('error')}")

            raise TimeoutError("Music generation timed out")

    async def _download_audio(self, url: str, client: httpx.AsyncClient) -> str:
        os.makedirs(settings.GENERATED_DIR, exist_ok=True)
        filename = f"{uuid.uuid4().hex}.wav"
        file_path = os.path.join(settings.GENERATED_DIR, filename)

        response = await client.get(url)
        with open(file_path, "wb") as f:
            f.write(response.content)

        return file_path


class MockProvider:
    """Mock provider for development/testing without API keys."""

    display_name = "Mock (Development)"
    cost_per_generation = 0.0
    supports_lyrics = True
    max_duration = 600

    def is_available(self) -> bool:
        return True

    async def generate(
        self,
        prompt: str,
        lyrics: Optional[str] = None,
        language: str = "instrumental",
        duration_seconds: int = 180,
    ) -> dict:
        # Simulate generation delay
        await asyncio.sleep(2)

        # Create a placeholder file
        os.makedirs(settings.GENERATED_DIR, exist_ok=True)
        filename = f"{uuid.uuid4().hex}.mp3"
        file_path = os.path.join(settings.GENERATED_DIR, filename)

        # Write a minimal placeholder
        with open(file_path, "wb") as f:
            f.write(b"MOCK_AUDIO_PLACEHOLDER")

        return {
            "file_path": file_path,
            "cost": 0.0,
            "model": "mock-v1",
            "metadata": {
                "prompt": prompt,
                "lyrics": lyrics,
                "duration": duration_seconds,
                "note": "This is a mock generation. Configure SUNO_API_KEY or REPLICATE_API_TOKEN for real generation.",
            },
        }


# Singleton
ai_music_service = AIMusicService()
