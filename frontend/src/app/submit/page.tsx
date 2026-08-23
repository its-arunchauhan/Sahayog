"use client";

import React, { useState } from "react";
import VoiceRecorder from "../../components/VoiceRecorder";
import { BRICSCountry, Category } from "../../lib/types";
import { submitCitizenReport } from "../../lib/api";
import { UploadCloud, CheckCircle2, AlertCircle, Send } from "lucide-react";

export default function SubmitFeedbackPage() {
  const [country, setCountry] = useState<BRICSCountry>("IN");
  const [location, setLocation] = useState("");
  const [categoryHint, setCategoryHint] =
    useState<Category>("WATER_SANITATION");
  const [text, setText] = useState("");
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!location) {
      alert("Please specify the location or district.");
      return;
    }
    if (!text && !audioBlob) {
      alert("Please provide either a text description or a voice note.");
      return;
    }

    try {
      setStatus("submitting");
      await submitCitizenReport({
        country,
        location,
        categoryHint,
        text,
        audioBlob: audioBlob || undefined,
        imageFile: imageFile || undefined,
      });
      setStatus("success");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Citizen Infrastructure Feedback Intake
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          Submit infrastructure grievances, road damages, water outages, or
          school repairs. Our Google AI multi-agent system transcribes,
          verifies, and clusters your voice and photo data.
        </p>
      </div>

      {status === "success" && (
        <div className="p-4 bg-emerald-950/60 border border-emerald-600 rounded-xl text-emerald-200 flex items-center space-x-3">
          <CheckCircle2 className="w-6 h-6 text-emerald-400 flex-shrink-0" />
          <div>
            <h4 className="font-bold">Report Processed Successfully</h4>
            <p className="text-xs">
              Gemini Agents have normalized your report and assigned it to the
              regional DPI geospatial cluster.
            </p>
          </div>
        </div>
      )}

      {status === "error" && (
        <div className="p-4 bg-rose-950/60 border border-rose-600 rounded-xl text-rose-200 flex items-center space-x-3">
          <AlertCircle className="w-6 h-6 text-rose-400 flex-shrink-0" />
          <div>
            <h4 className="font-bold">Submission Failed</h4>
            <p className="text-xs">
              Could not reach the backend processing agents. Ensure FastAPI is
              running.
            </p>
          </div>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Select BRICS Country
            </label>
            <select
              value={country}
              onChange={(e) => setCountry(e.target.value as BRICSCountry)}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-sm text-white focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            >
              <option value="IN">India (भारत)</option>
              <option value="BR">Brazil (Brasil)</option>
              <option value="RU">Russia (Россия)</option>
              <option value="CN">China (中国)</option>
              <option value="ZA">South Africa</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              District / Ward / Locality
            </label>
            <input
              type="text"
              required
              placeholder="e.g., Gonda District / Favela da Maré"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-sm text-white focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>
        </div>

        <VoiceRecorder onAudioRecorded={(blob) => setAudioBlob(blob)} />

        <div>
          <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
            Or Provide Text Description (Multilingual)
          </label>
          <textarea
            rows={3}
            placeholder="Describe the issue in your regional dialect or English..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-sm text-white focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
            Multimodal Photographic Evidence (Optional)
          </label>
          <div className="border-2 border-dashed border-slate-700 hover:border-indigo-500 rounded-xl p-4 text-center cursor-pointer transition">
            <input
              type="file"
              accept="image/*"
              id="image-upload"
              className="hidden"
              onChange={(e) => {
                if (e.target.files && e.target.files[0]) {
                  setImageFile(e.target.files[0]);
                }
              }}
            />
            <label
              htmlFor="image-upload"
              className="cursor-pointer flex flex-col items-center"
            >
              <UploadCloud className="w-8 h-8 text-slate-400 mb-1" />
              <span className="text-xs text-slate-300 font-medium">
                {imageFile
                  ? imageFile.name
                  : "Upload photos of structural damage, roads, or facilities"}
              </span>
              <span className="text-[10px] text-slate-500 mt-1">
                Verified by Gemini 1.5 Vision Agent
              </span>
            </label>
          </div>
        </div>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-900 text-white font-semibold rounded-lg transition shadow-lg flex items-center justify-center space-x-2"
        >
          <Send className="w-4 h-4" />
          <span>
            {status === "submitting"
              ? "Agents Normalizing & Analyzing..."
              : "Dispatch to BRICS DPI Engine"}
          </span>
        </button>
      </form>
    </div>
  );
}
