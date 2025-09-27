"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white shadow mb-6 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <Link href="/" className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent hover:opacity-80 transition">
          LLM Evaluation
        </Link>
        <div className="flex space-x-3">
          <Link
            href="/"
            className="px-4 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition"
          >
            Home
          </Link>
          
          <Link
            href="/dashboard"
            className="px-4 py-2 rounded-lg bg-purple-600 text-white font-medium hover:bg-purple-700 transition"
          >
            Dashboard
          </Link>
        </div>
      </div>
    </nav>
  );
}
