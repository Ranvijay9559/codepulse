
import { Terminal, Trash2 } from "lucide-react";

interface OutputPanelProps{
  output: string;
  onClear: () => void;
}

export default function OutputPanel({
  output,
  onClear
}: OutputPanelProps) {
  return (
    <div className="h-full min-h-0 overflow-hidden rounded-xl border border-gray-800">

      {/* Console Header */}
      <div className="flex items-center justify-between border-b border-gray-800 bg-[#111827] px-4 py-3">

        <div className="flex items-center gap-2">
          <Terminal size={18} className="text-indigo-400" />
          <h2 className="text-sm font-semibold text-white">
            Console
          </h2>
        </div>

        <button
          type="button"
          onClick={onClear}
          className="flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-white"
        >
          <Trash2 size={15} />
          Clear
        </button>

      </div>

      {/* Console Output */}
      <div className="min-h-[140px] bg-[#080B16] p-4 font-mono text-sm">

        <pre className="whitespace-pre-wrap break-words text-gray-300">
          {output || "Output will appear here..."}
        </pre>

        <div className="mt-3 flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-indigo-500" />
          <span className="text-xs text-gray-500">
            Waiting for execution
          </span>
        </div>

      </div>

    </div>
  );
}
