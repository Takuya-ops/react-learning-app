import type { LessonContent } from '@/types/lesson';

const lesson: LessonContent = {
  meta: {
    id: 'environment-setup',
    phaseId: 'phase1',
    title: '環境構築',
    description: 'Node.js, npm, Viteを使ったReact開発環境のセットアップ',
    order: 1,
    type: 'tutorial',
    estimatedMinutes: 15,
    difficulty: 1,
  },
  markdown: `# 環境構築 - Reactを動かす準備をしよう

## このレッスンで学ぶこと

- Reactプロジェクトの作り方
- Viteとは何か
- プロジェクトの基本構成

## Reactプロジェクトを作るには？

Reactでアプリを開発するには、まず**開発環境**を用意する必要があります。
現在、最も人気のある方法は **Vite（ヴィート）** というビルドツールを使うことです。

> **Viteとは？** フランス語で「素早い」を意味する、モダンなフロントエンド開発ツールです。
> 従来のツール（Create React App等）より圧倒的に高速に動作します。

## プロジェクトの作成コマンド

ターミナルで以下のコマンドを実行すると、新しいReactプロジェクトが作成されます：

\`\`\`bash
npm create vite@latest my-app -- --template react
cd my-app
npm install
npm run dev
\`\`\`

## プロジェクト構成

作成されたプロジェクトには以下のファイルがあります：

- \`index.html\` — アプリのエントリーポイント（HTMLファイル）
- \`src/main.jsx\` — Reactアプリの起動ファイル
- \`src/App.jsx\` — メインのコンポーネント
- \`package.json\` — プロジェクトの設定と依存パッケージの管理
- \`vite.config.js\` — Viteの設定ファイル

## 演習：Hello Worldを表示しよう

右のエディタで、\`App\`コンポーネントを編集して**「Hello, React!」**と表示させてみましょう。

### ポイント
- \`return\` の中にJSXを書きます
- JSXはHTMLに似た構文で、UIを記述します
- まずは \`<h1>\` タグを使ってテキストを表示してみましょう
`,
  initialCode: {
    '/App.js': `export default function App() {
  // ここを編集して「Hello, React!」と表示させましょう
  return (
    <div>

    </div>
  );
}`,
  },
  solutionCode: {
    '/App.js': `export default function App() {
  return (
    <div>
      <h1>Hello, React!</h1>
      <p>Reactの世界へようこそ！</p>
    </div>
  );
}`,
  },
  hints: [
    'HTMLの<h1>タグを思い出してください。JSXでもほぼ同じように書けます。',
    '<div>の中に<h1>Hello, React!</h1>と書いてみましょう。',
    '模範解答: return文の中のdivの中に、<h1>Hello, React!</h1>を追加します。',
  ],
};

export default lesson;
