import React, { useState } from 'react';
import { X, Download, Film, CheckCircle2, Sparkles, Cpu, Layers } from 'lucide-react';
import { Project } from '../types';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: Project;
}

export const ExportModal: React.FC<ExportModalProps> = ({ isOpen, onClose, project }) => {
  const [resolution, setResolution] = useState<string>('1080p (FHD)');
  const [format, setFormat] = useState<string>('MP4 (H.264)');
  const [isRendering, setIsRendering] = useState<boolean>(false);
  const [renderProgress, setRenderProgress] = useState<number>(0);
  const [isDone, setIsDone] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleStartRender = () => {
    setIsRendering(true);
    setRenderProgress(0);
    setIsDone(false);

    let current = 0;
    const interval = setInterval(() => {
      current += 10;
      setRenderProgress(current);
      if (current >= 100) {
        clearInterval(interval);
        setIsRendering(false);
        setIsDone(true);
      }
    }, 300);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden p-6 space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center space-x-2 text-amber-400 font-bold text-sm">
            <Film className="w-5 h-5" />
            <span>Master Video Render Engine</span>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-100 p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        {!isDone ? (
          <div className="space-y-4">
            <div>
              <h3 className="text-base font-bold text-slate-100">{project.title}</h3>
              <p className="text-xs text-slate-400">Duration: {project.duration}s • 6 Track Layers • AI Overlays Active</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Resolution</label>
                <select
                  value={resolution}
                  onChange={(e) => setResolution(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 text-slate-200 text-xs rounded-lg p-2.5 focus:outline-none focus:border-amber-500"
                >
                  <option value="1080p (FHD)">1080p Full HD (1920x1080)</option>
                  <option value="4K (UHD)">4K Ultra HD (3840x2160)</option>
                  <option value="720p (HD)">720p HD (1280x720)</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Video Format</label>
                <select
                  value={format}
                  onChange={(e) => setFormat(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 text-slate-200 text-xs rounded-lg p-2.5 focus:outline-none focus:border-amber-500"
                >
                  <option value="MP4 (H.264)">MP4 (H.264 / AAC)</option>
                  <option value="ProRes 422">Apple ProRes 422 HQ</option>
                  <option value="WebM">WebM (VP9)</option>
                </select>
              </div>
            </div>

            {isRendering && (
              <div className="space-y-2 pt-2">
                <div className="flex justify-between text-xs font-bold text-amber-400">
                  <span>Rendering Layers & Synthesizing Audio...</span>
                  <span>{renderProgress}%</span>
                </div>
                <div className="w-full h-3 bg-slate-950 rounded-full overflow-hidden border border-slate-800 p-0.5">
                  <div
                    style={{ width: `${renderProgress}%` }}
                    className="h-full bg-gradient-to-r from-amber-500 to-orange-500 rounded-full transition-all duration-300"
                  />
                </div>
              </div>
            )}

            <button
              onClick={handleStartRender}
              disabled={isRendering}
              className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-3 rounded-xl text-xs flex items-center justify-center space-x-2 shadow-lg shadow-amber-500/20 transition-all active:scale-95"
              id="start-export-render-btn"
            >
              <Download className="w-4 h-4" />
              <span>{isRendering ? `Rendering (${renderProgress}%)...` : 'Render & Export Master File'}</span>
            </button>
          </div>
        ) : (
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 bg-emerald-500/10 border-2 border-emerald-500 rounded-full mx-auto flex items-center justify-center text-emerald-400">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-100">Render Complete!</h3>
              <p className="text-xs text-slate-400 mt-1">
                Your master file <strong className="text-emerald-400">{project.title}.mp4</strong> is ready for download.
              </p>
            </div>
            <button
              onClick={onClose}
              className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-6 py-2.5 rounded-xl text-xs transition-all shadow-md shadow-emerald-500/20"
            >
              Close & Return to Studio
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
