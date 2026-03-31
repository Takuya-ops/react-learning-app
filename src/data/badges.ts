import type { Badge } from '@/types/progress';

export const badges: Badge[] = [
  {
    id: 'first-lesson',
    title: 'はじめの一歩',
    description: '最初のレッスンを完了した',
    icon: '🎯',
    condition: '最初のレッスンを完了',
  },
  {
    id: 'phase1-complete',
    title: 'React基礎マスター',
    description: 'Phase 1のすべてのレッスンを完了した',
    icon: '🏆',
    condition: 'Phase 1を全て完了',
  },
  {
    id: 'first-app',
    title: 'アプリビルダー',
    description: '最初の実践アプリを完成させた',
    icon: '🚀',
    condition: '実践アプリ1つ目を完了',
  },
  {
    id: 'streak-3',
    title: '3日連続',
    description: '3日連続で学習した',
    icon: '🔥',
    condition: '3日連続学習',
  },
  {
    id: 'streak-7',
    title: '1週間継続',
    description: '7日連続で学習した',
    icon: '⚡',
    condition: '7日連続学習',
  },
  {
    id: 'all-phase2',
    title: 'フルスタック入門',
    description: 'Phase 2のすべてのアプリを完成させた',
    icon: '💎',
    condition: 'Phase 2を全て完了',
  },
];
