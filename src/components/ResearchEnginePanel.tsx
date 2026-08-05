import React, { useState } from 'react';
import {
  Search,
  Sparkles,
  BookOpen,
  Globe,
  FileText,
  ExternalLink,
  PlusCircle,
  BarChart2,
  CheckCircle2,
} from 'lucide-react';
import { Project, ResearchItem } from '../types';

interface ResearchEnginePanelProps {
  project: Project;
  onAddResearchToTimeline: (item: ResearchItem) => void;
}

export const ResearchEnginePanel: React.FC<ResearchEnginePanelProps> = ({
  project,
  onAddResearchToTimeline,
}) => {
  const [query, setQuery] = useState<string>('Sahara desert climate solar radiation and trade wind patterns');
  const [isSearching, setIsSearching] = useState<boolean>(false);
  const [researchResults, setResearchResults] = useState<{ text: string; sources: any[] } | null>({
    text: `The Sahara Desert covers approximately 9,200,000 square kilometers, making it comparable in size to the entire United States. Solar radiation levels exceed 3,800 hours of sunshine per year, generating severe thermal updrafts. Northeast trade winds (the Harmattan) continuously transport dust across the Atlantic Ocean, supplying essential phosphorus nutrients to the Amazon rainforest basin.`,
    sources: [
      { uri: 'https://en.wikipedia.org/wiki/Sahara', title: 'Wikipedia - Sahara Desert Climate & Geography' },
      { uri: 'https://nasa.gov/earth/sahara-dust', title: 'NASA Earth Observatory - Sahara Dust & Ocean Transport' },
    ],
  });

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsSearching(true);
    try {
      const res = await fetch('/api/gemini/research', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query }),
      });
      const data = await res.json();
      setResearchResults(data);
    } catch (err) {
      console.error('Failed to search research engine:', err);
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="p-6 bg-slate-950 min-h-[calc(100vh-84px)] text-slate-100 max-w-7xl mx-auto space-y-6">
      {/* Banner */}
      <div className="bg-gradient-to-r from-purple-950/40 via-slate-900 to-slate-900 border border-purple-500/30 p-6 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl">
        <div>
          <div className="flex items-center space-x-2 text-purple-400 font-bold mb-1 text-sm">
            <Search className="w-5 h-5" />
            <span>AI RESEARCH ENGINE™</span>
          </div>
          <h2 className="text-xl md:text-2xl font-black text-slate-100">
            Real-Time Scientific & Educational Fact Verification
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl">
            Automatically queries research papers, government datasets, Wikipedia, and scientific illustrations while you edit, allowing 1-click citation and timeline visual inserts.
          </p>
        </div>
      </div>

      {/* Query Search Form */}
      <form onSubmit={handleSearch} className="bg-slate-900 border border-slate-800 p-4 rounded-xl shadow-lg space-y-3">
        <label className="text-xs font-bold text-slate-200 flex items-center justify-between">
          <span>Search Scientific Grounding & Verified Research</span>
          <span className="text-[10px] text-purple-400 font-normal">Google Search Grounded</span>
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search any topic, equation, or historical fact..."
            className="flex-1 bg-slate-950 border border-slate-700 rounded-lg px-3.5 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-purple-500"
          />
          <button
            type="submit"
            disabled={isSearching}
            className="bg-purple-600 hover:bg-purple-500 text-white font-bold px-5 py-2.5 rounded-lg text-xs flex items-center space-x-2 transition-all shadow-md shadow-purple-600/20 active:scale-95"
            id="run-research-search-btn"
          >
            <Search className="w-3.5 h-3.5" />
            <span>{isSearching ? 'Searching...' : 'Search Research'}</span>
          </button>
        </div>
      </form>

      {/* Research Output Box */}
      {researchResults && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl space-y-5">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <h3 className="text-sm font-bold text-slate-100">Verified Grounded Research Result</h3>
            </div>
            <button
              onClick={() =>
                onAddResearchToTimeline({
                  id: `res-${Date.now()}`,
                  query,
                  fact: researchResults.text,
                  category: 'Scientific',
                })
              }
              className="flex items-center space-x-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-3 py-1.5 rounded-lg text-xs transition-all shadow-md shadow-amber-500/20"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>Insert Fact Card into Timeline</span>
            </button>
          </div>

          <p className="text-xs md:text-sm text-slate-300 leading-relaxed bg-slate-950 p-4 rounded-xl border border-slate-800">
            {researchResults.text}
          </p>

          {/* Sources & Citations */}
          {researchResults.sources && researchResults.sources.length > 0 && (
            <div className="space-y-2 pt-2">
              <span className="text-[11px] text-slate-400 font-bold block">Verified Sources & Citations</span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {researchResults.sources.map((src, idx) => (
                  <a
                    key={idx}
                    href={src.uri || '#'}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between bg-slate-950 hover:bg-slate-800 border border-slate-800 p-2.5 rounded-lg text-xs text-purple-300 transition-colors"
                  >
                    <span className="truncate pr-2 font-medium">{src.title || src.uri}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0 text-slate-500" />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
