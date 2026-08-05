import React, { useState } from 'react';
import {
  GraduationCap,
  Sparkles,
  Calculator,
  Atom,
  FlaskConical,
  HeartPulse,
  Code2,
  History,
  Globe2,
  Building2,
  Coins,
  Send,
  Download,
  Copy,
  Check,
  PlusCircle,
} from 'lucide-react';
import { DisciplineType, EducationAsset, Project } from '../types';
import { MOCK_EDUCATION_ASSETS } from '../data/mockProjects';

interface EducationDirectorPanelProps {
  project: Project;
  onAddAssetToTimeline: (asset: EducationAsset) => void;
}

export const EducationDirectorPanel: React.FC<EducationDirectorPanelProps> = ({
  project,
  onAddAssetToTimeline,
}) => {
  const [selectedDiscipline, setSelectedDiscipline] = useState<DisciplineType>(project.discipline);
  const [customPrompt, setCustomPrompt] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [assets, setAssets] = useState<EducationAsset[]>(MOCK_EDUCATION_ASSETS);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const disciplines: { name: DisciplineType; icon: React.ReactNode; color: string }[] = [
    { name: 'Geography & Climate', icon: <Globe2 className="w-4 h-4" />, color: 'border-amber-500 text-amber-400' },
    { name: 'Mathematics & Calculus', icon: <Calculator className="w-4 h-4" />, color: 'border-blue-500 text-blue-400' },
    { name: 'Physics & Quantum', icon: <Atom className="w-4 h-4" />, color: 'border-purple-500 text-purple-400' },
    { name: 'Chemistry & Biology', icon: <FlaskConical className="w-4 h-4" />, color: 'border-emerald-500 text-emerald-400' },
    { name: 'Medicine & Anatomy', icon: <HeartPulse className="w-4 h-4" />, color: 'border-rose-500 text-rose-400' },
    { name: 'Programming & Software Architecture', icon: <Code2 className="w-4 h-4" />, color: 'border-teal-500 text-teal-400' },
    { name: 'History & Timelines', icon: <History className="w-4 h-4" />, color: 'border-yellow-500 text-yellow-400' },
    { name: 'Economics & Finance', icon: <Coins className="w-4 h-4" />, color: 'border-green-500 text-green-400' },
    { name: 'Engineering & Architecture', icon: <Building2 className="w-4 h-4" />, color: 'border-indigo-500 text-indigo-400' },
  ];

  const handleGenerateAsset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customPrompt.trim()) return;

    setIsGenerating(true);
    try {
      const res = await fetch('/api/gemini/education-diagram', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject: selectedDiscipline,
          prompt: customPrompt,
        }),
      });
      const data = await res.json();

      const newAsset: EducationAsset = {
        id: `ea-gen-${Date.now()}`,
        subject: selectedDiscipline,
        title: data.title || `${selectedDiscipline} Visual Asset`,
        type: data.type || 'svg',
        content: data.content || 'Content generated',
        explanation: data.explanation || 'AI generated educational asset',
        keyTakeaways: data.keyTakeaways || ['Interactive component', 'High clarity', 'Enterprise ready'],
      };

      setAssets([newAsset, ...assets]);
      setCustomPrompt('');
    } catch (err) {
      console.error('Failed to generate education asset:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredAssets = assets.filter((a) => a.subject === selectedDiscipline || selectedDiscipline === project.discipline);

  return (
    <div className="p-6 bg-slate-950 min-h-[calc(100vh-84px)] text-slate-100 max-w-7xl mx-auto space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-900/40 via-slate-900 to-slate-900 border border-blue-500/30 p-6 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl">
        <div>
          <div className="flex items-center space-x-2 text-blue-400 font-bold mb-1 text-sm">
            <GraduationCap className="w-5 h-5" />
            <span>AI EDUCATION DIRECTOR™ ENGINE</span>
          </div>
          <h2 className="text-xl md:text-2xl font-black text-slate-100">
            Multi-Disciplinary Interactive Visual Generator
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl">
            Automatically generates domain-specific formulas, ER/Sequence diagrams, 3D anatomical structures, chemical equations, and vector maps synchronized with spoken video content.
          </p>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 p-3 rounded-xl text-xs text-slate-300 flex items-center space-x-3">
          <Sparkles className="w-5 h-5 text-amber-400 animate-pulse" />
          <div>
            <p className="font-bold text-slate-200">Active Discipline</p>
            <p className="text-amber-400 font-semibold">{selectedDiscipline}</p>
          </div>
        </div>
      </div>

      {/* Discipline Selector Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-2">
        {disciplines.map((d) => {
          const isSelected = selectedDiscipline === d.name;
          return (
            <button
              key={d.name}
              onClick={() => setSelectedDiscipline(d.name)}
              className={`p-3 rounded-xl border text-left transition-all flex flex-col justify-between h-24 ${
                isSelected
                  ? `bg-slate-800 ${d.color} shadow-lg ring-1 ring-amber-500/50`
                  : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
              }`}
            >
              <div className="p-1.5 rounded-lg bg-slate-950/60 w-fit">{d.icon}</div>
              <span className="text-[11px] font-bold line-clamp-2">{d.name}</span>
            </button>
          );
        })}
      </div>

      {/* Generator Prompt Box */}
      <form onSubmit={handleGenerateAsset} className="bg-slate-900 border border-slate-800 p-4 rounded-xl shadow-lg space-y-3">
        <label className="text-xs font-bold text-slate-200 flex items-center justify-between">
          <span>Generate Specialized Visual for {selectedDiscipline}</span>
          <span className="text-[10px] text-amber-400 font-normal">Powered by Gemini 3.6 Flash</span>
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            value={customPrompt}
            onChange={(e) => setCustomPrompt(e.target.value)}
            placeholder={`e.g. Generate 3D vector diagram for ${selectedDiscipline}...`}
            className="flex-1 bg-slate-950 border border-slate-700 rounded-lg px-3.5 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-amber-500"
          />
          <button
            type="submit"
            disabled={isGenerating}
            className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-5 py-2.5 rounded-lg text-xs flex items-center space-x-2 transition-all shadow-md shadow-amber-500/20 active:scale-95"
            id="generate-education-asset-btn"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{isGenerating ? 'Generating Asset...' : 'Generate Asset'}</span>
          </button>
        </div>
      </form>

      {/* Generated Assets Library Grid */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-slate-200 flex items-center">
          <Sparkles className="w-4 h-4 mr-2 text-amber-400" />
          {selectedDiscipline} Visual Library ({filteredAssets.length} Assets)
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredAssets.map((asset) => (
            <div key={asset.id} className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-xl space-y-4 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] bg-blue-500/20 border border-blue-500/40 text-blue-300 font-bold px-2 py-0.5 rounded uppercase">
                    {asset.type} • {asset.subject}
                  </span>
                  <button
                    onClick={() => onAddAssetToTimeline(asset)}
                    className="flex items-center space-x-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 px-2.5 py-1 rounded text-xs font-bold transition-all shadow-md shadow-amber-500/20"
                  >
                    <PlusCircle className="w-3.5 h-3.5" />
                    <span>Drop into Timeline</span>
                  </button>
                </div>

                <h4 className="text-sm font-bold text-slate-100">{asset.title}</h4>
                <p className="text-xs text-slate-400 mt-1">{asset.explanation}</p>

                {/* Display Asset Output */}
                <div className="mt-3 bg-slate-950 border border-slate-800 rounded-lg p-3 min-h-[140px] flex items-center justify-center relative overflow-hidden">
                  {asset.type === 'map' || asset.type === 'svg' ? (
                    <div className="w-full max-w-sm" dangerouslySetInnerHTML={{ __html: asset.content }} />
                  ) : asset.type === 'code' ? (
                    <pre className="text-xs font-mono text-emerald-400 w-full whitespace-pre-wrap">{asset.content}</pre>
                  ) : (
                    <div className="text-center font-mono text-amber-300 text-sm font-bold bg-slate-900 p-4 rounded border border-slate-800 w-full">
                      {asset.content}
                    </div>
                  )}

                  <button
                    onClick={() => handleCopy(asset.id, asset.content)}
                    className="absolute top-2 right-2 p-1.5 bg-slate-900/80 hover:bg-slate-800 border border-slate-700 text-slate-300 rounded text-[10px]"
                    title="Copy Source"
                  >
                    {copiedId === asset.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              {/* Key Takeaways */}
              <div className="pt-3 border-t border-slate-800/80">
                <span className="text-[10px] text-slate-400 font-semibold block mb-1">Key Visual Takeaways</span>
                <div className="flex flex-wrap gap-1.5">
                  {asset.keyTakeaways?.map((kt, idx) => (
                    <span key={idx} className="bg-slate-800 text-slate-300 text-[10px] px-2 py-0.5 rounded border border-slate-700">
                      • {kt}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
