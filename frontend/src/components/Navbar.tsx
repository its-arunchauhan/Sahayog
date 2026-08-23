import Link from "next/link";
import { Activity, Globe, Mic, LayoutDashboard, Lightbulb } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-slate-900 border-b border-slate-800 text-slate-100 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="p-2 bg-indigo-600 rounded-lg group-hover:bg-indigo-500 transition">
              <Globe className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="font-bold text-lg tracking-wide text-white">
                BRICS Pulse
              </span>
              <span className="text-xs block text-slate-400">
                Digital Public Infrastructure Platform
              </span>
            </div>
          </Link>

          <div className="flex space-x-1 sm:space-x-4">
            <Link
              href="/submit"
              className="flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium hover:bg-slate-800 transition text-slate-300 hover:text-white"
            >
              <Mic className="w-4 h-4 text-emerald-400" />
              <span>Voice / Text Intake</span>
            </Link>
            <Link
              href="/dashboard"
              className="flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium hover:bg-slate-800 transition text-slate-300 hover:text-white"
            >
              <LayoutDashboard className="w-4 h-4 text-blue-400" />
              <span>Hotspot Heatmap</span>
            </Link>
            <Link
              href="/recommendations"
              className="flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium hover:bg-slate-800 transition text-slate-300 hover:text-white"
            >
              <Lightbulb className="w-4 h-4 text-amber-400" />
              <span>AI Priorities</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
