import React, { useState } from 'react';
import {
  Globe,
  Sparkles,
  Volume2,
  Mic,
  Sliders,
  Download,
  Languages,
  CheckCircle2,
  RefreshCw,
} from 'lucide-react';
import { Project, LanguageTranslation } from '../types';

interface MultiLanguageStudioProps {
  project: Project;
}

export const MultiLanguageStudio: React.FC<MultiLanguageStudioProps> = ({ project }) => {
  const [targetLang, setTargetLang] = useState<string>('French');
  const [voiceTone, setVoiceTone] = useState<string>('Professional & Engaging');
  const [isTranslating, setIsTranslating] = useState<boolean>(false);
  const [translation, setTranslation] = useState<LanguageTranslation | null>({
    targetLanguage: 'French',
    translatedTranscript:
      'Le Sahara est le plus grand désert chaud du monde, s\'étendant sur 9,2 millions de kilomètres carrés en Afrique du Nord. Il connaît des variations thermiques diurnes extrêmes allant de 50 degrés Celsius pendant la journée jusqu\'à des nuits glaciales.',
    subtitles: [
      { id: 1, start: '00:00.00', end: '00:08.00', text: 'Le Sahara est le plus grand désert chaud du monde, s\'étendant sur 9,2 millions de km².' },
      { id: 2, start: '00:08.00', end: '00:18.00', text: 'Il connaît des variations thermiques diurnes de 50°C à des nuits glaciales.' },
    ],
    lipSyncNotes: 'French phonetic length is ~12% longer than English. Lip-sync alignment algorithm expanded mouth shape timing by +0.8s.',
  });

  const languages = [
    'French',
    'Spanish',
    'German',
    'Arabic',
    'Japanese',
    'Mandarin Chinese',
    'Portuguese',
    'Italian',
    'Hindi',
    'Russian',
    'Korean',
    'Dutch',
  ];

  const handleTranslate = async () => {
    setIsTranslating(true);
    try {
      const res = await fetch('/api/gemini/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          transcript: project.transcript,
          targetLanguage: targetLang,
          voiceTone,
        }),
      });
      const data = await res.json();
      if (data.translatedTranscript) {
        setTranslation(data);
      }
    } catch (err) {
      console.error('Failed to translate transcript:', err);
    } finally {
      setIsTranslating(false);
    }
  };

  return (
    <div className="p-6 bg-slate-950 min-h-[calc(100vh-84px)] text-slate-100 max-w-7xl mx-auto space-y-6">
      {/* Banner */}
      <div className="bg-gradient-to-r from-cyan-950/40 via-slate-900 to-slate-900 border border-cyan-500/30 p-6 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl">
        <div>
          <div className="flex items-center space-x-2 text-cyan-400 font-bold mb-1 text-sm">
            <Globe className="w-5 h-5" />
            <span>AI MULTI-LANGUAGE STUDIO™</span>
          </div>
          <h2 className="text-xl md:text-2xl font-black text-slate-100">
            Voice Translation, Cloning Presets & Lip-Sync Alignment
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl">
            Automatically translates speech, clones presenter voice profiles, synchronizes mouth shapes, and exports SRT/VTT captions in over 100 languages.
          </p>
        </div>

        <button
          onClick={handleTranslate}
          disabled={isTranslating}
          className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold px-5 py-2.5 rounded-xl text-xs flex items-center space-x-2 transition-all shadow-md shadow-cyan-500/20 active:scale-95"
          id="translate-script-btn"
        >
          <RefreshCw className={`w-4 h-4 ${isTranslating ? 'animate-spin' : ''}`} />
          <span>{isTranslating ? 'Translating & Cloning...' : 'Translate & Clone Voice'}</span>
        </button>
      </div>

      {/* Language Selector Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-900 border border-slate-800 p-5 rounded-xl shadow-lg">
        <div>
          <label className="text-xs font-bold text-slate-300 block mb-2">Target Language (100+ Supported)</label>
          <select
            value={targetLang}
            onChange={(e) => setTargetLang(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 text-slate-100 text-xs rounded-lg p-2.5 focus:outline-none focus:border-cyan-500"
          >
            {languages.map((l) => (
              <option key={l} value={l}>
                🌐 {l}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-xs font-bold text-slate-300 block mb-2">Voice Tone & Emotion Preservation</label>
          <select
            value={voiceTone}
            onChange={(e) => setVoiceTone(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 text-slate-100 text-xs rounded-lg p-2.5 focus:outline-none focus:border-cyan-500"
          >
            <option value="Professional & Engaging">Professional & Engaging (Default)</option>
            <option value="Enthusiastic Academic">Enthusiastic Academic</option>
            <option value="Dramatic Storytelling">Dramatic Storytelling</option>
            <option value="Calm Explanatory">Calm Explanatory</option>
          </select>
        </div>
      </div>

      {/* Translation & Lip-Sync Results */}
      {translation && (
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-bold text-cyan-400 flex items-center">
                <Languages className="w-4 h-4 mr-2" />
                Translated Transcript ({translation.targetLanguage})
              </span>
              <span className="text-[10px] bg-cyan-500/20 text-cyan-300 font-bold px-2 py-0.5 rounded">
                VOICE CLONE READY
              </span>
            </div>

            <p className="text-xs md:text-sm text-slate-200 bg-slate-950 p-4 rounded-xl border border-slate-800 leading-relaxed font-medium">
              {translation.translatedTranscript}
            </p>

            <div className="bg-slate-950 p-3.5 rounded-xl border border-cyan-500/30 text-xs text-cyan-200">
              <strong className="block text-[11px] uppercase tracking-wider text-cyan-400 mb-1">
                👄 AI Lip-Synchronization Directive
              </strong>
              <p>{translation.lipSyncNotes}</p>
            </div>
          </div>

          {/* Subtitles & Captions Exporter */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-bold text-slate-100 flex items-center">
                <SubtitlesIcon className="w-4 h-4 mr-2 text-amber-400" />
                Synchronized Captions ({translation.subtitles?.length} Lines)
              </h4>
              <button className="text-xs bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-3 py-1 rounded flex items-center space-x-1 shadow-md shadow-amber-500/20">
                <Download className="w-3.5 h-3.5" />
                <span>Export .SRT Subtitles</span>
              </button>
            </div>

            <div className="space-y-2">
              {translation.subtitles?.map((sub) => (
                <div key={sub.id} className="bg-slate-950 p-3 rounded-lg border border-slate-800 flex items-center space-x-4 text-xs">
                  <span className="font-mono text-amber-400 font-bold shrink-0">
                    [{sub.start} - {sub.end}]
                  </span>
                  <span className="text-slate-200 font-medium">{sub.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const SubtitlesIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="M7 15h4M15 15h2M7 11h2M13 11h4" />
  </svg>
);
