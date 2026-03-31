import {
  SandpackProvider,
  SandpackLayout,
  SandpackCodeEditor,
  SandpackPreview,
} from '@codesandbox/sandpack-react';

interface CodeEditorProps {
  files: Record<string, string>;
  showPreview?: boolean;
}

export function CodeEditor({ files, showPreview = true }: CodeEditorProps) {
  const height = showPreview ? '350px' : '500px';

  return (
    <SandpackProvider template="react" files={files} theme="light">
      <SandpackLayout>
        <SandpackCodeEditor
          showLineNumbers
          showInlineErrors
          wrapContent
          style={{ minHeight: height }}
        />
        {showPreview && (
          <SandpackPreview
            showRefreshButton
            style={{ minHeight: height }}
          />
        )}
      </SandpackLayout>
    </SandpackProvider>
  );
}
