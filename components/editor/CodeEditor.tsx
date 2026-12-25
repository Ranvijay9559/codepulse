
"use client";

import Editor from "@monaco-editor/react";

interface CodeEditorProps {
  language: string,
  code: string,
  onCodeChange: (code: string) => void
}

export default function CodeEditor({
  language,
  code,
  onCodeChange
}: CodeEditorProps) {
  return (
    <div className="h-full w-full overflow-hidden rounded-xl border border-gray-800">
      <Editor
        height="100%"
        width="100%"
        language={language}
        theme="vs-dark"
        value={code}
        onChange={(value) => {
          onCodeChange(value ?? "");
        }}
        options={{
          fontSize: 14,
          minimap: { enabled: false },
          padding: { top: 16 },
          lineNumbers: "on",
          roundedSelection: false,
          scrollBeyondLastLine: false,
          automaticLayout: true,
          tabSize: 2,
          wordWrap: "on",
        }}
      />
    </div>
  );
}
