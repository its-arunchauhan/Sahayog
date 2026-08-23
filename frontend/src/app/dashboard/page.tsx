"use client";

import React, { useEffect, useState } from "react";
import { BRICSCountry, HotspotCluster } from "../../lib/types";
import { fetchHotspots } from "../../lib/api";
import {
  Flame,
  MapPin,
  Layers,
  TrendingUp,
  Filter,
  Users,
  AlertOctagon,
  ChevronRight,
} from "lucide-react";

export default function DashboardPage() {
  const [countryFilter, setCountryFilter] = useState<string>("ALL");
  const [hotspots, setHotspots] = useState<HotspotCluster[]>([]);
  const [selectedHotspot, setSelectedHotspot] = useState<HotspotCluster | null>(
    null,
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const data = await fetchHotspots(
          countryFilter === "ALL" ? undefined : countryFilter,
        );
        setHotspots(data);
        if (data.length > 0) {
          setSelectedHotspot(data[0]);
        } else {
          setSelectedHotspot(null);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [countryFilter]);

  const getUrgencyBadge = (score: number) => {
    if (score >= 80) return "bg-rose-500/20 text-rose-400 border-rose-500/30";
    if (score >= 50)
      return "bg-amber-500/20 text-amber-400 border-amber-500/30";
    return "bg-blue-500/20 text-blue-400 border-blue-500/30";
  };

  return (
    <div className="space-y-6">
      {/* Header & Country Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-rose-400 text-xs font-semibold uppercase tracking-wider mb-1">
            <Flame className="w-4 h-4" />
            <span>Spatial Demand Hotspots</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Geospatial Demand Heatmap & Grid Analytics
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Aggregated from normalized citizen voice & text vectors
            cross-referenced with regional indices.
          </p>
        </div>

        <div className="flex items-center space-x-2 bg-slate-900 border border-slate-800 p-1.5 rounded-xl">
          <Filter className="w-4 h-4 text-slate-400 ml-2" />
          <select
            value={countryFilter}
            onChange={(e) => setCountryFilter(e.target.value)}
            className="bg-transparent text-sm text-white focus:outline-none pr-3 py-1 cursor-pointer font-medium"
          >
            <option value="ALL" className="bg-slate-900">
              All BRICS Nations
            </option>
            <option value="IN" className="bg-slate-900">
              India (IND)
            </option>
            <option value="BR" className="bg-slate-900">
              Brazil (BRA)
            </option>
            <option value="RU" className="bg-slate-900">
              Russia (RUS)
            </option>
            <option value="CN" className="bg-slate-900">
              China (CHN)
            </option>
            <option value="ZA" className="bg-slate-900">
              South Africa (ZAF)
            </option>
          </select>
        </div>
      </div>

      {/* Main Grid: Hotspot List & Interactive Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Hotspot Clusters List */}
        <div className="lg:col-span-5 space-y-3">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400 px-1">
            Detected Infrastructure Clusters ({hotspots.length})
          </h2>

          {loading ? (
            <div className="space-y-3">
              {[1, 2, 3, 4].map((n) => (
                <div
                  key={n}
                  className="bg-slate-900 border border-slate-800 rounded-xl h-24 animate-pulse"
                />
              ))}
            </div>
          ) : hotspots.length === 0 ? (
            <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-8 text-center text-slate-400 text-sm">
              No demand anomalies detected for this region.
            </div>
          ) : (
            <div className="space-y-3 max-h-[620px] overflow-y-auto pr-1">
              {hotspots.map((cluster) => {
                const isSelected = selectedHotspot?.id === cluster.id;
                return (
                  <div
                    key={cluster.id}
                    onClick={() => setSelectedHotspot(cluster)}
                    className={`p-4 rounded-xl border cursor-pointer transition flex items-center justify-between ${
                      isSelected
                        ? "bg-slate-800/90 border-indigo-500 shadow-md ring-1 ring-indigo-500"
                        : "bg-slate-900/70 border-slate-800 hover:border-slate-700"
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-bold text-indigo-400">
                          {cluster.country}
                        </span>
                        <span className="text-xs text-slate-500">•</span>
                        <span className="text-xs font-medium text-slate-300">
                          {cluster.category.replace("_", " ")}
                        </span>
                      </div>
                      <h3 className="font-semibold text-white text-sm">
                        {cluster.title}
                      </h3>
                      <p className="text-xs text-slate-400 flex items-center space-x-1">
                        <MapPin className="w-3 h-3 text-slate-500" />
                        <span>{cluster.region}</span>
                      </p>
                    </div>

                    <div className="flex flex-col items-end space-y-1">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getUrgencyBadge(cluster.urgencyScore)}`}
                      >
                        Urgency {cluster.urgencyScore}
                      </span>
                      <span className="text-xs text-slate-400 font-mono">
                        {cluster.complaintCount} signals
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Column: Deep Synthesis & Spatial Inspector */}
        <div className="lg:col-span-7">
          {selectedHotspot ? (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl sticky top-24">
              <div className="flex items-start justify-between border-b border-slate-800 pb-4">
                <div>
                  <div className="flex items-center space-x-2 text-xs font-mono text-indigo-400 mb-1">
                    <span>GRID CLUSTER ID: {selectedHotspot.id}</span>
                  </div>
                  <h2 className="text-xl font-bold text-white">
                    {selectedHotspot.title}
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Location centroid:{" "}
                    {selectedHotspot.coordinates.lat.toFixed(4)},{" "}
                    {selectedHotspot.coordinates.lng.toFixed(4)} (
                    {selectedHotspot.region})
                  </p>
                </div>
                <span
                  className={`text-xs font-bold px-3 py-1 rounded-full border ${getUrgencyBadge(selectedHotspot.urgencyScore)}`}
                >
                  Score: {selectedHotspot.urgencyScore}/100
                </span>
              </div>

              {/* Grid Metrics Breakdown */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-800/80">
                  <span className="text-[11px] text-slate-400 block mb-1">
                    Citizen Demand Density
                  </span>
                  <span className="text-lg font-bold text-white font-mono">
                    {selectedHotspot.complaintCount}
                  </span>
                  <span className="text-[10px] text-slate-500 block">
                    Verified reports
                  </span>
                </div>

                <div className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-800/80">
                  <span className="text-[11px] text-slate-400 block mb-1">
                    Vulnerability Index
                  </span>
                  <span className="text-lg font-bold text-amber-400 font-mono">
                    {selectedHotspot.vulnerabilityIndex.toFixed(2)}
                  </span>
                  <span className="text-[10px] text-slate-500 block">
                    Multidimensional MPI
                  </span>
                </div>

                <div className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-800/80 col-span-2 sm:col-span-1">
                  <span className="text-[11px] text-slate-400 block mb-1">
                    Domain Classification
                  </span>
                  <span className="text-sm font-bold text-indigo-300">
                    {selectedHotspot.category.replace("_", " ")}
                  </span>
                  <span className="text-[10px] text-slate-500 block">
                    DPI Priority Sector
                  </span>
                </div>
              </div>

              {/* Demographic & Socio-Economic Context */}
              <div className="space-y-2">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center space-x-1.5">
                  <Users className="w-4 h-4 text-indigo-400" />
                  <span>Socio-Economic & Infrastructure Baseline</span>
                </h4>
                <div className="bg-slate-950/40 p-4 rounded-xl border border-slate-800 text-xs text-slate-300 leading-relaxed font-sans">
                  {selectedHotspot.demographicContext}
                </div>
              </div>

              {/* Action Banner */}
              <div className="bg-indigo-950/40 border border-indigo-800/60 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-indigo-600 rounded-lg text-white">
                    <Layers className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-white">
                      Synthesize into Project Proposal
                    </h5>
                    <p className="text-[11px] text-indigo-300">
                      Generate executive budget and CapEx plan with Gemini.
                    </p>
                  </div>
                </div>
                <a
                  href="/recommendations"
                  className="w-full sm:w-auto px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-lg text-xs transition text-center flex items-center justify-center space-x-1"
                >
                  <span>Open Agent Brief</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ) : (
            <div className="bg-slate-900/40 border border-dashed border-slate-800 rounded-2xl h-96 flex items-center justify-center text-slate-500 text-sm">
              Select a demand hotspot cluster from the left panel to inspect
              geospatial analytics.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
