export type WorkspaceTab =
  | 'semantic-director'
  | 'education-director'
  | 'dynamic-effects'
  | 'engagement-optimizer'
  | 'research-engine'
  | 'course-builder'
  | 'repurposer'
  | 'multi-language'
  | 'media-vault';

export type DisciplineType =
  | 'Geography & Climate'
  | 'Mathematics & Calculus'
  | 'Physics & Quantum'
  | 'Chemistry & Biology'
  | 'Medicine & Anatomy'
  | 'Programming & Software Architecture'
  | 'History & Timelines'
  | 'Economics & Finance'
  | 'Engineering & Architecture';

export interface SemanticClause {
  id: string;
  startTime: number; // in seconds
  endTime: number;
  text: string;
  context: string;
  emotion: 'Enthusiastic' | 'Explanatory' | 'Serious' | 'Dramatic' | 'Curious';
  speed: 'Normal' | 'Fast' | 'Slow';
  visualOverlay:
    | 'Animated Map'
    | 'Math Formula'
    | 'Code Snippet'
    | 'Satellite View'
    | 'Infographic Chart'
    | 'Key Term Callout'
    | '3D Organ'
    | 'Timeline Node'
    | 'Molecule Model'
    | 'Circuit Diagram';
  overlayDetails: string;
  brollPrompt: string;
  cameraDirective: string;
  effects: string[];
  active: boolean;
}

export interface TimelineTrack {
  id: string;
  name: string;
  type: 'video' | 'audio' | 'overlay' | 'subtitle' | 'sfx' | 'broll';
  locked: boolean;
  hidden: boolean;
  color: string;
}

export interface TimelineItem {
  id: string;
  trackId: string;
  startTime: number; // in seconds
  duration: number; // in seconds
  label: string;
  type: string;
  content: string;
  color?: string;
  iconName?: string;
}

export interface Project {
  id: string;
  title: string;
  discipline: DisciplineType;
  duration: number; // in seconds
  createdAt: string;
  transcript: string;
  clauses: SemanticClause[];
  tracks: TimelineTrack[];
  items: TimelineItem[];
  engagementScore: number;
  language: string;
  videoUrl?: string;
}

export interface EducationAsset {
  id: string;
  subject: DisciplineType;
  title: string;
  type: 'svg' | 'code' | 'formula' | 'chart' | 'anatomy' | 'map';
  content: string;
  explanation: string;
  keyTakeaways: string[];
}

export interface EngagementAudit {
  overallScore: number;
  retentionPacing: 'Optimal' | 'Needs Acceleration' | 'Monotonous';
  boringSections: { timestamp: string; reason: string; recommendedFix: string }[];
  audioQualityTip: string;
  lightingTip: string;
  framingTip: string;
  suggestedBrollCount: number;
  suggestedSoundEffects: string[];
}

export interface ResearchItem {
  id: string;
  query: string;
  fact: string;
  category: 'Scientific' | 'Statistic' | 'History' | 'Definition' | '3D Model';
  sourceUrl?: string;
  visualPreview?: string;
}

export interface CourseModule {
  moduleTitle: string;
  lessons: {
    title: string;
    duration: string;
    summary: string;
    keyConcepts: string[];
  }[];
}

export interface CourseSlide {
  slideNumber: number;
  title: string;
  bulletPoints: string[];
  speakerNotes: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface CoursePackage {
  courseTitle: string;
  description: string;
  targetAudience: string;
  modules: CourseModule[];
  slides: CourseSlide[];
  handbookOutline: string;
  quiz: QuizQuestion[];
  marketing: {
    landingPageHeadline: string;
    emailAnnouncement: string;
    blogArticle: string;
  };
}

export interface RepurposedContent {
  youtubeShorts: {
    title: string;
    script: string;
    hook: string;
  };
  linkedInPost: string;
  twitterThread: string[];
  blogArticle: string;
  newsletterEmail: string;
  podcastShowNotes: string;
}

export interface TranslationSubtitle {
  id: number;
  start: string;
  end: string;
  text: string;
}

export interface LanguageTranslation {
  targetLanguage: string;
  translatedTranscript: string;
  subtitles: TranslationSubtitle[];
  lipSyncNotes: string;
}
