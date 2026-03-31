export interface Phase {
  id: string;
  title: string;
  description: string;
  icon: string;
  lessons: LessonMeta[];
}

export interface LessonMeta {
  id: string;
  phaseId: string;
  title: string;
  description: string;
  order: number;
  type: 'tutorial' | 'practice';
  estimatedMinutes: number;
  difficulty: 1 | 2 | 3;
}

export interface LessonContent {
  meta: LessonMeta;
  markdown: string;
  initialCode: Record<string, string>;
  solutionCode: Record<string, string>;
  hints: string[];
}

export interface PracticeStep {
  id: string;
  title: string;
  description: string;
  hints: string[];
}

export interface Requirement {
  id: string;
  title: string;
  description: string;
}

export interface PracticeContent {
  meta: LessonMeta;
  markdown: string;
  requirements: Requirement[];
  steps: PracticeStep[];
  initialCode: Record<string, string>;
  solutionCode: Record<string, string>;
}
