import Link from "next/link"
import { ArrowRight, Sparkles } from "lucide-react";

export default function Hero(){
    return (
        <section className="relative overflow-hidden px-6 py-24 md:py-32">

            {/* Background glow */}
            <div
                className="pointer-events-none absolute left-1/2 top-10 h-72 w-72
                -translate-x-1/2 rounded-full bg-indigo-600/20 blur-3xl"
            />

            {/* Hero Content */}
            <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">

                {/* Badge */}
                <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-2 text-sm text-indigo-300">
                    <Sparkles size={16} />
                    Your coding space, reimagined
                </div>

                {/* Heading */}
                <h1 className="text-5xl font-bold tracking-tight">
                    Code. Create. 
                    <span className="block bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                        Experiment.
                    </span>
                </h1>

                {/* Description */}
                <p className="mt-6 max-w-2xl text-base leading-relaxed text-gray-400 sm:text-lg">
                    A modern online coding playground where ideas turn into code.
                    Write, explore, and build without boundaries.
                </p>

                {/* CTA */}
                <Link
                    href="/editor"
                    className="mt-10 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-7 py-3.5 font-medium text-white transition-all duration-200 hover:bg-indigo-500 hover:shadow-lg hover:shadow-indigo-500/20"
                    >
                    Start Coding
                    <ArrowRight size={18} />
                </Link>

            </div>
        </section>
    )
}