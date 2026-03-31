import type { LessonContent } from '@/types/lesson';
import environmentSetup from './phase1/environment-setup';
import jsxBasics from './phase1/jsx-basics';
import componentsAndProps from './phase1/components-and-props';

const lessons: Record<string, LessonContent> = {
  'environment-setup': environmentSetup,
  'jsx-basics': jsxBasics,
  'components-and-props': componentsAndProps,
};

export function getLessonContent(lessonId: string): LessonContent | undefined {
  return lessons[lessonId];
}

export function hasLessonContent(lessonId: string): boolean {
  return lessonId in lessons;
}

export default lessons;
