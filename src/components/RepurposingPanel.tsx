import React, { useState } from 'react';
import {
  Share2,
  Sparkles,
  Video,
  Linkedin,
  Twitter,
  FileText,
  Mail,
  Headphones,
  Copy,
  Check,
  Smartphone,
  CheckCircle2,
} from 'lucide-react';
import { Project, RepurposedContent } from '../types';

interface RepurposingPanelProps {
  project: Project;
}

export const RepurposingPanel: React.FC<RepurposingPanelProps> = ({ project }) => {
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [repurposed, setRepurposed] = useState<RepurposedContent | null>({
    youtubeShorts: {
      title: 'Did you know the Sahara desert freezes at night? 🌵❄️',
      script: '[0-3s HOOK] The Sahara desert is 50°C during the day... but wait until nightfall!\n[3-10s VISUAL] Dynamic thermal gauge dropping to 0°C with trade winds.\n[10-30s CALLOUT] 9.2 Million km² of sand dune ergs carrying dust across the Atlantic to feed the Amazon rainforest!',
      hook: 'The Sahara desert is 50°C during the day... but wait until nightfall!',
    },
    linkedInPost: `Sahara Climate Physics & Global Ecological Interdependence 🌍

Did you know that dust from the Sahara Desert actively fertilizes the Amazon Rainforest thousands of miles away across the Atlantic Ocean?

Here are 3 fundamental takeaways from our latest earth science deep-dive:

1. Diurnal Thermal Swings: Extreme temperatures range from 50°C daytime solar peaks down to 0°C freezing nights.
2. Aeolian Wind Mechanics: Harmattan trade winds transport phosphorus-rich dust particles across ocean currents.
3. Scale: Spanning 9.2M km², it acts as a planetary thermal radiator.

What are your thoughts on climate systems modeling? Let's discuss in the comments below! 👇

#EarthScience #ClimateSystems #Geophysics #SaaS #AIContent`,
    twitterThread: [
      '1/5 ☀️ The Sahara is 9.2 million km² of pure heat, right? Wrong. At night, temperatures plunge straight to FREEZING. Here is the climate physics behind it 🧵👇',
      '2/5 🌡️ Because desert air has near-zero relative humidity, there are no clouds to trap surface heat. Once the sun sets, heat radiates directly into deep space.',
      '3/5 💨 Trade winds generate massive sand dune formations known as "ergs" moving at over 45 km/h.',
      '4/5 🌳 Unbelievable fact: Sahara dust storms carry millions of tons of phosphorus across the Atlantic to fertilize the Amazon Basin rainforest!',
      '5/5 🎥 Created with GMS AI Creator OS v10.0. Full masterclass video link in bio!',
    ],
    blogArticle: `# The Climate Physics of the Sahara: How Earth's Largest Desert Regulates Global Weather

The Sahara Desert is synonymous with extreme heat. Spanning over **9.2 million square kilometers** across North Africa, its vast golden dunes present one of the most hostile environments on Earth.

## Diurnal Temperature Swings
During peak daylight hours, solar radiation bakes the sand up to **50°C (122°F)**. However, because sand has low specific heat capacity and atmospheric moisture is practically nonexistent, radiative cooling at night drops temperatures down to **0°C (32°F)**.

## The Global Dust Conveyor Belt
Harmattan trade winds generate massive sand transport cycles. This dust travels across the Atlantic Ocean, depositing phosphorus nutrients that sustain the Amazon Rainforest.`,
    newsletterEmail: `Subject: 🌵 The Sahara Freezes at Night? (The Physics of Desert Climate)

Hi Creator,

Did you know that the Sahara Desert drops from 50°C during the day to freezing nights?

In our latest video release, we explore the atmospheric physics behind diurnal thermal swings and how trade winds transport dust across the globe...`,
    podcastShowNotes: `Episode #42 - Sahara Climate Physics & Trade Wind Mechanics
In this episode, we break down the thermal mechanics of North Africa's 9.2M km² desert, diurnal temperature swings, and how aeolian wind erosion feeds global ecosystems.`,
  });

  const handleRunRepurpose = async () => {
    setIsGenerating(true);
    try {
      const res = await fetch('/api/gemini/repurpose', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: project.title,
          transcript: project.transcript,
        }),
      });
      const data = await res.json();
      if (data.youtubeShorts) {
        setRepurposed(data);
      }
    } catch (err) {
      console.error('Failed to repurpose content:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="p-6 bg-slate-950 min-h-[calc(100vh-84px)] text-slate-100 max-w-7xl mx-auto space-y-6">
      {/* Banner */}
      <div className="bg-gradient-to-r from-orange-950/40 via-slate-900 to-slate-900 border border-orange-500/30 p-6 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl">
        <div>
          <div className="flex items-center space-x-2 text-orange-400 font-bold mb-1 text-sm">
            <Share2 className="w-5 h-5" />
            <span>AI CONTENT REPURPOSING SUITE™</span>
          </div>
          <h2 className="text-xl md:text-2xl font-black text-slate-100">
            1-Click Multi-Channel Distribution Generator
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl">
            Automatically adapts your master video into 14+ platform formats including YouTube Shorts, TikTok/Reels, LinkedIn posts, X threads, newsletters, and podcast audio notes.
          </p>
        </div>

        <button
          onClick={handleRunRepurpose}
          disabled={isGenerating}
          className="bg-orange-500 hover:bg-orange-400 text-slate-950 font-bold px-5 py-2.5 rounded-xl text-xs flex items-center space-x-2 transition-all shadow-md shadow-orange-500/20 active:scale-95"
          id="repurpose-content-btn"
        >
          <Sparkles className={`w-4 h-4 ${isGenerating ? 'animate-spin' : ''}`} />
          <span>{isGenerating ? 'Repurposing All Formats...' : 'Re-Generate Multi-Format'}</span>
        </button>
      </div>

      {repurposed && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Vertical Shorts & Reels Mobile Player Preview */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4 flex flex-col items-center">
            <div className="flex items-center space-x-2 text-rose-400 font-bold text-xs w-full justify-between">
              <span className="flex items-center">
                <Smartphone className="w-4 h-4 mr-1.5" />
                9:16 Shorts / TikTok / Reels Script
              </span>
              <span className="text-[10px] bg-rose-500/20 text-rose-300 px-2 py-0.5 rounded font-bold">VERTICAL HD</span>
            </div>

            {/* Mobile frame */}
            <div className="w-60 h-[420px] bg-slate-950 border-4 border-slate-800 rounded-[32px] p-3 shadow-2xl relative flex flex-col justify-between overflow-hidden">
              <div className="absolute top-2 inset-x-0 mx-auto w-16 h-3 bg-slate-800 rounded-full" />
              <div className="mt-6 space-y-2">
                <span className="text-[9px] bg-amber-500 text-slate-950 px-1.5 py-0.5 rounded font-bold uppercase">HOOK DETECTED</span>
                <p className="text-[11px] font-bold text-amber-300">{repurposed.youtubeShorts.hook}</p>
              </div>

              <div className="my-auto bg-slate-900/90 p-3 rounded-xl border border-slate-800 text-[10px] text-slate-300 leading-relaxed font-mono">
                {repurposed.youtubeShorts.script}
              </div>

              <div className="text-[10px] font-bold text-rose-400 truncate">
                Title: {repurposed.youtubeShorts.title}
              </div>
            </div>
          </div>

          {/* Social Posts: LinkedIn & Twitter Thread */}
          <div className="space-y-6 lg:col-span-2">
            {/* LinkedIn Post */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 text-blue-400 font-bold text-xs">
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn Article & Post Copy</span>
                </div>
                <button
                  onClick={() => handleCopy('li', repurposed.linkedInPost)}
                  className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1 rounded border border-slate-700 flex items-center space-x-1"
                >
                  {copiedId === 'li' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>Copy LinkedIn Post</span>
                </button>
              </div>
              <pre className="text-xs text-slate-200 bg-slate-950 p-4 rounded-xl border border-slate-800 whitespace-pre-wrap leading-relaxed">
                {repurposed.linkedInPost}
              </pre>
            </div>

            {/* Twitter / X Thread */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 text-sky-400 font-bold text-xs">
                  <Twitter className="w-4 h-4" />
                  <span>Twitter / X Thread ({repurposed.twitterThread?.length} Tweets)</span>
                </div>
              </div>
              <div className="space-y-2">
                {repurposed.twitterThread?.map((tweet, idx) => (
                  <div key={idx} className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs text-slate-200">
                    {tweet}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
