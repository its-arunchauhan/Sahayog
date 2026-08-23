import Link from "next/link";
import {
  Globe2,
  Mic,
  Layers,
  Sparkles,
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  BarChart3,
} from "lucide-react";

export default function HomePage() {
  const stats = [
    { label: "Participating Nations", value: "BRICS+" },
    { label: "Supported Modalities", value: "Voice / Text / Vision" },
    { label: "Multilingual NLU", value: "12+ Dialects" },
    { label: "Prioritization Engine", value: "Gemini 1.5 Pro" },
  ];

  const features = [
    {
      title: "Multimodal Citizen Intake",
      desc: "Allows citizens to submit infrastructure concerns using native voice notes, localized text, or damaged site photos.",
      icon: Mic,
      tag: "Google Cloud STT & Vision",
    },
    {
      title: "Geospatial Demand Hotspots",
      desc: "Clusters citizen feedback via spatial algorithms to detect severe regional demand anomalies across municipal wards.",
      icon: Layers,
      tag: "DBSCAN & Spatial GIS",
    },
    {
      title: "Demographic & CapEx Synthesis",
      desc: "Cross-references citizen demand with HDI, vulnerability indexes, and historical government budget allocations.",
      icon: BarChart3,
      tag: "Public Datasets & World Bank",
    },
    {
      title: "MCDA Project Recommendation",
      desc: "Synthesizes multi-criteria data into ranked infrastructure proposals with projected budgets and SDG alignments.",
      icon: Sparkles,
      tag: "Gemini Policy Planner Agent",
    },
  ];

  return (
    <div className="space-y-16 py-6">
      {/* Hero Section */}
      <section className="text-center space-y-6 max-w-4xl mx-auto">
        <div className="inline-flex items-center space-x-2 px-3 py-1 bg-indigo-950/60 border border-indigo-700/50 rounded-full text-indigo-300 text-xs font-medium">
          <Globe2 className="w-3.5 h-3.5" />
          <span>Digital Public Infrastructure for BRICS Nations</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-tight">
          Transforming Citizen Voices into{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-sky-300 to-emerald-400">
            Actionable Infrastructure Priorities
          </span>
        </h1>

        <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
          BRICS Pulse consolidates fragmented citizen feedback, verifies
          evidence via Google AI, and aligns grassroots demand with national
          public investment pipelines.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link
            href="/submit"
            className="flex items-center space-x-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl shadow-lg transition"
          >
            <span>Submit Citizen Feedback</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            href="/recommendations"
            className="flex items-center space-x-2 px-6 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold rounded-xl border border-slate-700 transition"
          >
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>View AI Policy Dossiers</span>
          </Link>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 shadow-inner">
        {stats.map((item, idx) => (
          <div key={idx} className="text-center">
            <p className="text-2xl font-bold text-white tracking-tight">
              {item.value}
            </p>
            <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider">
              {item.label}
            </p>
          </div>
        ))}
      </section>

      {/* Feature Grid */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-white">
            End-to-End DPI Multi-Agent Pipeline
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            Bridging citizen requirements and public resource planning in
            real-time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                className="bg-slate-900 border border-slate-800/80 rounded-xl p-6 flex flex-col justify-between hover:border-slate-700 transition shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-indigo-950 text-indigo-400 rounded-lg border border-indigo-800/50">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-mono font-medium text-slate-400 bg-slate-800 px-2.5 py-1 rounded border border-slate-700">
                      {feature.tag}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
