import React, { useEffect, useRef, useState } from "react";
import {
  Mic,
  Square,
  Send,
  Volume2,
  X,
  RotateCcw,
  Loader2,
  AudioLines,
} from "lucide-react";

interface VoiceTurn {
  id: string;
  role: "user" | "assistant";
  content: string;
  audioBase64?: string;
  mimeType?: string;
  language?: string;
}

const LANGUAGE_OPTIONS = [
  { code: "unknown", label: "Auto-detect" },
  { code: "en-IN", label: "English (India)" },
  { code: "hi-IN", label: "Hindi" },
  { code: "ta-IN", label: "Tamil" },
  { code: "te-IN", label: "Telugu" },
  { code: "kn-IN", label: "Kannada" },
  { code: "ml-IN", label: "Malayalam" },
  { code: "bn-IN", label: "Bengali" },
  { code: "mr-IN", label: "Marathi" },
  { code: "gu-IN", label: "Gujarati" },
  { code: "pa-IN", label: "Punjabi" },
  { code: "od-IN", label: "Odia" },
];

const SPEAKER_OPTIONS = [
  { id: "priya", label: "Priya" },
  { id: "aditya", label: "Aditya" },
  { id: "ritu", label: "Ritu" },
  { id: "shubh", label: "Shubh" },
  { id: "kavya", label: "Kavya" },
  { id: "rohan", label: "Rohan" },
];

const SAMPLE_VOICE_PROMPTS = [
  "How fast can you migrate Dynamics NAV to Business Central?",
  "मुझे Business Central में India GST e-Invoicing के बारे में बताएं।",
  "What does EdCore Education ERP cover?",
];

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = typeof reader.result === "string" ? reader.result : "";
      const base64 = result.includes(",") ? result.split(",")[1] : result;
      resolve(base64);
    };
    reader.onerror = () => reject(new Error("Failed to read recorded audio."));
    reader.readAsDataURL(blob);
  });
}

export const SarvamVoiceAgentWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [languageCode, setLanguageCode] = useState("unknown");
  const [speaker, setSpeaker] = useState("priya");
  const [turns, setTurns] = useState<VoiceTurn[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Namaste! I am your Sarvam Voice Agent. Hold or tap the microphone to speak in English or any Indian language, or type a message below to hear my spoken reply.",
    },
  ]);
  const [textInput, setTextInput] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const listEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      listEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [turns, isOpen, isProcessing]);

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
      streamRef.current?.getTracks().forEach((t) => t.stop());
    };
  }, []);

  const stopAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    setPlayingId(null);
  };

  const playAudio = (turnId: string, base64: string, mimeType = "audio/mpeg") => {
    if (!base64) return;
    stopAudio();
    const audio = new Audio(`data:${mimeType};base64,${base64}`);
    audioRef.current = audio;
    setPlayingId(turnId);
    audio.onended = () => setPlayingId(null);
    audio.onerror = () => setPlayingId(null);
    audio.play().catch(() => {
      setPlayingId(null);
    });
  };

  const runVoiceTurn = async (payload: {
    text?: string;
    audioBase64?: string;
    audioMimeType?: string;
  }) => {
    setErrorMsg(null);
    setIsProcessing(true);

    try {
      const history = turns
        .filter((t) => t.id !== "welcome")
        .map((t) => ({ role: t.role, content: t.content }));

      const res = await fetch("/api/sarvam/voice-turn", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...payload,
          messages: history,
          languageCode,
          speaker,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data?.error || "Voice agent request failed.");
      }

      const userTurn: VoiceTurn = {
        id: `user-${Date.now()}`,
        role: "user",
        content: data.transcript || payload.text || "",
        language: data.detectedLanguage || undefined,
      };

      const assistantId = `assistant-${Date.now() + 1}`;
      const assistantTurn: VoiceTurn = {
        id: assistantId,
        role: "assistant",
        content: data.reply,
        audioBase64: data.audioBase64 || undefined,
        mimeType: data.mimeType || "audio/mpeg",
        language: data.ttsLanguageCode || undefined,
      };

      setTurns((prev) => [...prev, userTurn, assistantTurn]);

      if (data.audioBase64) {
        playAudio(assistantId, data.audioBase64, data.mimeType || "audio/mpeg");
      }
    } catch (err: any) {
      setErrorMsg(err?.message || "Unable to complete voice turn.");
    } finally {
      setIsProcessing(false);
    }
  };

  const startRecording = async () => {
    if (isRecording || isProcessing) return;
    setErrorMsg(null);
    stopAudio();

    if (!navigator.mediaDevices?.getUserMedia) {
      setErrorMsg("Microphone recording is unavailable in this browser. Type your message below instead.");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      chunksRef.current = [];

      const preferredMime = MediaRecorder.isTypeSupported("audio/webm;codecs=opus")
        ? "audio/webm;codecs=opus"
        : MediaRecorder.isTypeSupported("audio/webm")
          ? "audio/webm"
          : MediaRecorder.isTypeSupported("audio/mp4")
            ? "audio/mp4"
            : "";

      const recorder = preferredMime
        ? new MediaRecorder(stream, { mimeType: preferredMime })
        : new MediaRecorder(stream);

      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) {
          chunksRef.current.push(ev.data);
        }
      };

      recorder.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
        const mimeType = recorder.mimeType || preferredMime || "audio/webm";
        const blob = new Blob(chunksRef.current, { type: mimeType });
        chunksRef.current = [];
        if (blob.size < 250) {
          setErrorMsg("Recording was too short. Hold the mic briefly and speak clearly.");
          return;
        }
        const audioBase64 = await blobToBase64(blob);
        await runVoiceTurn({ audioBase64, audioMimeType: mimeType });
      };

      recorder.start();
      setIsRecording(true);
    } catch (err: any) {
      setErrorMsg(
        err?.name === "NotAllowedError"
          ? "Microphone permission was denied. You can still type below to talk with the voice agent."
          : err?.message || "Could not start microphone."
      );
    }
  };

  const stopRecording = () => {
    if (!isRecording || !mediaRecorderRef.current) return;
    mediaRecorderRef.current.stop();
    setIsRecording(false);
  };

  const handleTextSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = textInput.trim();
    if (!trimmed || isProcessing || isRecording) return;
    setTextInput("");
    await runVoiceTurn({ text: trimmed });
  };

  const handleReset = () => {
    stopAudio();
    setErrorMsg(null);
    setTurns([
      {
        id: "welcome",
        role: "assistant",
        content:
          "New voice session ready. Speak into the microphone or type a question in English or an Indian language.",
      },
    ]);
  };

  return (
    <>
      {!isOpen && (
        <div className="fixed bottom-24 right-6 z-40 flex items-center gap-3">
          <div className="hidden md:flex items-center px-3.5 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold shadow-sm border border-slate-800">
            <span>Sarvam Voice Agent</span>
          </div>
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label="Open Sarvam Voice Agent"
            className="flex items-center justify-center w-14 h-14 rounded-full bg-[var(--color-brand)] hover:opacity-90 text-white shadow-lg transition-opacity duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--color-brand)]"
          >
            <AudioLines className="w-6 h-6" />
          </button>
        </div>
      )}

      {isOpen && (
        <section
          aria-label="Sarvam Voice Agent"
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-[94vw] sm:w-[430px] h-[610px] max-h-[88vh] flex flex-col rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-xl overflow-hidden font-sans"
        >
          {/* Header */}
          <header className="flex items-center justify-between gap-3 px-4 py-3.5 bg-[#093c56] text-white border-b border-white/10 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                <AudioLines className="w-5 h-5 text-[#a5d548]" />
              </div>
              <div className="min-w-0">
                <h2 className="text-sm font-bold leading-tight truncate">
                  Sarvam Voice Agent
                </h2>
                <p className="text-[11px] text-slate-200/80 truncate">
                  Saaras STT · Sarvam 105B · Bulbul TTS
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={handleReset}
                title="New voice session"
                aria-label="Reset conversation"
                className="p-2 rounded-lg text-slate-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  stopAudio();
                  if (isRecording) stopRecording();
                  setIsOpen(false);
                }}
                title="Close Voice Agent"
                aria-label="Close Voice Agent"
                className="p-2 rounded-lg text-slate-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </header>

          {/* Language & Voice Controls */}
          <div className="grid grid-cols-2 gap-2 px-4 py-2.5 bg-slate-50 border-b border-slate-200 shrink-0">
            <label className="flex flex-col gap-0.5 text-[11px] font-medium text-slate-600">
              <span>Language</span>
              <select
                value={languageCode}
                onChange={(e) => setLanguageCode(e.target.value)}
                disabled={isRecording || isProcessing}
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-900 outline-none focus:border-[var(--color-brand)]"
              >
                {LANGUAGE_OPTIONS.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-0.5 text-[11px] font-medium text-slate-600">
              <span>Voice</span>
              <select
                value={speaker}
                onChange={(e) => setSpeaker(e.target.value)}
                disabled={isRecording || isProcessing}
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-900 outline-none focus:border-[var(--color-brand)]"
              >
                {SPEAKER_OPTIONS.map((sp) => (
                  <option key={sp.id} value={sp.id}>
                    {sp.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {/* Transcript Thread */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-white">
            {turns.map((turn) => {
              const isUser = turn.role === "user";
              const isPlaying = playingId === turn.id;
              return (
                <div
                  key={turn.id}
                  className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed border ${
                      isUser
                        ? "bg-[#093c56] text-white border-[#093c56]"
                        : "bg-slate-50 text-slate-800 border-slate-200"
                    }`}
                  >
                    <div
                      className={`mb-1 flex items-center justify-between gap-3 text-[11px] ${
                        isUser ? "text-slate-200" : "text-slate-500"
                      }`}
                    >
                      <span className="font-semibold">
                        {isUser ? "You" : "Voice Agent"}
                        {turn.language ? ` · ${turn.language}` : ""}
                      </span>
                      {turn.audioBase64 && (
                        <button
                          type="button"
                          onClick={() =>
                            isPlaying
                              ? stopAudio()
                              : playAudio(turn.id, turn.audioBase64!, turn.mimeType)
                          }
                          className="inline-flex items-center gap-1 font-semibold text-[var(--color-brand)] hover:opacity-80 cursor-pointer"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                          <span>{isPlaying ? "Stop" : "Play"}</span>
                        </button>
                      )}
                    </div>
                    <p className="whitespace-pre-wrap">{turn.content}</p>
                  </div>
                </div>
              );
            })}

            {isProcessing && (
              <div className="flex items-start">
                <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-slate-600">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-[var(--color-brand)]" />
                  <span>Listening and synthesizing voice reply...</span>
                </div>
              </div>
            )}

            {turns.length === 1 && !isProcessing && (
              <div className="pt-2 space-y-1.5">
                <p className="text-[11px] font-medium text-slate-500">
                  Try asking:
                </p>
                <div className="flex flex-col gap-1.5">
                  {SAMPLE_VOICE_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => runVoiceTurn({ text: prompt })}
                      className="text-left rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-700 hover:border-[var(--color-brand)] hover:text-[var(--color-brand)] transition-colors cursor-pointer"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {errorMsg && (
              <div
                role="alert"
                className="rounded-lg border border-slate-300 bg-slate-100 px-3 py-2 text-xs font-medium text-slate-900"
              >
                {errorMsg}
              </div>
            )}

            <div ref={listEndRef} />
          </div>

          {/* Voice + Text Controls */}
          <div className="border-t border-slate-200 bg-slate-50 p-3 space-y-2.5 shrink-0">
            <div className="flex items-center justify-center">
              <button
                type="button"
                disabled={isProcessing}
                onClick={isRecording ? stopRecording : startRecording}
                className={`w-full py-2.5 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-50 ${
                  isRecording
                    ? "bg-[#85c602] text-[#03131c]"
                    : "bg-[#093c56] text-white hover:opacity-95"
                }`}
              >
                {isRecording ? (
                  <>
                    <Square className="w-4 h-4 fill-current" />
                    <span>Recording... Tap to send voice</span>
                  </>
                ) : (
                  <>
                    <Mic className="w-4 h-4" />
                    <span>Tap to speak</span>
                  </>
                )}
              </button>
            </div>

            <form onSubmit={handleTextSubmit} className="flex items-center gap-2">
              <input
                type="text"
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                disabled={isRecording || isProcessing}
                placeholder="Or type a message to hear a spoken reply..."
                className="flex-1 min-w-0 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 outline-none focus:border-[var(--color-brand)]"
              />
              <button
                type="submit"
                disabled={!textInput.trim() || isRecording || isProcessing}
                aria-label="Send message"
                className="p-2 rounded-lg bg-[#093c56] text-white hover:opacity-90 disabled:opacity-40 cursor-pointer shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </section>
      )}
    </>
  );
};

export default SarvamVoiceAgentWidget;
