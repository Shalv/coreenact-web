import base64
import os
import sys
from pathlib import Path
from sarvamai import SarvamAI


def load_env(path: str = ".env") -> None:
    env_file = Path(path)
    if not env_file.is_file():
        return
    for raw_line in env_file.read_text(encoding="utf-8").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, value = line.split("=", 1)
        key = key.strip()
        value = value.strip().strip('"').strip("'")
        if key and key not in os.environ and value:
            os.environ[key] = value


def run_voice_turn(
    client: SarvamAI,
    *,
    audio_path: str | None = None,
    text: str | None = None,
    language_code: str = "en-IN",
    speaker: str = "priya",
    output_audio_path: str = "reply.mp3",
) -> dict:
    if audio_path:
        with open(audio_path, "rb") as audio_file:
            stt = client.speech_to_text.transcribe(
                file=audio_file,
                model="saaras:v4",
                mode="transcribe",
                language_code="unknown" if language_code == "auto" else language_code,
            )
        user_text = stt.transcript.strip()
        detected_lang = stt.language_code or language_code
    elif text:
        user_text = text.strip()
        detected_lang = "en-IN" if language_code == "auto" else language_code
    else:
        raise ValueError("Provide audio_path or text")

    chat = client.chat.completions(
        model="sarvam-105b-conversations",
        messages=[
            {
                "role": "system",
                "content": (
                    "You are a concise, friendly voice assistant. "
                    "Reply in 2 short spoken sentences with no markdown formatting."
                ),
            },
            {"role": "user", "content": user_text},
        ],
        temperature=0.6,
        max_tokens=200,
    )
    reply_text = (chat.choices[0].message.content or "").strip()

    tts_lang = detected_lang if detected_lang and detected_lang != "unknown" else "en-IN"
    tts = client.text_to_speech.convert(
        text=reply_text,
        language_code=tts_lang,
        speaker=speaker,
        model="bulbul:v3",
        output_audio_codec="mp3",
    )
    if tts.audios:
        Path(output_audio_path).write_bytes(base64.b64decode(tts.audios[0]))

    return {
        "transcript": user_text,
        "language": tts_lang,
        "reply": reply_text,
        "audio_file": output_audio_path if tts.audios else None,
    }


if __name__ == "__main__":
    load_env()
    api_key = os.environ.get("SARVAM_API_KEY", "").strip()
    if not api_key:
        raise SystemExit("SARVAM_API_KEY is not set in .env")

    client = SarvamAI(api_subscription_key=api_key)
    prompt = " ".join(sys.argv[1:]).strip() or "Hello, introduce yourself briefly as a voice assistant."
    result = run_voice_turn(client, text=prompt)
    print("Transcript:", result["transcript"])
    print("Reply:", result["reply"])
    print("Saved audio:", result["audio_file"])
