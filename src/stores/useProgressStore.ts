import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { UserProgress } from '@/types/progress';
import { phases } from '@/data/phases';

interface ProgressState {
  progress: UserProgress;
  completeLesson: (lessonId: string) => void;
  updateStreak: () => void;
  awardBadge: (badgeId: string) => void;
  getPhaseCompletion: (phaseId: string) => number;
  getOverallCompletion: () => number;
  isLessonCompleted: (lessonId: string) => boolean;
  getNextLesson: () => string | undefined;
  resetProgress: () => void;
}

const initialProgress: UserProgress = {
  completedLessons: [],
  streak: {
    currentStreak: 0,
    longestStreak: 0,
    lastActiveDate: '',
  },
  badges: [],
  totalTimeMinutes: 0,
  activeDates: [],
};

function getToday(): string {
  return new Date().toISOString().split('T')[0];
}

function getDaysBetween(date1: string, date2: string): number {
  const d1 = new Date(date1);
  const d2 = new Date(date2);
  return Math.floor((d2.getTime() - d1.getTime()) / (1000 * 60 * 60 * 24));
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      progress: initialProgress,

      completeLesson: (lessonId: string) => {
        const state = get();
        if (state.progress.completedLessons.includes(lessonId)) return;

        set((s) => ({
          progress: {
            ...s.progress,
            completedLessons: [...s.progress.completedLessons, lessonId],
          },
        }));

        state.updateStreak();
        checkAndAwardBadges(get, set);
      },

      updateStreak: () => {
        const today = getToday();
        set((s) => {
          const { streak, activeDates } = s.progress;
          if (activeDates.includes(today)) return s;

          const newActiveDates = [...activeDates, today];
          let newCurrentStreak = 1;

          if (streak.lastActiveDate) {
            const daysDiff = getDaysBetween(streak.lastActiveDate, today);
            if (daysDiff === 1) {
              newCurrentStreak = streak.currentStreak + 1;
            } else if (daysDiff === 0) {
              newCurrentStreak = streak.currentStreak;
            }
          }

          const newLongestStreak = Math.max(streak.longestStreak, newCurrentStreak);

          return {
            progress: {
              ...s.progress,
              activeDates: newActiveDates,
              streak: {
                currentStreak: newCurrentStreak,
                longestStreak: newLongestStreak,
                lastActiveDate: today,
              },
            },
          };
        });
      },

      awardBadge: (badgeId: string) => {
        set((s) => {
          if (s.progress.badges.includes(badgeId)) return s;
          return {
            progress: {
              ...s.progress,
              badges: [...s.progress.badges, badgeId],
            },
          };
        });
      },

      getPhaseCompletion: (phaseId: string) => {
        const phase = phases.find((p) => p.id === phaseId);
        if (!phase) return 0;
        const completed = get().progress.completedLessons;
        const phaseCompleted = phase.lessons.filter((l) =>
          completed.includes(l.id)
        ).length;
        return Math.round((phaseCompleted / phase.lessons.length) * 100);
      },

      getOverallCompletion: () => {
        const allLessons = phases.flatMap((p) => p.lessons);
        const completed = get().progress.completedLessons;
        return Math.round((completed.length / allLessons.length) * 100);
      },

      isLessonCompleted: (lessonId: string) => {
        return get().progress.completedLessons.includes(lessonId);
      },

      getNextLesson: () => {
        const completed = get().progress.completedLessons;
        const allLessons = phases.flatMap((p) => p.lessons);
        const next = allLessons.find((l) => !completed.includes(l.id));
        return next?.id;
      },

      resetProgress: () => {
        set({ progress: initialProgress });
      },
    }),
    {
      name: 'react-learning-progress',
    }
  )
);

function checkAndAwardBadges(
  get: () => ProgressState,
  set: (fn: (s: ProgressState) => Partial<ProgressState>) => void
) {
  const state = get();
  const { completedLessons, streak } = state.progress;

  if (completedLessons.length >= 1) {
    state.awardBadge('first-lesson');
  }

  const phase1 = phases.find((p) => p.id === 'phase1');
  if (phase1 && phase1.lessons.every((l) => completedLessons.includes(l.id))) {
    state.awardBadge('phase1-complete');
  }

  if (completedLessons.includes('todo-app')) {
    state.awardBadge('first-app');
  }

  const phase2 = phases.find((p) => p.id === 'phase2');
  if (phase2 && phase2.lessons.every((l) => completedLessons.includes(l.id))) {
    state.awardBadge('all-phase2');
  }

  if (streak.currentStreak >= 3) {
    state.awardBadge('streak-3');
  }
  if (streak.currentStreak >= 7) {
    state.awardBadge('streak-7');
  }

  void set;
}
