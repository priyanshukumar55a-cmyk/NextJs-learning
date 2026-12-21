"use-client"
import Link from "next/link";
import { Home, ArrowLeft, SearchX } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-950 px-6">
      {/* Background Effects */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px]" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px]" />

      {/* Content */}
      <div className="relative z-10 max-w-xl w-full text-center">
        {/* Icon */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center justify-center w-20 h-20 rounded-2xl bg-slate-800/80 border border-slate-700 shadow-xl">
            <SearchX className="w-10 h-10 text-blue-400" />
          </div>
        </div>

        {/* 404 */}
        <h1 className="text-8xl sm:text-9xl font-extrabold tracking-tight bg-linear-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
          404
        </h1>

        <h2 className="mt-6 text-2xl sm:text-3xl font-bold text-white">
          Oops! Page Not Found
        </h2>

        <p className="mt-4 text-slate-400 text-base sm:text-lg leading-relaxed">
          The page you're looking for doesn't exist, might have been moved, or
          is temporarily unavailable.
        </p>

        {/* Buttons */}
        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-all duration-300 shadow-lg shadow-blue-600/20 hover:shadow-blue-500/30 hover:-translate-y-1"
          >
            <Home size={18} />
            Back to Home
          </Link>

                  <button
            // onClick={() => window.history.back()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl border border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white font-semibold transition-all duration-300"
          >
            <ArrowLeft size={18} />
            Go Back
          </button>
        </div>

        {/* Footer */}
        <p className="mt-16 text-sm text-slate-500">
          Lost? Let's get you back on track.
        </p>
      </div>
    </main>
  );
}
