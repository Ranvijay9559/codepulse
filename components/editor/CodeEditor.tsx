
"use client";

import Editor from "@monaco-editor/react";

export default function CodeEditor() {
  return (
    <div className="h-full w-full overflow-hidden rounded-xl border border-gray-800">
      <Editor
        height="100%"
        width="100%"
        defaultLanguage="typescript"
        theme="vs-dark"
        defaultValue={`function greet(name: string) {
  return "Hello, " + name + "!";
}

console.log(greet("CodePulse"));`}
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
