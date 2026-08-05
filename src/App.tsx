/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { SemanticDirectorStudio } from './components/SemanticDirectorStudio';
import { EducationDirectorPanel } from './components/EducationDirectorPanel';
import { DynamicEffectsPanel } from './components/DynamicEffectsPanel';
import { EngagementOptimizerPanel } from './components/EngagementOptimizerPanel';
import { ResearchEnginePanel } from './components/ResearchEnginePanel';
import { CourseBuilderPanel } from './components/CourseBuilderPanel';
import { RepurposingPanel } from './components/RepurposingPanel';
import { MultiLanguageStudio } from './components/MultiLanguageStudio';
import { StudioRecorderModal } from './components/StudioRecorderModal';
import { ExportModal } from './components/ExportModal';
import { WorkspaceTab, Project, EducationAsset, ResearchItem, SemanticClause } from './types';
import { INITIAL_PROJECTS } from './data/mockProjects';

export default function App() {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('semantic-director');
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [currentProjectId, setCurrentProjectId] = useState<string>(INITIAL_PROJECTS[0].id);

  const [isRecorderOpen, setIsRecorderOpen] = useState<boolean>(false);
  const [isExportOpen, setIsExportOpen] = useState<boolean>(false);

  const currentProject = projects.find((p) => p.id === currentProjectId) || projects[0];

  const handleUpdateProject = (updated: Project) => {
    setProjects((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
  };

  // Add recorded speech take from studio recorder
  const handleAddRecordedSegment = (text: string) => {
    const newClause: SemanticClause = {
      id: `c-recorded-${Date.now()}`,
      startTime: currentProject.duration,
      endTime: currentProject.duration + 10,
      text,
      context: 'Recorded speech segment',
      emotion: 'Enthusiastic',
      speed: 'Normal',
      visualOverlay: 'Key Term Callout',
      overlayDetails: 'Recorded speech callout card',
      brollPrompt: 'Relevant studio footage',
      cameraDirective: 'Smooth Slow Zoom In',
      effects: ['Highlight Ring'],
      active: true,
    };

    const updatedProject: Project = {
      ...currentProject,
      duration: currentProject.duration + 10,
      transcript: currentProject.transcript + ' ' + text,
      clauses: [...currentProject.clauses, newClause],
    };

    handleUpdateProject(updatedProject);
    setActiveTab('semantic-director');
  };

  // Add educational asset to timeline
  const handleAddAssetToTimeline = (asset: EducationAsset) => {
    const newItem = {
      id: `item-asset-${Date.now()}`,
      trackId: 'tr-semantic',
      startTime: 0,
      duration: 12,
      label: `🎨 ${asset.title}`,
      type: asset.type,
      content: asset.content,
    };

    const updatedProject: Project = {
      ...currentProject,
      items: [newItem, ...currentProject.items],
    };

    handleUpdateProject(updatedProject);
    setActiveTab('semantic-director');
  };

  // Apply effect to current timeline clause
  const handleApplyEffectToTimeline = (effectName: string, category: string) => {
    if (!currentProject.clauses.length) return;
    const updatedClauses = [...currentProject.clauses];
    const firstClause = updatedClauses[0];
    const currentFx = firstClause.effects || [];
    if (!currentFx.includes(effectName)) {
      updatedClauses[0] = {
        ...firstClause,
        effects: [...currentFx, effectName],
      };
      handleUpdateProject({ ...currentProject, clauses: updatedClauses });
    }
    setActiveTab('semantic-director');
  };

  // Add research item to timeline
  const handleAddResearchToTimeline = (item: ResearchItem) => {
    const newItem = {
      id: `item-res-${Date.now()}`,
      trackId: 'tr-semantic',
      startTime: 5,
      duration: 10,
      label: `🔍 Fact Card: ${item.query}`,
      type: 'research',
      content: item.fact,
    };

    handleUpdateProject({
      ...currentProject,
      items: [newItem, ...currentProject.items],
    });
    setActiveTab('semantic-director');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-950">
      {/* Enterprise Top Navigation & Module Bar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        currentProject={currentProject}
        projects={projects}
        onSelectProject={(p) => setCurrentProjectId(p.id)}
        onOpenRecorder={() => setIsRecorderOpen(true)}
        onExportVideo={() => setIsExportOpen(true)}
      />

      {/* Main Active Module Screen */}
      <main className="flex-1 flex flex-col">
        {activeTab === 'semantic-director' && (
          <SemanticDirectorStudio project={currentProject} onUpdateProject={handleUpdateProject} />
        )}

        {activeTab === 'education-director' && (
          <EducationDirectorPanel project={currentProject} onAddAssetToTimeline={handleAddAssetToTimeline} />
        )}

        {activeTab === 'dynamic-effects' && (
          <DynamicEffectsPanel project={currentProject} onApplyEffectToTimeline={handleApplyEffectToTimeline} />
        )}

        {activeTab === 'engagement-optimizer' && (
          <EngagementOptimizerPanel project={currentProject} onUpdateProject={handleUpdateProject} />
        )}

        {activeTab === 'research-engine' && (
          <ResearchEnginePanel project={currentProject} onAddResearchToTimeline={handleAddResearchToTimeline} />
        )}

        {activeTab === 'course-builder' && <CourseBuilderPanel project={currentProject} />}

        {activeTab === 'repurposer' && <RepurposingPanel project={currentProject} />}

        {activeTab === 'multi-language' && <MultiLanguageStudio project={currentProject} />}
      </main>

      {/* Studio Recorder & Teleprompter Modal */}
      <StudioRecorderModal
        isOpen={isRecorderOpen}
        onClose={() => setIsRecorderOpen(false)}
        currentProject={currentProject}
        onAddRecordedSegment={handleAddRecordedSegment}
      />

      {/* Master Video Render & Export Modal */}
      <ExportModal isOpen={isExportOpen} onClose={() => setIsExportOpen(false)} project={currentProject} />
    </div>
  );
}
