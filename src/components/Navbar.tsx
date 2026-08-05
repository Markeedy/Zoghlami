import React from 'react';
import {
  Sparkles,
  Film,
  GraduationCap,
  Wand2,
  TrendingUp,
  Search,
  BookOpen,
  Share2,
  Globe,
  Video,
  FolderOpen,
  Download,
  Cpu,
  ShieldCheck,
} from 'lucide-react';
import { WorkspaceTab, Project } from '../types';

interface NavbarProps {
  activeTab: WorkspaceTab;
  setActiveTab: (tab: WorkspaceTab) => void;
  currentProject: Project;
  projects: Project[];
  onSelectProject: (proj: Project) => void;
  onOpenRecorder: () => void;
  onExportVideo: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  currentProject,
  projects,
  onSelectProject,
  onOpenRecorder,
  onExportVideo,
}) => {
  const tabs: { id: WorkspaceTab; label: string; icon: React.ReactNode; badge?: string }[] = [
    { id: 'semantic-director', label: 'Semantic Director™', icon: <Film className="w-4 h-4" /> },
    { id: 'education-director', label: 'Education Director™', icon: <GraduationCap className="w-4 h-4" /> },
    { id: 'dynamic-effects', label: 'Dynamic Effects™', icon: <Wand2 className="w-4 h-4" /> },
    { id: 'engagement-optimizer', label: 'Engagement Optimizer™', icon: <TrendingUp className="w-4 h-4" /> },
    { id: 'research-engine', label: 'Research Engine™', icon: <Search className="w-4 h-4" /> },
    { id: 'course-builder', label: 'Auto Course Builder™', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'repurposer', label: 'Repurposing Suite™', icon: <Share2 className="w-4 h-4" /> },
    { id: 'multi-language', label: 'Multi-Language Studio™', icon: <Globe className="w-4 h-4" /> },
  ];

  return (
    <header className="bg-slate-900 border-b border-slate-800 text-slate-100 sticky top-0 z-50 shadow-lg">
      {/* Top Bar: Brand, Project Selector, Engine Status & Main Actions */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-slate-950/80 backdrop-blur border-b border-slate-800/80">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2 bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 px-3 py-1.5 rounded-lg text-slate-950 font-bold shadow-md shadow-amber-500/20">
            <Sparkles className="w-5 h-5 fill-slate-950" />
            <span className="tracking-tight text-sm font-black">GMS AI CREATOR OS</span>
            <span className="text-[10px] bg-slate-950 text-amber-400 px-1.5 py-0.5 rounded uppercase font-semibold">
              v10.0 Enterprise
            </span>
          </div>

          <div className="h-5 w-px bg-slate-800" />

          {/* Project Switcher */}
          <div className="relative flex items-center bg-slate-900 border border-slate-700/80 rounded-lg px-2.5 py-1 text-xs text-slate-200 hover:border-amber-500/60 transition-colors">
            <FolderOpen className="w-3.5 h-3.5 mr-2 text-amber-400" />
            <select
              value={currentProject.id}
              onChange={(e) => {
                const selected = projects.find((p) => p.id === e.target.value);
                if (selected) onSelectProject(selected);
              }}
              className="bg-transparent text-slate-200 font-medium focus:outline-none cursor-pointer pr-4"
            >
              {projects.map((p) => (
                <option key={p.id} value={p.id} className="bg-slate-900 text-slate-200">
                  {p.title} ({p.discipline})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* AI Engine Status & Quick Actions */}
        <div className="flex items-center space-x-3">
          <div className="hidden lg:flex items-center space-x-2 bg-slate-900 border border-slate-800 rounded-lg px-3 py-1 text-xs">
            <Cpu className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
            <span className="text-slate-400">Gemini 3.6 Flash Server:</span>
            <span className="text-emerald-400 font-semibold">Ready</span>
            <ShieldCheck className="w-3.5 h-3.5 text-blue-400 ml-1" />
          </div>

          <button
            onClick={onOpenRecorder}
            className="flex items-center space-x-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-3 py-1.5 rounded-lg text-xs font-medium transition-all hover:border-slate-600 active:scale-95"
            id="open-studio-recorder-btn"
          >
            <Video className="w-3.5 h-3.5 text-rose-400" />
            <span>Studio Teleprompter / Record</span>
          </button>

          <button
            onClick={onExportVideo}
            className="flex items-center space-x-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-3.5 py-1.5 rounded-lg text-xs transition-all shadow-md shadow-amber-500/20 active:scale-95"
            id="export-video-btn"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Render Master Video</span>
          </button>
        </div>
      </div>

      {/* Module Navigation Tabs */}
      <div className="flex items-center px-2 overflow-x-auto scrollbar-none bg-slate-900">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-3.5 py-2.5 text-xs font-semibold border-b-2 transition-all whitespace-nowrap ${
                isActive
                  ? 'border-amber-500 text-amber-400 bg-slate-800/60'
                  : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/30'
              }`}
              id={`tab-${tab.id}`}
            >
              <span className={isActive ? 'text-amber-400' : 'text-slate-400'}>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
};
