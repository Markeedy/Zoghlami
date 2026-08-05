import React, { useState } from 'react';
import {
  Wand2,
  Sparkles,
  Zap,
  Camera,
  Target,
  BarChart3,
  Volume2,
  CheckCircle2,
  Play,
  Layers,
} from 'lucide-react';
import { Project } from '../types';

interface DynamicEffectsPanelProps {
  project: Project;
  onApplyEffectToTimeline: (effectName: string, category: string) => void;
}

export const DynamicEffectsPanel: React.FC<DynamicEffectsPanelProps> = ({
  project,
  onApplyEffectToTimeline,
}) => {
  const [activeCategory, setActiveCategory] = useState<'transitions' | 'camera' | 'tracking' | 'infographics' | 'audio'>('transitions');
  const [previewEffect, setPreviewEffect] = useState<string | null>(null);

  const transitions = [
    { name: 'Cinematic Morph', desc: 'Seamless AI visual interpolation between scenes', icon: '✨' },
    { name: 'Whip Pan', desc: 'Fast directional motion blur transition', icon: '⚡' },
    { name: 'Glitch Zoom', desc: 'High-tech digital distortion zoom', icon: '👾' },
    { name: 'Split Blur', desc: 'Multi-directional radial blur cut', icon: '🌀' },
  ];

  const cameraMovements = [
    { name: 'Smooth Push-In', desc: 'Dramatic slow zoom into subject face or detail', icon: '🔍' },
    { name: 'Orbital Rotate', desc: 'Rotating arc motion around 3D subject', icon: '🔄' },
    { name: 'Drone Flyover', desc: 'Aerial perspective sweeping across landscape', icon: '🚁' },
    { name: 'Dynamic Jump Cut', desc: 'Rhythmic jump cut removing pauses', icon: '✂️' },
  ];

  const trackingOverlays = [
    { name: 'Animated Arrow', desc: 'Vector arrow pointing dynamically to key details', icon: '🏹' },
    { name: 'Laser Pointer', desc: 'Glowing red/amber laser trace following cursor', icon: '🔴' },
    { name: 'Highlight Ring', desc: 'Expanding pulsing pulse ring around objects', icon: '⭕' },
    { name: 'Particle Trail', desc: 'Subtle motion particle flow along wind or code', icon: '✨' },
  ];

  const infographics = [
    { name: 'Animated Counter', desc: 'Real-time statistical number count-up badge', icon: '🔢' },
    { name: 'Thermal Gauge', desc: 'Temperature range meter (50°C -> 0°C)', icon: '🌡️' },
    { name: 'Lower Third Card', desc: 'Enterprise title and subtitle lower third', icon: '📛' },
    { name: '3D Vector Globe', desc: 'Interactive spinning globe pin', icon: '🌐' },
  ];

  const audioSFX = [
    { name: 'Cinematic Riser', desc: 'Building atmospheric tension build-up', icon: '📈' },
    { name: 'Whoosh Transition', desc: 'Fast air swoosh for scene cuts', icon: '💨' },
    { name: 'Desert Wind Ambient', desc: '48kHz spatial ambient background atmospheric loop', icon: '🍃' },
    { name: 'Sub-Bass Drop', desc: 'Deep impact rumble for major facts', icon: '🔊' },
  ];

  return (
    <div className="p-6 bg-slate-950 min-h-[calc(100vh-84px)] text-slate-100 max-w-7xl mx-auto space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-amber-950/40 via-slate-900 to-slate-900 border border-amber-500/30 p-6 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl">
        <div>
          <div className="flex items-center space-x-2 text-amber-400 font-bold mb-1 text-sm">
            <Wand2 className="w-5 h-5" />
            <span>AI DYNAMIC EFFECTS ENGINE™</span>
          </div>
          <h2 className="text-xl md:text-2xl font-black text-slate-100">
            Real-time Motion FX, Tracking & Audio Design
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl">
            Automatically enriches video timelines with context-aware transitions, camera motion paths, object tracking markers, and sound design according to spoken sentence meaning.
          </p>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 p-3 rounded-xl text-xs text-slate-300">
          <span className="text-slate-400 block font-semibold">Active Timeline FX</span>
          <span className="text-amber-400 font-bold">12 Layer Track Directives</span>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center space-x-2 border-b border-slate-800 pb-3 overflow-x-auto scrollbar-none">
        {[
          { id: 'transitions', label: 'Transitions', icon: <Zap className="w-4 h-4" /> },
          { id: 'camera', label: 'Camera Motion', icon: <Camera className="w-4 h-4" /> },
          { id: 'tracking', label: 'Tracking & Pointers', icon: <Target className="w-4 h-4" /> },
          { id: 'infographics', label: 'Infographics & FX', icon: <BarChart3 className="w-4 h-4" /> },
          { id: 'audio', label: 'Sound Design SFX', icon: <Volume2 className="w-4 h-4" /> },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveCategory(tab.id as any)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
              activeCategory === tab.id
                ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Effect Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {(activeCategory === 'transitions'
          ? transitions
          : activeCategory === 'camera'
          ? cameraMovements
          : activeCategory === 'tracking'
          ? trackingOverlays
          : activeCategory === 'infographics'
          ? infographics
          : audioSFX
        ).map((item) => (
          <div
            key={item.name}
            className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-xl space-y-3 flex flex-col justify-between hover:border-amber-500/50 transition-all group"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-2xl p-2 bg-slate-950 rounded-lg border border-slate-800">{item.icon}</span>
                <button
                  onClick={() => setPreviewEffect(item.name)}
                  className="p-1.5 text-slate-400 hover:text-amber-400 bg-slate-950 rounded border border-slate-800"
                  title="Preview Effect"
                >
                  <Play className="w-3.5 h-3.5" />
                </button>
              </div>

              <h4 className="text-sm font-bold text-slate-100 group-hover:text-amber-400 transition-colors">
                {item.name}
              </h4>
              <p className="text-xs text-slate-400 mt-1">{item.desc}</p>
            </div>

            <button
              onClick={() => onApplyEffectToTimeline(item.name, activeCategory)}
              className="w-full bg-slate-950 hover:bg-amber-500 hover:text-slate-950 text-amber-400 border border-amber-500/40 font-bold py-2 rounded-lg text-xs flex items-center justify-center space-x-1.5 transition-all"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Apply to Current Clause</span>
            </button>
          </div>
        ))}
      </div>

      {/* Effect Preview Modal / Overlay */}
      {previewEffect && (
        <div className="bg-slate-900 border border-amber-500/40 p-4 rounded-xl shadow-2xl flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Zap className="w-5 h-5 text-amber-400 animate-bounce" />
            <div>
              <p className="text-xs font-bold text-slate-200">Effect Preview active: {previewEffect}</p>
              <p className="text-[11px] text-slate-400">Simulating real-time timeline layer trigger on player stage</p>
            </div>
          </div>
          <button
            onClick={() => setPreviewEffect(null)}
            className="text-xs text-slate-400 hover:text-slate-200 bg-slate-950 px-3 py-1 rounded border border-slate-800"
          >
            Close Preview
          </button>
        </div>
      )}
    </div>
  );
};
