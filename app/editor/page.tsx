
import CodeEditor from "@/components/editor/CodeEditor";
import EditorHeader from "@/components/editor/EditorHeader";
import OutputPanel from "@/components/editor/OutputPanel";

export default function Editor() {
  return (
    <main className="flex h-screen flex-col overflow-hidden bg-[#080B16] text-white">

      <EditorHeader />

      <section className="flex min-h-0 flex-1 p-4 md:p-6">
        <div className="mx-auto grid min-h-0 w-full max-w-[1600px] flex-1 grid-cols-1 gap-4 lg:grid-cols-[2fr_1fr]">

          <div className="h-full min-h-0 min-w-0">
            <CodeEditor />
          </div>

          <div className="h-full min-h-0 min-w-0">
            <OutputPanel />
          </div>

        </div>
      </section>

    </main>
  );
}
