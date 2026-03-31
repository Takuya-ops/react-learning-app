import type { LessonContent } from '@/types/lesson';

const lesson: LessonContent = {
  meta: {
    id: 'jsx-basics',
    phaseId: 'phase1',
    title: 'JSXの基本',
    description: 'JSX構文、式の埋め込み、条件付きレンダリング',
    order: 2,
    type: 'tutorial',
    estimatedMinutes: 20,
    difficulty: 1,
  },
  markdown: `# JSXの基本 - HTMLっぽいけどJavaScript

## このレッスンで学ぶこと

- JSXとは何か
- JSXの中でJavaScriptの式を使う方法
- 条件付きレンダリング

## JSXとは？

JSX（JavaScript XML）は、JavaScriptの中にHTMLのような構文を書けるようにした**構文拡張**です。

\`\`\`jsx
// これがJSX！
const element = <h1>Hello, World!</h1>;
\`\`\`

> **ポイント**: JSXはHTMLではありません。JavaScriptに変換されるため、いくつかの違いがあります。

## HTMLとの違い

| HTML | JSX |
|------|-----|
| \`class="name"\` | \`className="name"\` |
| \`for="id"\` | \`htmlFor="id"\` |
| \`<br>\` | \`<br />\` |
| スタイルは文字列 | スタイルはオブジェクト |

## 式の埋め込み

JSXの中で **波括弧 \`{}\`** を使うと、JavaScriptの式を埋め込めます：

\`\`\`jsx
const name = "太郎";
const element = <h1>こんにちは、{name}さん！</h1>;
\`\`\`

計算や関数呼び出しもOK：

\`\`\`jsx
<p>合計: {price * quantity}円</p>
<p>大文字: {name.toUpperCase()}</p>
\`\`\`

## 条件付きレンダリング

特定の条件のときだけ表示したい場合：

**三項演算子を使う方法:**
\`\`\`jsx
{isLoggedIn ? <p>ようこそ！</p> : <p>ログインしてください</p>}
\`\`\`

**&&演算子を使う方法:**
\`\`\`jsx
{hasError && <p className="error">エラーが発生しました</p>}
\`\`\`

## 演習：プロフィールカードを作ろう

変数を活用して、プロフィールカードを完成させてください。

- \`name\`, \`age\`, \`hobby\` の変数をJSXに埋め込みましょう
- 年齢が20歳以上なら「成人」、未満なら「未成年」と表示しましょう
`,
  initialCode: {
    '/App.js': `export default function App() {
  const name = "田中太郎";
  const age = 25;
  const hobby = "プログラミング";

  return (
    <div style={{ padding: "20px", maxWidth: "300px", margin: "0 auto", border: "1px solid #ddd", borderRadius: "8px" }}>
      <h2>プロフィールカード</h2>
      {/* ここに名前を表示 */}

      {/* ここに年齢を表示 */}

      {/* ここに趣味を表示 */}

      {/* 20歳以上なら「成人」、未満なら「未成年」と表示 */}

    </div>
  );
}`,
  },
  solutionCode: {
    '/App.js': `export default function App() {
  const name = "田中太郎";
  const age = 25;
  const hobby = "プログラミング";

  return (
    <div style={{ padding: "20px", maxWidth: "300px", margin: "0 auto", border: "1px solid #ddd", borderRadius: "8px" }}>
      <h2>プロフィールカード</h2>
      <p>名前: {name}</p>
      <p>年齢: {age}歳</p>
      <p>趣味: {hobby}</p>
      <p>{age >= 20 ? "✅ 成人" : "🔶 未成年"}</p>
    </div>
  );
}`,
  },
  hints: [
    'JSXの中で変数を表示するには、波括弧{}を使います。例：{name}',
    '<p>名前: {name}</p> のように書きます。年齢や趣味も同じパターンです。',
    '条件分岐は三項演算子を使います: {age >= 20 ? "成人" : "未成年"}',
  ],
};

export default lesson;
