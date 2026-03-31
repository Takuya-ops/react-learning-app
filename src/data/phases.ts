import type { Phase } from '@/types/lesson';

export const phases: Phase[] = [
  {
    id: 'phase1',
    title: 'React基礎文法',
    description: '座学とミニ演習でReactの基本を身につける',
    icon: '📖',
    lessons: [
      {
        id: 'environment-setup',
        phaseId: 'phase1',
        title: '環境構築',
        description: 'Node.js, npm, Viteを使ったReact開発環境のセットアップ',
        order: 1,
        type: 'tutorial',
        estimatedMinutes: 15,
        difficulty: 1,
      },
      {
        id: 'jsx-basics',
        phaseId: 'phase1',
        title: 'JSXの基本',
        description: 'JSX構文、式の埋め込み、条件付きレンダリング',
        order: 2,
        type: 'tutorial',
        estimatedMinutes: 20,
        difficulty: 1,
      },
      {
        id: 'components-and-props',
        phaseId: 'phase1',
        title: 'コンポーネントとProps',
        description: '関数コンポーネント、props、childrenの使い方',
        order: 3,
        type: 'tutorial',
        estimatedMinutes: 20,
        difficulty: 1,
      },
      {
        id: 'event-handling',
        phaseId: 'phase1',
        title: 'イベント処理',
        description: 'onClick, onChange, フォームイベントの処理',
        order: 4,
        type: 'tutorial',
        estimatedMinutes: 15,
        difficulty: 1,
      },
      {
        id: 'use-state',
        phaseId: 'phase1',
        title: 'useState',
        description: '状態管理の基本、更新の仕組み、不変性',
        order: 5,
        type: 'tutorial',
        estimatedMinutes: 20,
        difficulty: 2,
      },
      {
        id: 'use-effect',
        phaseId: 'phase1',
        title: 'useEffect',
        description: '副作用、クリーンアップ、依存配列',
        order: 6,
        type: 'tutorial',
        estimatedMinutes: 20,
        difficulty: 2,
      },
      {
        id: 'conditional-and-list',
        phaseId: 'phase1',
        title: '条件分岐とリスト描画',
        description: '三項演算子、&&、map、keyの使い方',
        order: 7,
        type: 'tutorial',
        estimatedMinutes: 15,
        difficulty: 1,
      },
      {
        id: 'forms',
        phaseId: 'phase1',
        title: 'フォーム',
        description: '制御・非制御コンポーネント、バリデーション',
        order: 8,
        type: 'tutorial',
        estimatedMinutes: 20,
        difficulty: 2,
      },
      {
        id: 'styling',
        phaseId: 'phase1',
        title: 'スタイリング',
        description: 'CSS Modules、Tailwind CSS、styled-components',
        order: 9,
        type: 'tutorial',
        estimatedMinutes: 15,
        difficulty: 1,
      },
      {
        id: 'custom-hooks',
        phaseId: 'phase1',
        title: 'カスタムフック',
        description: 'ロジックの再利用、useLocalStorage等の自作',
        order: 10,
        type: 'tutorial',
        estimatedMinutes: 20,
        difficulty: 2,
      },
    ],
  },
  {
    id: 'phase2',
    title: '実践アプリ開発',
    description: '段階的に難易度が上がる3つのアプリを作る',
    icon: '🛠️',
    lessons: [
      {
        id: 'todo-app',
        phaseId: 'phase2',
        title: 'Todoアプリ',
        description: 'CRUD操作とローカルストレージ連携の総復習',
        order: 1,
        type: 'practice',
        estimatedMinutes: 60,
        difficulty: 1,
      },
      {
        id: 'weather-app',
        phaseId: 'phase2',
        title: '天気予報アプリ',
        description: '外部API連携とデータフェッチの実践',
        order: 2,
        type: 'practice',
        estimatedMinutes: 90,
        difficulty: 2,
      },
      {
        id: 'chat-app',
        phaseId: 'phase2',
        title: 'チャットアプリ風UI',
        description: '状態管理の高度化とコンポーネント設計力の総仕上げ',
        order: 3,
        type: 'practice',
        estimatedMinutes: 120,
        difficulty: 3,
      },
    ],
  },
  {
    id: 'phase3',
    title: '応用トピック',
    description: '実務で使う発展的な技術を学ぶ',
    icon: '🎓',
    lessons: [
      {
        id: 'react-router',
        phaseId: 'phase3',
        title: 'React Router',
        description: 'ページ遷移、動的ルーティング、ネストルート',
        order: 1,
        type: 'tutorial',
        estimatedMinutes: 25,
        difficulty: 2,
      },
      {
        id: 'state-management-libs',
        phaseId: 'phase3',
        title: '状態管理ライブラリ',
        description: 'Zustand, Jotai の使い方',
        order: 2,
        type: 'tutorial',
        estimatedMinutes: 25,
        difficulty: 2,
      },
      {
        id: 'typescript-react',
        phaseId: 'phase3',
        title: 'TypeScript + React',
        description: '型定義、Props型、ジェネリクス',
        order: 3,
        type: 'tutorial',
        estimatedMinutes: 30,
        difficulty: 3,
      },
      {
        id: 'testing',
        phaseId: 'phase3',
        title: 'テスト',
        description: 'Vitest, React Testing Library',
        order: 4,
        type: 'tutorial',
        estimatedMinutes: 30,
        difficulty: 3,
      },
      {
        id: 'deploy',
        phaseId: 'phase3',
        title: 'デプロイ',
        description: 'Vercel, Netlify へのデプロイ手順',
        order: 5,
        type: 'tutorial',
        estimatedMinutes: 15,
        difficulty: 1,
      },
    ],
  },
];

export function getAllLessons() {
  return phases.flatMap((phase) => phase.lessons);
}

export function getLessonById(lessonId: string) {
  for (const phase of phases) {
    const lesson = phase.lessons.find((l) => l.id === lessonId);
    if (lesson) return lesson;
  }
  return undefined;
}

export function getPhaseByLessonId(lessonId: string) {
  return phases.find((phase) => phase.lessons.some((l) => l.id === lessonId));
}

export function getAdjacentLessons(lessonId: string) {
  const all = getAllLessons();
  const index = all.findIndex((l) => l.id === lessonId);
  return {
    prev: index > 0 ? all[index - 1] : undefined,
    next: index < all.length - 1 ? all[index + 1] : undefined,
  };
}
