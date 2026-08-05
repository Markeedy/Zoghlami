import React, { useState } from 'react';
import {
  BookOpen,
  Sparkles,
  Layers,
  Presentation,
  FileText,
  HelpCircle,
  Award,
  Send,
  Download,
  Mail,
  CheckCircle2,
} from 'lucide-react';
import { Project, CoursePackage } from '../types';

interface CourseBuilderPanelProps {
  project: Project;
}

export const CourseBuilderPanel: React.FC<CourseBuilderPanelProps> = ({ project }) => {
  const [isBuilding, setIsBuilding] = useState<boolean>(false);
  const [course, setCourse] = useState<CoursePackage | null>({
    courseTitle: `Masterclass: ${project.title}`,
    description: `Comprehensive professional curriculum based on ${project.discipline}. Covers core theoretical principles, satellite climate modeling, and real-world earth science applications.`,
    targetAudience: 'University Students, Earth Scientists, Environmental Engineers & Passionate Learners',
    modules: [
      {
        moduleTitle: 'Module 1: Geographic Fundamentals & Solar Dynamics',
        lessons: [
          {
            title: '1.1 The Expanse of the 9.2M km² Sahara',
            duration: '14 mins',
            summary: 'Geographic boundaries, satellite mapping, and continent distribution.',
            keyConcepts: ['Boundary limits', 'Topographic elevation', 'Satellite GIS'],
          },
          {
            title: '1.2 Extreme Diurnal Thermal Physics (50°C to 0°C)',
            duration: '18 mins',
            summary: 'Atmospheric heat loss, zero-humidity radiation, and thermal swings.',
            keyConcepts: ['Diurnal range', 'Infrared cooling', 'Specific heat capacity'],
          },
        ],
      },
      {
        moduleTitle: 'Module 2: Wind Mechanics & Atmospheric Convection',
        lessons: [
          {
            title: '2.1 Trade Winds & Erg Dune Dynamics',
            duration: '22 mins',
            summary: 'Aeolian transport mechanisms and sand dune morphology.',
            keyConcepts: ['Harmattan winds', 'Erg formation', 'Dust ocean transport'],
          },
        ],
      },
    ],
    slides: [
      {
        slideNumber: 1,
        title: 'The Sahara: Planet Earth\'s Thermal Engine',
        bulletPoints: [
          'Total Surface Area: 9,200,000 km²',
          'Diurnal Delta: 50°C (day) down to 0°C (night)',
          'Primary Driver: Trade Winds & Solar Convection',
        ],
        speakerNotes: 'Begin by emphasizing the dramatic spatial scale of the Sahara continent relative to global weather systems.',
      },
      {
        slideNumber: 2,
        title: 'Aeolian Aeolian Sand Dune Physics',
        bulletPoints: [
          'Granular saltation and creep mechanics',
          'Phosphorus dust fertilization of Amazon basin',
        ],
        speakerNotes: 'Highlight the surprising ecological link between Sahara dust storms and South American rainforest health.',
      },
    ],
    handbookOutline: `# Student Handbook: ${project.title}

## Executive Summary
This handbook serves as the official study guide for the ${project.title} online course.

### Core Equation & Metrics
- **Expanse**: 9.2 Million Square Kilometers
- **Thermal Range**: 50°C Day Peak / 0°C Night Freezing
- **Trade Winds**: Westerly & Northeasterly Harmattan Systems

### Chapter 1 Checklist
- [x] Understand diurnal thermal radiation
- [x] Analyze satellite vector convection loops
- [x] Define aeolian wind transport mechanisms`,
    quiz: [
      {
        question: 'What is the total surface area of the Sahara Desert?',
        options: ['5.4 Million km²', '9.2 Million km²', '12.8 Million km²', '15.1 Million km²'],
        correctAnswer: 1,
        explanation: 'The Sahara stretches across 9.2 million square kilometers in North Africa.',
      },
      {
        question: 'Which atmospheric phenomenon causes extreme desert night freezing?',
        options: [
          'High humidity insulation',
          'Low atmospheric moisture causing rapid radiative cooling',
          'Cloud cover heat trapping',
          'Oceanic tide currents',
        ],
        correctAnswer: 1,
        explanation: 'Near-zero atmospheric humidity allows surface heat to radiate directly out into space at night.',
      },
    ],
    marketing: {
      landingPageHeadline: 'Master the Climate Physics of Earth\'s Largest Desert in 60 Minutes',
      emailAnnouncement: 'Subject: New Masterclass Released: The Sahara & Global Climate Systems!\n\nHi Creator,\n\nWe just launched our complete video course with interactive slide decks, handbook PDFs, and quizzes...',
      blogArticle: '# How the Sahara Desert Powers Global Weather & Ecosystems\n\nWhen we think of the Sahara, we picture infinite sand. But behind the dunes lies one of the most powerful thermal engines on Earth...',
    },
  });

  const handleGenerateCourse = async () => {
    setIsBuilding(true);
    try {
      const res = await fetch('/api/gemini/auto-course', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: project.title,
          topic: project.discipline,
          transcript: project.transcript,
        }),
      });
      const data = await res.json();
      if (data.courseTitle) {
        setCourse(data);
      }
    } catch (err) {
      console.error('Failed to generate course:', err);
    } finally {
      setIsBuilding(false);
    }
  };

  return (
    <div className="p-6 bg-slate-950 min-h-[calc(100vh-84px)] text-slate-100 max-w-7xl mx-auto space-y-6">
      {/* Banner */}
      <div className="bg-gradient-to-r from-amber-950/40 via-slate-900 to-slate-900 border border-amber-500/30 p-6 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl">
        <div>
          <div className="flex items-center space-x-2 text-amber-400 font-bold mb-1 text-sm">
            <BookOpen className="w-5 h-5" />
            <span>AI AUTO COURSE BUILDER™</span>
          </div>
          <h2 className="text-xl md:text-2xl font-black text-slate-100">
            1-Click Online Course, Slides, Handbook & Quiz Suite
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl">
            Transforms raw video recordings into complete commercial online courses with slide decks, PDF student handbooks, automated quizzes, certificates, and marketing email campaigns.
          </p>
        </div>

        <button
          onClick={handleGenerateCourse}
          disabled={isBuilding}
          className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-5 py-2.5 rounded-xl text-xs flex items-center space-x-2 transition-all shadow-md shadow-amber-500/20 active:scale-95"
          id="build-course-btn"
        >
          <Sparkles className={`w-4 h-4 ${isBuilding ? 'animate-spin' : ''}`} />
          <span>{isBuilding ? 'Building Course Package...' : 'Re-Generate Course'}</span>
        </button>
      </div>

      {course && (
        <div className="space-y-6">
          {/* Course Overview Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl space-y-3">
            <span className="text-[10px] bg-amber-500/20 text-amber-300 font-bold px-2.5 py-0.5 rounded border border-amber-500/30 uppercase">
              ONLINE COURSE CURRICULUM
            </span>
            <h3 className="text-lg font-bold text-slate-100">{course.courseTitle}</h3>
            <p className="text-xs text-slate-300">{course.description}</p>
            <p className="text-xs text-amber-400 font-semibold">Target Audience: {course.targetAudience}</p>
          </div>

          {/* Grid Layout: Modules & Slide Deck */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Modules List */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl space-y-4">
              <h4 className="text-sm font-bold text-slate-100 flex items-center">
                <Layers className="w-4 h-4 mr-2 text-amber-400" />
                Course Modules & Lessons
              </h4>
              <div className="space-y-3">
                {course.modules?.map((mod, idx) => (
                  <div key={idx} className="bg-slate-950 border border-slate-800 p-4 rounded-xl space-y-2">
                    <h5 className="text-xs font-bold text-amber-300">{mod.moduleTitle}</h5>
                    <div className="space-y-2 pt-1">
                      {mod.lessons?.map((les, lIdx) => (
                        <div key={lIdx} className="bg-slate-900 p-2.5 rounded border border-slate-800 flex items-start justify-between text-xs">
                          <div>
                            <p className="font-semibold text-slate-200">{les.title}</p>
                            <p className="text-[11px] text-slate-400 mt-0.5">{les.summary}</p>
                          </div>
                          <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded font-mono shrink-0 ml-2">
                            {les.duration}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Slide Deck Generator Preview */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl space-y-4">
              <h4 className="text-sm font-bold text-slate-100 flex items-center">
                <Presentation className="w-4 h-4 mr-2 text-sky-400" />
                PowerPoint / Keynote Slide Deck ({course.slides?.length} Slides)
              </h4>
              <div className="space-y-3">
                {course.slides?.map((slide, idx) => (
                  <div key={idx} className="bg-slate-950 border border-sky-500/30 p-4 rounded-xl space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] bg-sky-500/20 text-sky-300 font-bold px-2 py-0.5 rounded">
                        SLIDE #{slide.slideNumber}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">16:9 HD Presentation</span>
                    </div>
                    <h5 className="text-xs font-bold text-slate-100">{slide.title}</h5>
                    <ul className="list-disc list-inside text-xs text-slate-300 space-y-1">
                      {slide.bulletPoints?.map((bp, bIdx) => (
                        <li key={bIdx}>{bp}</li>
                      ))}
                    </ul>
                    <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-400 italic">
                      Speaker Note: {slide.speakerNotes}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Handbook PDF & Quiz Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Handbook Markdown Preview */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-slate-100 flex items-center">
                  <FileText className="w-4 h-4 mr-2 text-emerald-400" />
                  PDF Student Handbook Outline
                </h4>
                <button className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1 rounded border border-slate-700 flex items-center space-x-1">
                  <Download className="w-3 h-3" />
                  <span>Download PDF</span>
                </button>
              </div>
              <pre className="text-xs font-mono text-slate-300 bg-slate-950 p-4 rounded-xl border border-slate-800 whitespace-pre-wrap leading-relaxed max-h-60 overflow-y-auto">
                {course.handbookOutline}
              </pre>
            </div>

            {/* Quiz Builder */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl space-y-3">
              <h4 className="text-sm font-bold text-slate-100 flex items-center">
                <HelpCircle className="w-4 h-4 mr-2 text-purple-400" />
                Automated Student Quiz & Certificate
              </h4>
              <div className="space-y-3">
                {course.quiz?.map((q, idx) => (
                  <div key={idx} className="bg-slate-950 border border-slate-800 p-3.5 rounded-xl space-y-2 text-xs">
                    <p className="font-bold text-purple-300">Q{idx + 1}: {q.question}</p>
                    <div className="grid grid-cols-2 gap-1.5">
                      {q.options?.map((opt, oIdx) => (
                        <div
                          key={oIdx}
                          className={`p-2 rounded border text-[11px] ${
                            oIdx === q.correctAnswer
                              ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300 font-bold'
                              : 'bg-slate-900 border-slate-800 text-slate-400'
                          }`}
                        >
                          {opt}
                        </div>
                      ))}
                    </div>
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
