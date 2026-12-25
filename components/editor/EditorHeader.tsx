"use client"
import {
  Code2,
  Play,
  RotateCcw,
} from "lucide-react";

interface EditorHeaderProps {
  language: string;
  onLanguageChange: (language: string) => void;
  onReset: () => void;
  onRun: () => void;
}

export default function EditorHeader({
    language,
    onLanguageChange,
    onReset,
    onRun
  }: EditorHeaderProps) {
  return (
    <nav className="flex items-center justify-between border-b border-gray-800 bg-[#0B1020] px-6 py-4 md:px-8">

      {/* Logo */}
      <div className="flex items-center gap-2">
        <Code2 className="text-indigo-400" size={26} />

        <h1 className="text-lg font-semibold text-white">
          CodePulse
        </h1>
      </div>

      {/* Editor Controls */}
      <div className="flex items-center gap-3">

        {/* Language Selector */}
        <select
          value={language}
          onChange={(event) => onLanguageChange(event.target.value)}
          className="rounded-lg border border-gray-700 bg-[#111827] px-3 py-2 text-sm text-gray-300 outline-none focus:border-indigo-500"
        >
          <option value="javascript">JavaScript</option>
          <option value="typescript">TypeScript</option>
          <option value="python">Python</option>
          <option value="html">HTML</option>
          <option value="css">CSS</option>
          <option value="json">JSON</option>
        </select>

        {/* Reset Button */}
        <button
          type="button"
          onClick={onReset}
          className="flex items-center gap-2 rounded-lg border border-gray-700 px-4 py-2 text-sm font-medium text-gray-300 transition-colors hover:bg-gray-800 hover:text-white"
        >
          <RotateCcw size={16} />
          Reset
        </button>

        {/* Run Button */}
        <button
          type="button"
          onClick={onRun}
          className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-500"
        >
          <Play size={16} />
          Run
        </button>

      </div>
    </nav>
  );
}
