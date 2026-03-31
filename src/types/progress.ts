export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  condition: string;
}

export interface StreakData {
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string;
}

export interface UserProgress {
  completedLessons: string[];
  streak: StreakData;
  badges: string[];
  totalTimeMinutes: number;
  activeDates: string[];
}
