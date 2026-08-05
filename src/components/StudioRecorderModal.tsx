import React, { useState, useEffect } from 'react';
import {
  X,
  Video,
  Mic,
  Eye,
  Activity,
  Sparkles,
  Play,
  Pause,
  RotateCcw,
  CheckCircle2,
  Sliders,
  Maximize2,
  Tv,
} from 'lucide-react';
import { Project } from '../types';

interface StudioRecorderModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentProject: Project;
  onAddRecordedSegment: (newClauseText: string) => void;
}

export const StudioRecorderModal: React.FC<StudioRecorderModalProps> = ({
  isOpen,
  onClose,
  currentProject,
  onAddRecordedSegment,
}) => {
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [recordSeconds, setRecordSeconds] = useState<number>(0);
  const [teleprompterSpeed, setTeleprompterSpeed] = useState<number>(3);
  const [scrollPos, setScrollPos] = useState<number>(0);
  const [recordedScript, setRecordedScript] = useState<string>('');

  useEffect(() => {
    let timer: any;
    if (isRecording) {
      timer = setInterval(() => {
        setRecordSeconds((prev) => prev + 1);
        setScrollPos((prev) => prev + teleprompterSpeed * 2);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isRecording, teleprompterSpeed]);

  if (!isOpen) return null;

  const handleStopAndSave = () => {
    setIsRecording(false);
    const textToAdd = recordedScript || 'The Sahara trade winds generate massive sand dunes known as ergs, with continuous atmospheric convection.';
    onAddRecordedSegment(textToAdd);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 w-full max-w-5xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-950 border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-rose-500/10 border border-rose-500/30 rounded-xl text-rose-400">
              <Video className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-100 flex items-center">
                Studio Teleprompter & Live Recording Canvas
                <span className="ml-2 text-[10px] bg-amber-500 text-slate-950 px-2 py-0.5 rounded font-bold uppercase">
                  AI Gaze & Gesture Active
                </span>
              </h3>
              <p className="text-xs text-slate-400">Real-time teleprompter, mic level meter, and live gesture tracker</p>
            </div>
          </div>

          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-100 rounded-lg hover:bg-slate-800">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body: Left Teleprompter + Right Live Camera Preview */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 p-6 overflow-y-auto">
          {/* Left: AI Teleprompter */}
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <span className="text-xs font-bold text-amber-400 flex items-center">
                <Sparkles className="w-4 h-4 mr-1.5" /> Teleprompter Script
              </span>
              <div className="flex items-center space-x-2">
                <span className="text-[10px] text-slate-400">Speed:</span>
                <input
                  type="range"
                  min={1}
                  max={6}
                  value={teleprompterSpeed}
                  onChange={(e) => setTeleprompterSpeed(parseInt(e.target.value))}
                  className="w-20 accent-amber-500"
                />
              </div>
            </div>

            {/* Scrolling Script Container */}
            <div className="h-64 overflow-hidden relative bg-slate-900/60 p-4 rounded-lg border border-slate-800">
              <div
                style={{ transform: `translateY(-${scrollPos}px)` }}
                className="transition-transform duration-700 ease-linear space-y-4 text-sm md:text-base font-medium text-slate-200 leading-relaxed"
              >
                <p className="text-amber-300 font-bold">[Intro - Speak clearly facing camera]</p>
                <p>
                  "The Sahara is the largest hot desert in the world, stretching across 9.2 million square kilometers in North Africa."
                </p>
                <p>
                  "It experiences extreme diurnal temperature swings from 50 degrees Celsius during the day to freezing nights."
                </p>
                <p>
                  "The trade winds generate massive sand dunes known as ergs, while solar radiation creates unique atmospheric convection currents."
                </p>
              </div>
            </div>

            <textarea
              value={recordedScript}
              onChange={(e) => setRecordedScript(e.target.value)}
              placeholder="Or type custom teleprompter text here..."
              className="w-full h-16 bg-slate-900 border border-slate-800 rounded p-2 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
            />
          </div>

          {/* Right: Simulated Webcam & AI Tracking Canvas */}
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <div className="flex items-center space-x-2">
                <span className={`w-2.5 h-2.5 rounded-full ${isRecording ? 'bg-rose-500 animate-ping' : 'bg-slate-600'}`} />
                <span className="text-xs font-bold text-slate-200">
                  {isRecording ? `REC 00:${recordSeconds.toString().padStart(2, '0')}` : 'Camera Ready (1080p 60fps)'}
                </span>
              </div>
              <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded font-mono">
                MIC: 48kHz Stereo
              </span>
            </div>

            {/* Webcam Frame Preview */}
            <div className="relative aspect-video bg-slate-900 rounded-xl border border-slate-800 overflow-hidden flex items-center justify-center">
              <div className="text-center space-y-2">
                <div className="w-16 h-16 rounded-full bg-slate-800 border-2 border-amber-500 mx-auto flex items-center justify-center text-2xl shadow-xl">
                  📹
                </div>
                <p className="text-xs font-bold text-slate-300">Webcam Feed Active</p>
                <div className="flex items-center justify-center space-x-2 text-[10px] text-amber-400">
                  <Eye className="w-3 h-3" />
                  <span>Eye Gaze Lock: 98%</span>
                  <span>•</span>
                  <span>Gesture AI: Tracking Hand Movements</span>
                </div>
              </div>

              {/* Real-time speech speed bar */}
              {isRecording && (
                <div className="absolute bottom-3 inset-x-3 bg-slate-950/90 border border-slate-800 p-2 rounded-lg backdrop-blur flex items-center justify-between text-[11px]">
                  <span className="text-slate-400 font-semibold">Speaking Speed:</span>
                  <span className="text-emerald-400 font-bold">142 WPM (Optimal Pace)</span>
                </div>
              )}
            </div>

            {/* Record Controls */}
            <div className="flex items-center justify-between pt-2">
              {!isRecording ? (
                <button
                  onClick={() => {
                    setIsRecording(true);
                    setRecordSeconds(0);
                    setScrollPos(0);
                  }}
                  className="w-full bg-rose-600 hover:bg-rose-500 text-white font-bold py-3 rounded-xl text-xs flex items-center justify-center space-x-2 shadow-lg shadow-rose-600/30 transition-all active:scale-95"
                  id="start-studio-recording-btn"
                >
                  <Video className="w-4 h-4" />
                  <span>Start Live Recording & Teleprompter</span>
                </button>
              ) : (
                <button
                  onClick={handleStopAndSave}
                  className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-3 rounded-xl text-xs flex items-center justify-center space-x-2 shadow-lg shadow-emerald-500/30 transition-all active:scale-95"
                  id="stop-studio-recording-btn"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Stop & Insert Take into Timeline</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
