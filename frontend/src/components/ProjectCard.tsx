import React from "react";
import { RecommendedProject } from "../lib/types";
import {
  AlertTriangle,
  CheckCircle2,
  TrendingUp,
  DollarSign,
  Users,
  Award,
} from "lucide-react";

interface ProjectCardProps {
  project: RecommendedProject;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const getBadgeColor = (level: string) => {
    switch (level) {
      case "CRITICAL":
        return "bg-rose-500/10 text-rose-400 border-rose-500/30";
      case "HIGH":
        return "bg-amber-500/10 text-amber-400 border-amber-500/30";
      default:
        return "bg-blue-500/10 text-blue-400 border-blue-500/30";
    }
  };

  return (
    <div className="bg-slate-800/90 border border-slate-700/80 rounded-xl p-6 hover:border-slate-600 transition shadow-lg flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-3 mb-3">
          <span
            className={`text-xs px-2.5 py-1 rounded-full font-semibold border ${getBadgeColor(
              project.urgencyLevel,
            )}`}
          >
            {project.urgencyLevel} PRIORITY
          </span>
          <div className="flex items-center space-x-1 text-emerald-400 font-mono text-sm font-bold bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-800/50">
            <Award className="w-3.5 h-3.5" />
            <span>MCDA Score: {project.priorityScore}/100</span>
          </div>
        </div>

        <h3 className="text-lg font-bold text-white mb-1">{project.title}</h3>
        <p className="text-xs text-indigo-300 mb-3">
          {project.region} • {project.category.replace("_", " ")}
        </p>

        <p className="text-sm text-slate-300 mb-4 leading-relaxed line-clamp-3">
          {project.aiExecutiveSummary}
        </p>
      </div>

      <div className="border-t border-slate-700/60 pt-4 space-y-3">
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
            <span className="text-slate-400 flex items-center space-x-1 mb-0.5">
              <DollarSign className="w-3 h-3 text-slate-500" />
              <span>Est. CapEx</span>
            </span>
            <span className="font-semibold text-slate-200">
              {project.estimatedBudgetUSD}
            </span>
          </div>
          <div className="bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
            <span className="text-slate-400 flex items-center space-x-1 mb-0.5">
              <Users className="w-3 h-3 text-slate-500" />
              <span>Beneficiaries</span>
            </span>
            <span className="font-semibold text-slate-200">
              {project.beneficiariesCount}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.sdgGoals.map((sdg) => (
            <span
              key={sdg}
              className="text-[10px] bg-indigo-950 text-indigo-300 border border-indigo-800 px-2 py-0.5 rounded"
            >
              {sdg}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
