import type { LessonContent } from '@/types/lesson';

const lesson: LessonContent = {
  meta: {
    id: 'components-and-props',
    phaseId: 'phase1',
    title: 'コンポーネントとProps',
    description: '関数コンポーネント、props、childrenの使い方',
    order: 3,
    type: 'tutorial',
    estimatedMinutes: 20,
    difficulty: 1,
  },
  markdown: `# コンポーネントとProps - UIの部品化

## このレッスンで学ぶこと

- コンポーネントとは何か
- Propsを使ったデータの受け渡し
- childrenの使い方

## コンポーネントとは？

コンポーネントは、UIを**再利用可能な部品**に分割したものです。
レゴブロックのように、小さな部品を組み合わせてアプリ全体を構築します。

\`\`\`jsx
// これがコンポーネント！（関数コンポーネント）
function Greeting() {
  return <h1>こんにちは！</h1>;
}
\`\`\`

> **ルール**: コンポーネント名は必ず**大文字で始める**必要があります。
> 小文字だとHTMLタグと解釈されてしまいます。

## Propsとは？

Props（プロパティの略）は、コンポーネントに**外からデータを渡す**仕組みです。
関数の引数のようなものだと考えてください。

\`\`\`jsx
// propsを受け取るコンポーネント
function Greeting({ name }) {
  return <h1>こんにちは、{name}さん！</h1>;
}

// 使う側
function App() {
  return (
    <div>
      <Greeting name="太郎" />
      <Greeting name="花子" />
    </div>
  );
}
\`\`\`

## 複数のPropsを渡す

\`\`\`jsx
function UserCard({ name, age, role }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>{age}歳 / {role}</p>
    </div>
  );
}

<UserCard name="太郎" age={25} role="エンジニア" />
\`\`\`

> **注意**: 文字列以外の値（数値、真偽値、変数）は \`{}\` で囲みます。

## children - 子要素を渡す

コンポーネントで囲んだ中身は、\`children\` として受け取れます。

\`\`\`jsx
function Card({ children, title }) {
  return (
    <div style={{ border: "1px solid #ddd", padding: "16px", borderRadius: "8px" }}>
      <h3>{title}</h3>
      {children}
    </div>
  );
}

// 使う側
<Card title="お知らせ">
  <p>新機能がリリースされました！</p>
</Card>
\`\`\`

## 演習：ボタンコンポーネントを作ろう

\`Button\` コンポーネントを作って、以下を実現してください：

1. \`label\` propsで表示テキストを受け取る
2. \`color\` propsでボタンの背景色を変える
3. クリックしたらalertで「{label}がクリックされました」と表示
`,
  initialCode: {
    '/App.js': `// Button コンポーネントを作成してください
function Button({ label, color }) {
  // ここを実装してください
}

export default function App() {
  return (
    <div style={{ display: "flex", gap: "8px", padding: "20px" }}>
      {/* Button コンポーネントを使ってください */}

    </div>
  );
}`,
  },
  solutionCode: {
    '/App.js': `function Button({ label, color }) {
  const handleClick = () => {
    alert(label + "がクリックされました");
  };

  return (
    <button
      onClick={handleClick}
      style={{
        backgroundColor: color,
        color: "white",
        border: "none",
        padding: "10px 20px",
        borderRadius: "6px",
        cursor: "pointer",
        fontSize: "16px",
      }}
    >
      {label}
    </button>
  );
}

export default function App() {
  return (
    <div style={{ display: "flex", gap: "8px", padding: "20px" }}>
      <Button label="保存" color="#3b82f6" />
      <Button label="削除" color="#ef4444" />
      <Button label="編集" color="#22c55e" />
    </div>
  );
}`,
  },
  hints: [
    'Buttonコンポーネントは<button>タグを返す関数です。propsでlabelとcolorを受け取ります。',
    'onClickイベントでalert()を呼びます。style属性でbackgroundColor: colorを指定します。',
    'App内では <Button label="保存" color="#3b82f6" /> のように使います。複数のButtonを並べてみましょう。',
  ],
};

export default lesson;
