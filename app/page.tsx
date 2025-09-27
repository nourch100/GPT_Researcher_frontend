"use client";

import Link from "next/link";
import Image from "next/image";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow max-w-6xl mx-auto px-6 py-10">

        <section className="text-center mb-16 relative py-12">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50 opacity-50 rounded-3xl"></div>
          <div className="relative">
            <h1 className="text-5xl font-extrabold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
              Welcome to the LLM Evaluation Dashboard
            </h1>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              Transparent, reproducible benchmarks of today&apos;s top LLMs
            </p>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-6">
              <span className="font-semibold text-blue-600">Mistral</span>,{" "}
              <span className="font-semibold text-purple-600">OpenAI</span>, and{" "}
              <span className="font-semibold text-pink-600">Google</span> side by side.
            </p>
          </div>
        </section>
        <section className="flex justify-center gap-12 items-center mb-16">
          <Image src="/mistral.png" alt="Mistral" width={100} height={40} />
          <Image src="/openai.png" alt="OpenAI" width={100} height={40} />
          <Image src="/google_genai.png" alt="Google" width={100} height={40} />
        </section>
        <section className="bg-white shadow rounded-xl p-8 mb-12 grid md:grid-cols-2 gap-6 items-center">
          <div>
            <Image
              src="/research.jpg"
              alt="research"
              width={400}
              height={300}
              className="mx-auto"
            />
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-3 text-gray-800">About LLM Evaluation</h2>
            <ul className="text-gray-600 leading-relaxed space-y-2">
              <li> Compare providers on <strong>latency and cost</strong>.</li>
              <li> Access <strong>citation-rich reports</strong> for transparency.</li>
              <li> Reproduce results with consistent configs.</li>
              <li>
                Discover when to pick{" "}
                <span className="text-blue-600 font-medium">Mistral</span>,{" "}
                <span className="text-purple-600 font-medium">OpenAI</span>, or{" "}
                <span className="text-pink-600 font-medium">Google</span>.
              </li>
            </ul>
          </div>
        </section>

        <section className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white shadow rounded-xl p-6 hover:shadow-lg transition">
            <div className="flex items-center gap-3 mb-3">
            <Image src="/home.jpg" alt="home" width={40} height={40} />
            <h3 className="text-xl font-semibold mb-2 text-blue-600"> Home</h3>
            </div>
            <p className="text-gray-600 mb-4">
              Discover the purpose of this project and learn how LLM evaluation helps
              compare models with consistent and transparent benchmarks.
            </p>
            <Link
              href="/"
              className="inline-block px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-700 text-white rounded-lg hover:opacity-90 transition"
            >
              Explore
            </Link>
          </div>

          <div className="bg-white shadow rounded-xl p-6 hover:shadow-lg transition">
            <div className="flex items-center gap-3 mb-3">
            <Image src="/dashboard.jpg" alt="dashboard" width={40} height={40} />
            <h3 className="text-xl font-semibold mb-2 text-purple-600"> Dashboard</h3>
            </div>
            <p className="text-gray-600 mb-4">
              Access an interactive dashboard to visualize results, track metrics,
              and compare latency and costs across multiple providers.
            </p>
            <Link
              href="/dashboard"
              className="inline-block px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-lg hover:opacity-90 transition"
            >
              Go to Dashboard
            </Link>
          </div>

          <div className="bg-white shadow rounded-xl p-6 hover:shadow-lg transition flex flex-col items-start">
            <div className="flex items-center gap-3 mb-3">
              <Image src="/gptr.png" alt="GPTR Logo" width={40} height={40} />
              <h3 className="text-xl font-semibold text-indigo-600"> GPTR Docs</h3>
            </div>
            <p className="text-gray-600 mb-4">
              Read the official GPTR documentation, explore API references, and learn how to
              integrate benchmarks into your own workflows.
            </p>
            <Link
              href="https://docs.gptr.dev/docs/gpt-researcher/getting-started/introduction" 
              target="_blank"
              className="inline-block px-4 py-2 bg-gradient-to-r from-indigo-500 to-blue-600 text-white rounded-lg hover:opacity-90 transition"
            >
              View Docs
            </Link>
          </div>

        </section>
      </main>

      <footer className="bg-gray-100 py-6 mt-10 text-center text-gray-600 text-sm">
        <p>
          You can find the source code on{" "}
          <a
            href="https://github.com/nour427"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline hover:text-blue-800"
          >
            View on GitHub
          </a>
        </p>
      </footer>
    </div>
  );
}
