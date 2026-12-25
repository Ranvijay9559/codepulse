"use client"
import { useState } from "react";
import ts from "typescript";
import CodeEditor from "@/components/editor/CodeEditor";
import EditorHeader from "@/components/editor/EditorHeader";
import OutputPanel from "@/components/editor/OutputPanel";

export default function Editor() {
  const [language, setLanguage] = useState("javascript")
  const [code, setCode] = useState(`function greet(name) {
    return "Hello, " + name + "!";
  }

  console.log(greet("CodePulse"));`)
  const [output, setOutput] = useState("");

  const initialCode = `function greet(name) {
    return "Hello, " + name + "!";
  }

  console.log(greet("CodePulse"));`;

  const handleReset = () => {
    setCode(initialCode);
  };

  const handleRun = () => {
    try {
      const logs: string[] = [];
      const customConsole = {
        log: (...args: unknown[]) => {
          logs.push(args.map(String).join(" "));
        },
      };
      let executableCode = code;
      if (language === "typescript") {
        executableCode = ts.transpile(
          code,
          {
            target: ts.ScriptTarget.ES2020,
          }
        );
      }

      new Function("console", executableCode)(customConsole);

      setOutput(logs.join("\n") || "Code executed successfully.");
    } catch(error){
      setOutput(
        error instanceof Error ? error.message : "An unknown error encountered."
      )
    }
  }

  const handleClear = () => {
    setOutput("");
  }

  return (
    <main className="flex h-screen flex-col overflow-hidden bg-[#080B16] text-white">

      <EditorHeader
        language={language}
        onLanguageChange = {setLanguage}
        onReset = {handleReset}
        onRun = {handleRun}
      />

      <section className="flex min-h-0 flex-1 p-4 md:p-6">
        <div className="mx-auto grid min-h-0 w-full max-w-[1600px] flex-1 grid-cols-1 gap-4 lg:grid-cols-[2fr_1fr]">

          <div className="h-full min-h-0 min-w-0">
            <CodeEditor
              language={language}
              code={code}
              onCodeChange={setCode}
            />
          </div>

          <div className="h-full min-h-0 min-w-0">
            <OutputPanel 
              output={output}
              onClear={handleClear}
            />
          </div>

        </div>
      </section>

    </main>
  );
}
