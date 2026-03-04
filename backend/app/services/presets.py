"""
Built-in genre presets for easy-listening music generation.
These presets provide one-click configurations for the most common genres.
"""

GENRE_PRESETS = [
    # Jazz
    {
        "name": "Smooth Jazz",
        "category": "genre",
        "description": "Warm, relaxing jazz with saxophone and piano. Perfect for evening work sessions.",
        "parameters": {
            "genre": "jazz",
            "sub_genre": "smooth jazz",
            "mood": "relaxed",
            "tempo_bpm": 90,
            "key_signature": "Bb Major",
            "instruments": ["saxophone", "piano", "upright bass", "brushed drums"],
            "language": "instrumental",
        },
    },
    {
        "name": "Jazz Piano Trio",
        "category": "genre",
        "description": "Classic piano trio format. Elegant and sophisticated.",
        "parameters": {
            "genre": "jazz",
            "sub_genre": "piano trio",
            "mood": "sophisticated",
            "tempo_bpm": 120,
            "key_signature": "C Major",
            "instruments": ["piano", "upright bass", "drums"],
            "language": "instrumental",
        },
    },
    {
        "name": "Cool Jazz",
        "category": "genre",
        "description": "Laid-back, understated jazz. Think Miles Davis 'Kind of Blue'.",
        "parameters": {
            "genre": "jazz",
            "sub_genre": "cool jazz",
            "mood": "contemplative",
            "tempo_bpm": 80,
            "key_signature": "D Minor",
            "instruments": ["trumpet", "piano", "upright bass", "drums", "saxophone"],
            "language": "instrumental",
        },
    },
    # Bossa Nova
    {
        "name": "Classic Bossa Nova",
        "category": "genre",
        "description": "Brazilian bossa nova with nylon guitar and light percussion. Sun-soaked vibes.",
        "parameters": {
            "genre": "bossa nova",
            "sub_genre": "classic bossa",
            "mood": "sunny",
            "tempo_bpm": 130,
            "key_signature": "F Major",
            "instruments": ["nylon guitar", "piano", "upright bass", "light percussion", "flute"],
            "language": "instrumental",
        },
    },
    {
        "name": "Modern Bossa",
        "category": "genre",
        "description": "Contemporary take on bossa nova with electronic elements.",
        "parameters": {
            "genre": "bossa nova",
            "sub_genre": "modern bossa",
            "mood": "chill",
            "tempo_bpm": 110,
            "key_signature": "G Major",
            "instruments": ["nylon guitar", "synth pad", "soft drums", "bass", "vibraphone"],
            "language": "instrumental",
        },
    },
    # Blues
    {
        "name": "Slow Blues",
        "category": "genre",
        "description": "Deep, soulful slow blues. Late-night coffee shop atmosphere.",
        "parameters": {
            "genre": "blues",
            "sub_genre": "slow blues",
            "mood": "soulful",
            "tempo_bpm": 65,
            "key_signature": "A Minor",
            "instruments": ["electric guitar", "piano", "bass", "drums", "harmonica"],
            "language": "instrumental",
        },
    },
    {
        "name": "Jazz Blues",
        "category": "genre",
        "description": "Blues with jazz harmony. Sophisticated and groovy.",
        "parameters": {
            "genre": "blues",
            "sub_genre": "jazz blues",
            "mood": "groovy",
            "tempo_bpm": 100,
            "key_signature": "Bb Major",
            "instruments": ["electric guitar", "organ", "bass", "drums"],
            "language": "instrumental",
        },
    },
    # Lo-fi Hip-hop
    {
        "name": "Lo-fi Study Beats",
        "category": "genre",
        "description": "Classic lo-fi hip-hop beats. Vinyl crackle, mellow piano, chill drums.",
        "parameters": {
            "genre": "lo-fi hip-hop",
            "sub_genre": "study beats",
            "mood": "chill",
            "tempo_bpm": 85,
            "key_signature": "D Minor",
            "instruments": ["sampled piano", "lo-fi drums", "vinyl crackle", "bass", "ambient pad"],
            "language": "instrumental",
        },
    },
    {
        "name": "Lo-fi Jazz Hop",
        "category": "genre",
        "description": "Lo-fi beats with jazzy samples. Saxophone over boom-bap.",
        "parameters": {
            "genre": "lo-fi hip-hop",
            "sub_genre": "jazz hop",
            "mood": "mellow",
            "tempo_bpm": 80,
            "key_signature": "E Minor",
            "instruments": ["sampled saxophone", "lo-fi drums", "vinyl crackle", "upright bass", "rhodes"],
            "language": "instrumental",
        },
    },
    {
        "name": "Lo-fi Rain",
        "category": "genre",
        "description": "Rainy day lo-fi vibes. Soft and atmospheric with rain ambience.",
        "parameters": {
            "genre": "lo-fi hip-hop",
            "sub_genre": "ambient lo-fi",
            "mood": "dreamy",
            "tempo_bpm": 75,
            "key_signature": "F Minor",
            "instruments": ["soft piano", "lo-fi drums", "rain sounds", "ambient pad", "gentle guitar"],
            "language": "instrumental",
        },
    },
    # City Pop
    {
        "name": "80s City Pop",
        "category": "genre",
        "description": "Japanese 80s city pop. Funky bass, bright synths, nostalgic vibes.",
        "parameters": {
            "genre": "city pop",
            "sub_genre": "80s city pop",
            "mood": "nostalgic",
            "tempo_bpm": 115,
            "key_signature": "G Major",
            "instruments": ["synth", "electric guitar", "slap bass", "drums", "electric piano"],
            "language": "instrumental",
        },
    },
    {
        "name": "Modern City Pop",
        "category": "genre",
        "description": "Neo city pop with modern production. Fresh yet retro.",
        "parameters": {
            "genre": "city pop",
            "sub_genre": "neo city pop",
            "mood": "upbeat",
            "tempo_bpm": 120,
            "key_signature": "A Major",
            "instruments": ["synth", "clean guitar", "bass", "electronic drums", "strings"],
            "language": "instrumental",
        },
    },
    {
        "name": "City Pop Ballad",
        "category": "genre",
        "description": "Slow city pop ballad. Dreamy and emotional.",
        "parameters": {
            "genre": "city pop",
            "sub_genre": "city pop ballad",
            "mood": "dreamy",
            "tempo_bpm": 85,
            "key_signature": "D Major",
            "instruments": ["electric piano", "soft synth", "bass", "light drums", "strings"],
            "language": "instrumental",
        },
    },
]

MOOD_PRESETS = [
    {"name": "Focus & Study", "mood": "focused", "tempo_range": [70, 90], "energy": "low"},
    {"name": "Coffee Shop", "mood": "warm", "tempo_range": [85, 110], "energy": "medium-low"},
    {"name": "Late Night", "mood": "contemplative", "tempo_range": [60, 85], "energy": "low"},
    {"name": "Sunday Morning", "mood": "peaceful", "tempo_range": [80, 100], "energy": "low"},
    {"name": "Rainy Day", "mood": "melancholic", "tempo_range": [65, 85], "energy": "low"},
    {"name": "Upbeat Work", "mood": "motivated", "tempo_range": [100, 130], "energy": "medium"},
    {"name": "Romantic", "mood": "romantic", "tempo_range": [70, 95], "energy": "low"},
    {"name": "Sunset Drive", "mood": "nostalgic", "tempo_range": [90, 120], "energy": "medium"},
]

INSTRUMENT_LIBRARY = {
    "piano": ["grand piano", "electric piano", "rhodes", "soft piano", "honky-tonk piano"],
    "guitar": ["nylon guitar", "acoustic guitar", "clean electric guitar", "jazz guitar", "gentle guitar"],
    "bass": ["upright bass", "electric bass", "slap bass", "synth bass", "fretless bass"],
    "drums": ["brushed drums", "lo-fi drums", "jazz drums", "electronic drums", "light percussion", "bossa nova percussion"],
    "wind": ["saxophone", "trumpet", "flute", "clarinet", "harmonica"],
    "keys": ["organ", "synth pad", "vibraphone", "marimba", "celesta"],
    "strings": ["violin", "cello", "string ensemble", "harp"],
    "ambient": ["vinyl crackle", "rain sounds", "ambient pad", "tape hiss", "nature sounds"],
    "synth": ["warm synth", "retro synth", "pad synth", "lead synth", "arpeggiator"],
}

KEY_SIGNATURES = [
    "C Major", "C Minor", "C# Major", "C# Minor",
    "D Major", "D Minor", "Eb Major", "Eb Minor",
    "E Major", "E Minor", "F Major", "F Minor",
    "F# Major", "F# Minor", "G Major", "G Minor",
    "Ab Major", "Ab Minor", "A Major", "A Minor",
    "Bb Major", "Bb Minor", "B Major", "B Minor",
]

LANGUAGES = [
    {"code": "instrumental", "name": "Instrumental (No Vocals)"},
    {"code": "en", "name": "English"},
    {"code": "ja", "name": "Japanese"},
    {"code": "ko", "name": "Korean"},
    {"code": "zh", "name": "Chinese"},
    {"code": "pt", "name": "Portuguese"},
    {"code": "es", "name": "Spanish"},
    {"code": "fr", "name": "French"},
    {"code": "th", "name": "Thai"},
]
