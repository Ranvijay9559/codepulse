import { Code2 } from "lucide-react"

export default function Navbar(){
    return (
        <nav className="flex items-center justify-between px-8 py-4">
            <div className="flex items-center gap-2">
                <Code2 className="text-indigo-500" />
                <h1 className="text-xl font-bold">CodePulse</h1>
            </div>
            <div className="flex items-center gap-6">
                <a href="#features" className="text-gray-400 hover:text-white">
                    Features
                </a>
                <a href="#about" className="text-gray-400 hover:text-white">
                    About
                </a>
                <a href="#code" className="bg-indigo-600 rounded-lg px-4 py-2">
                    Start Coding
                </a>
            </div>
        </nav>
    )
}