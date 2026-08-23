"use client";

import React, { useState, useRef } from "react";
import { Mic, Square, CheckCircle, RefreshCw } from "lucide-react";

interface VoiceRecorderProps {
  onAudioRecorded: (blob: Blob) => void;
}

export default function VoiceRecorder({ onAudioRecorded }: VoiceRecorderProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorderRef.current.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, {
          type: "audio/webm",
        });
        const url = URL.createObjectURL(audioBlob);
        setAudioUrl(url);
        onAudioRecorded(audioBlob);
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
    } catch (err) {
      console.error("Error accessing microphone:", err);
      alert("Microphone access denied or unavailable.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      mediaRecorderRef.current.stream
        .getTracks()
        .forEach((track) => track.stop());
      setIsRecording(false);
    }
  };

  const resetRecording = () => {
    setAudioUrl(null);
    audioChunksRef.current = [];
  };

  return (
    <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-6 text-center shadow-inner">
      <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-2">
        Multilingual Voice Ingestion
      </h3>
      <p className="text-xs text-slate-400 mb-4">
        Speak in any BRICS language (Hindi, Portuguese, Russian, Mandarin, Zulu,
        English).
      </p>

      <div className="flex flex-col items-center justify-center space-y-4">
        {!isRecording && !audioUrl && (
          <button
            type="button"
            onClick={startRecording}
            className="flex items-center space-x-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full font-medium transition shadow-lg hover:shadow-emerald-500/20"
          >
            <Mic className="w-5 h-5 animate-pulse" />
            <span>Start Voice Recording</span>
          </button>
        )}

        {isRecording && (
          <button
            type="button"
            onClick={stopRecording}
            className="flex items-center space-x-2 px-6 py-3 bg-rose-600 hover:bg-rose-500 text-white rounded-full font-medium transition animate-bounce shadow-lg hover:shadow-rose-500/20"
          >
            <Square className="w-5 h-5" />
            <span>Stop Recording</span>
          </button>
        )}

        {audioUrl && (
          <div className="w-full flex flex-col items-center space-y-3">
            <div className="flex items-center space-x-2 text-emerald-400 text-sm">
              <CheckCircle className="w-4 h-4" />
              <span>Voice Note Captured</span>
            </div>
            <audio controls src={audioUrl} className="w-full max-w-sm h-10" />
            <button
              type="button"
              onClick={resetRecording}
              className="text-xs flex items-center space-x-1 text-slate-400 hover:text-white"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Record again</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
