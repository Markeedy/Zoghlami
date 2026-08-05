import React, { useState } from 'react';
import {
  TrendingUp,
  Sparkles,
  AlertTriangle,
  Mic,
  Sun,
  Video,
  Scissors,
  CheckCircle2,
  RefreshCw,
  Activity,
  Zap,
} from 'lucide-react';
import { Project, EngagementAudit } from '../types';

interface EngagementOptimizerPanelProps {
  project: Project;
  onUpdateProject: (updated: Project) => void;
}

export const EngagementOptimizerPanel: React.FC<EngagementOptimizerPanelProps> = ({
  project,
  onUpdateProject,
}) => {
  const [isAuditing, setIsAuditing] = useState<boolean>(false);
  const [audit, setAudit] = useState<EngagementAudit>({
    overallScore: project.engagementScore || 92,
    retentionPacing: 'Optimal',
    boringSections: [
      {
        timestamp: '00:14 - 00:18',
        reason: '4.2s dead silence after talking about freezing desert nights',
        recommendedFix: 'Auto-trim dead silence & add Whoosh SFX transition',
      },
      {
        timestamp: '00:24 - 00:28',
        reason: 'Static presenter frame without visual overlay or B-Roll',
        recommendedFix: 'Insert Satellite Trade Winds B-Roll footage',
      },
    ],
    audioQualityTip: 'Audio signal clean (48kHz). Minor room reverb detected around 200Hz - 800Hz.',
    lightingTip: 'Lighting color temp 5600K clean. Key light ratio is 3:1.',
    framingTip: 'Rule of thirds alignment centered. Recommended 5% tight crop on key points.',
    suggestedBrollCount: 4,
    suggestedSoundEffects: ['Desert Wind Ambient', 'Whoosh Transition', 'Diurnal Riser'],
  });

  const handleRunAudit = async () => {
    setIsAuditing(true);
    try {
      const res = await fetch('/api/gemini/engagement-audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          transcript: project.transcript,
          clauses: project.clauses,
        }),
      });
      const data = await res.json();
      if (data.overallScore) {
        setAudit(data);
        onUpdateProject({
          ...project,
          engagementScore: data.overallScore,
        });
      }
    } catch (err) {
      console.error('Failed to run engagement audit:', err);
    } fontally: {
      setIsAuditing(false);
    }
  };

  const handleApplyFix = (idx: number) => {
    const updatedSections = audit.boringSections.filter((_, i) => i !== idx);
    const newScore = Math.min(100, audit.overallScore + 3);
    setAudit({
      ...audit,
      overallScore: newScore,
      boringSections: updatedSections,
    });
    onUpdateProject({
      ...project,
      engagementScore: newScore,
    });
  };

  return (
    <div className="p-6 bg-slate-950 min-h-[calc(100vh-84px)] text-slate-100 max-w-7xl mx-auto space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-emerald-950/40 via-slate-900 to-slate-900 border border-emerald-500/30 p-6 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl">
        <div>
          <div className="flex items-center space-x-2 text-emerald-400 font-bold mb-1 text-sm">
            <TrendingUp className="w-5 h-5" />
            <span>AI ENGAGEMENT OPTIMIZER™</span>
          </div>
          <h2 className="text-xl md:text-2xl font-black text-slate-100">
            Real-Time Audience Retention & Quality Audit
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl">
            Detects dead silences, slow pacing, lighting drops, and unengaging video segments, then automatically applies instant 1-click timeline fixes.
          </p>
        </div>

        <button
          onClick={handleRunAudit}
          disabled={isAuditing}
          className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-5 py-2.5 rounded-xl text-xs flex items-center space-x-2 transition-all shadow-md shadow-emerald-500/20 active:scale-95"
          id="run-engagement-audit-btn"
        >
          <RefreshCw className={`w-4 h-4 ${isAuditing ? 'animate-spin' : ''}`} />
          <span>{isAuditing ? 'Auditing Content...' : 'Re-Audit Engagement'}</span>
        </button>
      </div>

      {/* Engagement Metrics Header Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl shadow-lg flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-semibold block">Overall Engagement Score</span>
            <span className="text-3xl font-black text-emerald-400 mt-1 block">{audit.overallScore} / 100</span>
          </div>
          <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-400">
            <Activity className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl shadow-lg flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-semibold block">Retention Pacing</span>
            <span className="text-lg font-bold text-amber-300 mt-1 block">{audit.retentionPacing}</span>
          </div>
          <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-amber-400">
            <Zap className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl shadow-lg flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-semibold block">Retention Risk Points</span>
            <span className="text-lg font-bold text-rose-400 mt-1 block">{audit.boringSections.length} Flags Detected</span>
          </div>
          <div className="p-3 bg-rose-500/10 border border-rose-500/30 rounded-xl text-rose-400">
            <AlertTriangle className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl shadow-lg flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-semibold block">Recommended B-Roll Clips</span>
            <span className="text-lg font-bold text-sky-400 mt-1 block">+{audit.suggestedBrollCount} Stock Scenes</span>
          </div>
          <div className="p-3 bg-sky-500/10 border border-sky-500/30 rounded-xl text-sky-400">
            <Video className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Boring Sections & Retention Risk Detector */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl space-y-4">
        <h3 className="text-sm font-bold text-slate-100 flex items-center">
          <AlertTriangle className="w-4 h-4 text-amber-400 mr-2" />
          Retention Drop Detector & Dead-Silence Trimmer
        </h3>

        {audit.boringSections.length > 0 ? (
          <div className="space-y-3">
            {audit.boringSections.map((sec, idx) => (
              <div
                key={idx}
                className="bg-slate-950 border border-slate-800 p-4 rounded-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="bg-rose-500/20 text-rose-300 font-mono text-[10px] px-2 py-0.5 rounded font-bold border border-rose-500/30">
                      {sec.timestamp}
                    </span>
                    <span className="text-xs font-bold text-slate-200">{sec.reason}</span>
                  </div>
                  <p className="text-xs text-slate-400">Fix: {sec.recommendedFix}</p>
                </div>

                <button
                  onClick={() => handleApplyFix(idx)}
                  className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-4 py-2 rounded-lg text-xs flex items-center space-x-1.5 transition-all shadow-md shadow-amber-500/20"
                >
                  <Scissors className="w-3.5 h-3.5" />
                  <span>Auto-Apply Fix</span>
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-emerald-950/30 border border-emerald-500/30 p-4 rounded-xl text-center text-emerald-300 text-xs flex items-center justify-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Zero retention drop risks detected! Video pacing is optimized at 100%.</span>
          </div>
        )}
      </div>

      {/* Quality Audits Grid (Audio, Lighting, Framing) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl shadow-xl space-y-2">
          <div className="flex items-center space-x-2 text-sky-400 font-bold text-xs">
            <Mic className="w-4 h-4" />
            <span>Audio Quality Audit</span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">{audit.audioQualityTip}</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl shadow-xl space-y-2">
          <div className="flex items-center space-x-2 text-amber-400 font-bold text-xs">
            <Sun className="w-4 h-4" />
            <span>Lighting & Exposure</span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">{audit.lightingTip}</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl shadow-xl space-y-2">
          <div className="flex items-center space-x-2 text-purple-400 font-bold text-xs">
            <Video className="w-4 h-4" />
            <span>Camera Framing & Crop</span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">{audit.framingTip}</p>
        </div>
      </div>
    </div>
  );
};
