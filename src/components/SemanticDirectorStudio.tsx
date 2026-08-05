import React, { useState, useEffect } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Eye,
  EyeOff,
  Lock,
  Unlock,
  Volume2,
  ZoomIn,
  Compass,
  Code2,
  Thermometer,
  Layers,
  Wand2,
  Tv,
  Film,
  Activity,
  Maximize2,
  ArrowRight,
  CheckCircle2,
  RefreshCw,
} from 'lucide-react';
import { Project, SemanticClause, TimelineTrack, TimelineItem } from '../types';

interface SemanticDirectorStudioProps {
  project: Project;
  onUpdateProject: (updated: Project) => void;
}

export const SemanticDirectorStudio: React.FC<SemanticDirectorStudioProps> = ({
  project,
  onUpdateProject,
}) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(4); // Default 4s in Sahara sample
  const [activeClauseIndex, setActiveClauseIndex] = useState<number>(0);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  // Sync active clause based on time
  useEffect(() => {
    const foundIdx = project.clauses.findIndex(
      (c) => currentTime >= c.startTime && currentTime <= c.endTime
    );
    if (foundIdx !== -1) {
      setActiveClauseIndex(foundIdx);
    }
  }, [currentTime, project.clauses]);

  // Video playback interval simulator
  useEffect(() => {
    let timer: any;
    if (isPlaying) {
      timer = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= project.duration) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 0.1;
        });
      }, 100);
    }
    return () => clearInterval(timer);
  }, [isPlaying, project.duration]);

  const activeClause: SemanticClause | undefined = project.clauses[activeClauseIndex];

  // Run AI Re-analysis via server Gemini API endpoint
  const handleReanalyzeTranscript = async () => {
    setIsAnalyzing(true);
    try {
      const res = await fetch('/api/gemini/semantic-analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          transcript: project.transcript,
          discipline: project.discipline,
        }),
      });
      const data = await res.json();
      if (data.clauses && Array.isArray(data.clauses)) {
        const newClauses: SemanticClause[] = data.clauses.map((c: any, idx: number) => ({
          id: `ai-clause-${idx}-${Date.now()}`,
          startTime: idx * 8,
          endTime: (idx + 1) * 8,
          text: c.text || 'Clause snippet',
          context: c.context || 'General topic',
          emotion: c.emotion || 'Explanatory',
          speed: c.speed || 'Normal',
          visualOverlay: c.visualOverlay || 'Animated Map',
          overlayDetails: c.overlayDetails || 'Visual overlay details',
          brollPrompt: c.brollPrompt || 'Relevant footage',
          cameraDirective: c.cameraDirective || 'Smooth Zoom',
          effects: c.effects || ['Animated Arrow'],
          active: true,
        }));

        onUpdateProject({
          ...project,
          clauses: newClauses,
        });
      }
    } catch (err) {
      console.error('Failed to analyze transcript:', err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Toggle clause effect
  const handleToggleEffect = (effectName: string) => {
    if (!activeClause) return;
    const currentEffects = activeClause.effects || [];
    const newEffects = currentEffects.includes(effectName)
      ? currentEffects.filter((e) => e !== effectName)
      : [...currentEffects, effectName];

    const updatedClauses = [...project.clauses];
    updatedClauses[activeClauseIndex] = {
      ...activeClause,
      effects: newEffects,
    };

    onUpdateProject({ ...project, clauses: updatedClauses });
  };

  // Change clause visual overlay
  const handleChangeOverlay = (val: any) => {
    if (!activeClause) return;
    const updatedClauses = [...project.clauses];
    updatedClauses[activeClauseIndex] = {
      ...activeClause,
      visualOverlay: val,
    };
    onUpdateProject({ ...project, clauses: updatedClauses });
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    const ms = Math.floor((seconds % 1) * 10);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}.${ms}`;
  };

  return (
    <div className="flex flex-col h-[calc(100vh-84px)] bg-slate-950 text-slate-100 overflow-hidden">
      {/* Top Main Workspace: Stage Canvas (Left/Center) + Semantic Inspector (Right) */}
      <div className="flex-1 flex flex-col lg:flex-row min-h-0 overflow-hidden">
        {/* VIDEO PREVIEW STAGE */}
        <div className="flex-1 flex flex-col bg-slate-900 border-r border-slate-800 p-4 min-h-0 overflow-y-auto">
          {/* Stage Controls & Mode Indicator */}
          <div className="flex items-center justify-between mb-3 text-xs">
            <div className="flex items-center space-x-2">
              <span className="flex items-center text-amber-400 font-bold bg-amber-500/10 border border-amber-500/30 px-2.5 py-1 rounded-md">
                <Sparkles className="w-3.5 h-3.5 mr-1.5 animate-pulse" />
                AI Semantic Director Canvas™
              </span>
              {activeClause && (
                <span className="text-slate-400 bg-slate-800 px-2.5 py-1 rounded-md">
                  Active Overlay: <strong className="text-amber-300">{activeClause.visualOverlay}</strong>
                </span>
              )}
            </div>

            <div className="flex items-center space-x-2">
              <span className="text-slate-400 font-mono">{formatTime(currentTime)} / {formatTime(project.duration)}</span>
              <button
                onClick={() => setIsFullscreen(!isFullscreen)}
                className="p-1.5 text-slate-400 hover:text-slate-200 bg-slate-800 rounded hover:bg-slate-700"
                title="Toggle Fullscreen Canvas"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* 16:9 VIDEO MONITOR DISPLAY */}
          <div
            className={`relative aspect-video w-full max-w-4xl mx-auto bg-slate-950 rounded-xl overflow-hidden border border-slate-800 shadow-2xl flex items-center justify-center transition-all ${
              activeClause?.cameraDirective?.includes('Zoom') ? 'scale-[1.02] duration-700' : ''
            }`}
          >
            {/* Background Simulated Video / Footage Frame */}
            <div className="absolute inset-0 bg-gradient-to-br from-amber-950/40 via-slate-900 to-slate-950">
              {/* Animated Desert Dunes / Landscape Canvas */}
              {project.discipline === 'Geography & Climate' && (
                <div className="absolute inset-0 opacity-80 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-900/40 via-slate-950 to-black">
                  <div className="absolute bottom-0 inset-x-0 h-48 bg-gradient-to-t from-amber-700/30 to-transparent" />
                  {/* Dunes shapes */}
                  <svg className="absolute bottom-0 w-full h-40 text-amber-800/40 opacity-75" viewBox="0 0 1200 300" preserveAspectRatio="none">
                    <path d="M0,200 Q300,100 600,220 T1200,180 L1200,300 L0,300 Z" fill="currentColor" />
                    <path d="M0,240 Q450,140 900,260 T1200,220 L1200,300 L0,300 Z" fill="#92400e" opacity="0.4" />
                  </svg>
                </div>
              )}

              {/* Coding / STEM Background */}
              {project.discipline === 'Programming & Software Architecture' && (
                <div className="absolute inset-0 bg-slate-950 opacity-90 p-6 font-mono text-xs text-emerald-400/30 overflow-hidden">
                  <pre>{`// Binary Tree Node Class
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right
# Algorithmic Complexity: O(log N)`}</pre>
                </div>
              )}
            </div>

            {/* Simulated Presenter / Speaker Avatar Box */}
            <div className="absolute bottom-4 left-4 z-20 flex items-center space-x-3 bg-slate-900/90 border border-slate-700/80 p-2.5 rounded-lg backdrop-blur shadow-xl">
              <div className="relative w-12 h-12 rounded-full bg-slate-800 border-2 border-amber-500 overflow-hidden flex items-center justify-center">
                <span className="text-xl">🎙️</span>
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-slate-900" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-200">AI Speaker Feed</p>
                <p className="text-[10px] text-amber-400 font-medium">{activeClause?.emotion || 'Speaking'} Tone</p>
              </div>
            </div>

            {/* REAL-TIME DYNAMIC SEMANTIC OVERLAY LAYER */}
            {activeClause && activeClause.active && (
              <div className="absolute inset-0 z-30 pointer-events-none p-6 flex flex-col justify-between">
                {/* Top Badge Overlay */}
                <div className="flex items-start justify-between">
                  <div className="bg-slate-950/85 border border-amber-500/40 px-3 py-1.5 rounded-lg shadow-xl backdrop-blur flex items-center space-x-2">
                    <Sparkles className="w-4 h-4 text-amber-400 animate-spin" />
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">AI Semantic Overlay</span>
                      <p className="text-xs font-bold text-amber-300">{activeClause.visualOverlay}</p>
                    </div>
                  </div>

                  {/* Dynamic Effect Indicators */}
                  <div className="flex items-center space-x-1.5">
                    {activeClause.effects?.map((eff) => (
                      <span key={eff} className="bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[10px] px-2 py-0.5 rounded-full font-semibold">
                        {eff}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CENTER VISUAL OVERLAY DISPLAY */}
                <div className="my-auto mx-auto w-full max-w-xl pointer-events-auto">
                  {/* Animated Map Overlay */}
                  {activeClause.visualOverlay === 'Animated Map' && (
                    <div className="bg-slate-950/90 border-2 border-amber-500/60 p-5 rounded-xl shadow-2xl backdrop-blur text-center animate-fade-in relative overflow-hidden">
                      <div className="absolute top-2 right-2 text-[10px] bg-amber-500 text-slate-950 px-2 py-0.5 rounded font-bold uppercase">
                        SATELLITE MAP 3D
                      </div>
                      <h4 className="text-sm font-bold text-amber-400 mb-2 flex items-center justify-center">
                        <Compass className="w-4 h-4 mr-1.5" /> North Africa & Sahara Expanse
                      </h4>
                      <div className="h-36 w-full flex items-center justify-center bg-slate-900/80 rounded-lg border border-slate-800 p-2 relative">
                        {/* Interactive SVG Map */}
                        <svg viewBox="0 0 400 160" className="w-full h-full text-amber-400">
                          <path
                            d="M30,20 Q120,10 220,30 T370,50 Q380,110 320,150 T180,155 Q70,140 30,90 Z"
                            fill="rgba(245,158,11,0.2)"
                            stroke="#f59e0b"
                            strokeWidth="2.5"
                          />
                          <circle cx="190" cy="85" r="35" fill="rgba(245,158,11,0.35)" stroke="#fef08a" strokeWidth="2" strokeDasharray="4" />
                          <text x="155" y="88" fill="#fef08a" fontWeight="bold" fontSize="13">SAHARA</text>
                          <text x="158" y="104" fill="#cbd5e1" fontSize="10">9,200,000 km²</text>
                        </svg>
                        {/* Arrow Marker */}
                        {activeClause.effects?.includes('Animated Arrow') && (
                          <div className="absolute top-6 left-12 flex items-center text-amber-400 animate-bounce">
                            <ArrowRight className="w-6 h-6 text-amber-400 transform rotate-45" />
                            <span className="text-[10px] bg-amber-500 text-slate-950 px-1.5 py-0.5 rounded font-bold">Zoom Focus</span>
                          </div>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-300 mt-2 font-medium">{activeClause.overlayDetails}</p>
                    </div>
                  )}

                  {/* Infographic Chart / Weather Gauge Overlay */}
                  {activeClause.visualOverlay === 'Infographic Chart' && (
                    <div className="bg-slate-950/90 border-2 border-rose-500/60 p-5 rounded-xl shadow-2xl backdrop-blur animate-fade-in">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-2">
                          <Thermometer className="w-5 h-5 text-rose-400" />
                          <h4 className="text-sm font-bold text-rose-300">Diurnal Thermal Swing Gauge</h4>
                        </div>
                        <span className="text-[10px] bg-rose-500/20 border border-rose-500/40 text-rose-300 px-2 py-0.5 rounded font-bold">
                          EXTREME DELTA
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-rose-950/40 border border-rose-500/40 p-3 rounded-lg text-center">
                          <span className="text-2xl font-black text-rose-400">50°C</span>
                          <p className="text-[10px] text-slate-300 uppercase font-semibold">Daytime Peak Sun</p>
                        </div>
                        <div className="bg-sky-950/40 border border-sky-500/40 p-3 rounded-lg text-center">
                          <span className="text-2xl font-black text-sky-400">0°C</span>
                          <p className="text-[10px] text-slate-300 uppercase font-semibold">Freezing Night</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Code Snippet Overlay */}
                  {activeClause.visualOverlay === 'Code Snippet' && (
                    <div className="bg-slate-950/95 border-2 border-emerald-500/60 p-4 rounded-xl shadow-2xl backdrop-blur font-mono text-xs">
                      <div className="flex items-center justify-between mb-2 pb-2 border-b border-slate-800">
                        <div className="flex items-center space-x-2 text-emerald-400">
                          <Code2 className="w-4 h-4" />
                          <span className="font-bold">binary_tree.py</span>
                        </div>
                        <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded font-bold">Python 3.12</span>
                      </div>
                      <pre className="text-slate-200 bg-slate-900 p-3 rounded border border-slate-800 text-[11px] leading-relaxed overflow-x-auto">
                        {activeClause.overlayDetails}
                      </pre>
                    </div>
                  )}

                  {/* Satellite View Overlay */}
                  {activeClause.visualOverlay === 'Satellite View' && (
                    <div className="bg-slate-950/90 border-2 border-cyan-500/60 p-4 rounded-xl shadow-2xl backdrop-blur text-center">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-cyan-400 flex items-center">
                          <Tv className="w-4 h-4 mr-1.5" /> Satellite Convection Stream
                        </span>
                        <span className="text-[10px] bg-cyan-500/20 text-cyan-300 px-2 py-0.5 rounded font-bold">Orbital Grid</span>
                      </div>
                      <div className="h-28 bg-cyan-950/30 rounded border border-cyan-500/30 flex items-center justify-center p-3 relative">
                        <div className="w-full space-y-2">
                          <div className="h-2 bg-gradient-to-r from-amber-500 via-yellow-400 to-cyan-400 rounded-full animate-pulse" />
                          <p className="text-[11px] text-cyan-200 font-medium">Trade Winds: 45 km/h Westerly Vector</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* BOTTOM CAPTION SUBTITLE BANNER */}
                <div className="w-full max-w-2xl mx-auto bg-slate-950/90 border border-slate-700/80 px-4 py-2.5 rounded-xl shadow-2xl backdrop-blur text-center">
                  <p className="text-xs md:text-sm font-semibold text-amber-200 tracking-wide">
                    "{activeClause.text}"
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Timeline Playback Controls Bar */}
          <div className="flex items-center justify-between mt-4 bg-slate-950 border border-slate-800 p-3 rounded-xl max-w-4xl mx-auto w-full">
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-9 h-9 flex items-center justify-center bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-lg font-bold transition-all shadow-md shadow-amber-500/20"
                id="play-pause-btn"
              >
                {isPlaying ? <Pause className="w-4 h-4 fill-slate-950" /> : <Play className="w-4 h-4 fill-slate-950 ml-0.5" />}
              </button>
              <button
                onClick={() => setCurrentTime(0)}
                className="p-2 text-slate-400 hover:text-slate-200 bg-slate-900 rounded-lg hover:bg-slate-800"
                title="Rewind to Start"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <span className="text-xs font-mono text-slate-300">
                {formatTime(currentTime)} <span className="text-slate-500">/</span> {formatTime(project.duration)}
              </span>
            </div>

            {/* Scrubber slider */}
            <div className="flex-1 mx-4">
              <input
                type="range"
                min={0}
                max={project.duration}
                step={0.1}
                value={currentTime}
                onChange={(e) => setCurrentTime(parseFloat(e.target.value))}
                className="w-full accent-amber-500 bg-slate-800 h-2 rounded-lg cursor-pointer"
              />
            </div>

            <div className="flex items-center space-x-2">
              <Volume2 className="w-4 h-4 text-slate-400" />
              <span className="text-xs text-slate-400 font-medium">48 kHz Master Audio</span>
            </div>
          </div>
        </div>

        {/* AI SEMANTIC DIRECTOR INSPECTOR PANEL (RIGHT SIDEBAR) */}
        <div className="w-full lg:w-96 bg-slate-950 border-l border-slate-800 p-4 flex flex-col overflow-y-auto">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <h3 className="text-sm font-bold text-slate-100">AI Director™ Inspector</h3>
            </div>

            <button
              onClick={handleReanalyzeTranscript}
              disabled={isAnalyzing}
              className="flex items-center space-x-1.5 bg-slate-800 hover:bg-slate-700 text-amber-400 border border-slate-700 px-2.5 py-1 rounded text-xs font-semibold transition-all"
              id="reanalyze-transcript-btn"
            >
              <RefreshCw className={`w-3 h-3 ${isAnalyzing ? 'animate-spin' : ''}`} />
              <span>{isAnalyzing ? 'Analyzing...' : 'Re-Analyze'}</span>
            </button>
          </div>

          {/* Active Clause Details & Tuning */}
          {activeClause ? (
            <div className="space-y-4 text-xs">
              <div className="bg-slate-900 border border-slate-800 p-3 rounded-lg">
                <span className="text-[10px] text-amber-400 uppercase tracking-wider font-bold block mb-1">
                  Active Clause #{activeClauseIndex + 1}
                </span>
                <p className="text-xs text-slate-200 font-medium italic">"{activeClause.text}"</p>
              </div>

              {/* Semantic Analysis Metrics */}
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-slate-900 border border-slate-800 p-2.5 rounded-lg">
                  <span className="text-[10px] text-slate-400 font-semibold block">Emotion Tone</span>
                  <span className="text-xs font-bold text-amber-300">{activeClause.emotion}</span>
                </div>
                <div className="bg-slate-900 border border-slate-800 p-2.5 rounded-lg">
                  <span className="text-[10px] text-slate-400 font-semibold block">Speaking Speed</span>
                  <span className="text-xs font-bold text-emerald-400">{activeClause.speed}</span>
                </div>
              </div>

              {/* Visual Overlay Selector */}
              <div className="bg-slate-900 border border-slate-800 p-3 rounded-lg space-y-2">
                <label className="text-[11px] font-bold text-slate-300 flex items-center justify-between">
                  <span>Visual Overlay Type</span>
                  <span className="text-[10px] text-amber-400 font-normal">AI Director Recommendation</span>
                </label>
                <select
                  value={activeClause.visualOverlay}
                  onChange={(e) => handleChangeOverlay(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 text-slate-200 text-xs rounded p-2 focus:outline-none focus:border-amber-500"
                >
                  <option value="Animated Map">🗺️ Animated Map (Geography/Maps)</option>
                  <option value="Infographic Chart">📊 Infographic Chart / Thermal Gauge</option>
                  <option value="Code Snippet">💻 Code Snippet (Syntax Editor)</option>
                  <option value="Math Formula">∑ Math Formula (Calculus/LaTeX)</option>
                  <option value="Satellite View">🛰️ Satellite Orbital View</option>
                  <option value="Key Term Callout">📌 Key Term Callout Card</option>
                  <option value="3D Organ">🫀 3D Medical Organ Model</option>
                </select>

                <div className="mt-2 pt-2 border-t border-slate-800">
                  <span className="text-[10px] text-slate-400 font-semibold block mb-1">Overlay Instructions</span>
                  <p className="text-[11px] text-slate-300 bg-slate-950 p-2 rounded border border-slate-800">
                    {activeClause.overlayDetails}
                  </p>
                </div>
              </div>

              {/* Dynamic FX Toggle Checklist */}
              <div className="bg-slate-900 border border-slate-800 p-3 rounded-lg space-y-2">
                <span className="text-[11px] font-bold text-slate-300 block">Dynamic Effects & Tracking</span>
                <div className="grid grid-cols-2 gap-2">
                  {['Animated Arrow', 'Laser Pointer', 'Highlight Ring', 'Particle Trail'].map((eff) => {
                    const isChecked = activeClause.effects?.includes(eff);
                    return (
                      <button
                        key={eff}
                        onClick={() => handleToggleEffect(eff)}
                        className={`flex items-center space-x-1.5 p-2 rounded border text-[11px] text-left transition-all ${
                          isChecked
                            ? 'bg-amber-500/20 border-amber-500/60 text-amber-300 font-semibold'
                            : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                        }`}
                      >
                        <CheckCircle2 className={`w-3.5 h-3.5 ${isChecked ? 'text-amber-400' : 'text-slate-600'}`} />
                        <span>{eff}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Camera Directive & B-Roll Prompt */}
              <div className="bg-slate-900 border border-slate-800 p-3 rounded-lg space-y-2">
                <div>
                  <span className="text-[10px] text-slate-400 font-semibold block">Camera Director Motion</span>
                  <p className="text-xs font-bold text-sky-400">{activeClause.cameraDirective}</p>
                </div>

                <div className="pt-2 border-t border-slate-800">
                  <span className="text-[10px] text-slate-400 font-semibold block mb-1">AI B-Roll Generation Prompt</span>
                  <p className="text-[11px] text-slate-300 bg-slate-950 p-2 rounded border border-slate-800 italic">
                    "{activeClause.brollPrompt}"
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-10 text-slate-500 text-xs">
              No clause selected for this timestamp.
            </div>
          )}
        </div>
      </div>

      {/* BOTTOM MULTI-TRACK TIMELINE EDITOR */}
      <div className="h-64 bg-slate-950 border-t border-slate-800 flex flex-col">
        {/* Timeline Header Toolbar */}
        <div className="flex items-center justify-between px-4 py-2 bg-slate-900/90 border-b border-slate-800 text-xs">
          <div className="flex items-center space-x-4">
            <span className="font-bold text-slate-300 flex items-center">
              <Layers className="w-4 h-4 mr-1.5 text-amber-400" /> Multi-Track Editor (6 Layers)
            </span>
            <div className="flex items-center space-x-2 text-slate-400 text-[11px]">
              <span>Clauses: {project.clauses.length}</span>
              <span>•</span>
              <span>Duration: {project.duration}s</span>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-1.5 text-slate-400 text-[11px]">
              <ZoomIn className="w-3.5 h-3.5" />
              <span>Timeline Scale: 100%</span>
            </div>
          </div>
        </div>

        {/* Tracks Grid Area */}
        <div className="flex-1 overflow-y-auto p-2 space-y-2">
          {project.tracks.map((track) => {
            const trackItems = project.items.filter((i) => i.trackId === track.id);
            return (
              <div key={track.id} className="flex items-center space-x-2 text-xs">
                {/* Track Label Sidebar */}
                <div className="w-48 bg-slate-900 border border-slate-800 px-3 py-2 rounded-lg flex items-center justify-between shrink-0">
                  <span className="font-semibold text-slate-200 truncate">{track.name}</span>
                  <div className="flex items-center space-x-1 text-slate-500">
                    <button className="hover:text-slate-300">
                      {track.locked ? <Lock className="w-3 h-3 text-amber-400" /> : <Unlock className="w-3 h-3" />}
                    </button>
                    <button className="hover:text-slate-300">
                      {track.hidden ? <EyeOff className="w-3 h-3 text-rose-400" /> : <Eye className="w-3 h-3" />}
                    </button>
                  </div>
                </div>

                {/* Track Timeline Lane */}
                <div className="flex-1 bg-slate-900/60 border border-slate-800/80 rounded-lg h-9 relative overflow-hidden flex items-center px-2">
                  {trackItems.length > 0 ? (
                    trackItems.map((item) => {
                      const leftPercent = (item.startTime / project.duration) * 100;
                      const widthPercent = (item.duration / project.duration) * 100;
                      return (
                        <div
                          key={item.id}
                          style={{ left: `${leftPercent}%`, width: `${widthPercent}%` }}
                          className={`absolute top-1 bottom-1 ${track.color} border border-white/20 rounded px-2 text-[10px] font-bold text-white flex items-center justify-between truncate cursor-pointer shadow-sm hover:brightness-110`}
                        >
                          <span className="truncate">{item.label}</span>
                          <span className="text-[9px] opacity-80">{item.duration}s</span>
                        </div>
                      );
                    })
                  ) : (
                    <span className="text-[10px] text-slate-600 italic">Empty track lane</span>
                  )}

                  {/* Playhead indicator */}
                  <div
                    style={{ left: `${(currentTime / project.duration) * 100}%` }}
                    className="absolute top-0 bottom-0 w-0.5 bg-amber-400 z-10 pointer-events-none"
                  >
                    <div className="w-2.5 h-2.5 bg-amber-400 rounded-full -ml-[4px] -mt-1 shadow-md shadow-amber-500/50" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
