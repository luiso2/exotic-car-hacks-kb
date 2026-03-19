import { modules } from "@/data/modules";
import ModuleCard from "@/components/ModuleCard";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <div className="min-h-[50vh] flex flex-col justify-center items-center text-center px-6 py-20 border-b border-[#1a1a1a]"
        style={{ background: "linear-gradient(180deg, rgba(212,168,75,0.08) 0%, transparent 60%)" }}>
        <span className="inline-block px-4 py-1.5 border border-[#D4A84B] rounded-full text-xs font-semibold tracking-widest uppercase text-[#D4A84B] mb-6">
          Knowledge Base
        </span>
        <h1 className="text-4xl md:text-6xl font-black text-white mb-2">
          Exotic Car <span className="text-[#D4A84B]">Hacks</span>
        </h1>
        <p className="text-lg md:text-xl text-[#888] font-light mb-4">
          Complete Course Content &amp; Strategy Guide
        </p>
        <p className="text-sm text-[#666] max-w-lg">
          Compiled from 50+ public sources, blog posts, sales pages, and internet research.
          Organized by the course structure of exoticcarhacks.com.
        </p>
      </div>

      <div className="max-w-4xl mx-auto px-6">
        {/* Table of Contents */}
        <div className="py-12 border-b border-[#1a1a1a]">
          <h2 className="text-xl font-bold text-[#D4A84B] mb-6">Table of Contents</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {modules.map((m) => (
              <a
                key={m.id}
                href={`#${m.id}`}
                className="flex items-center gap-3 px-4 py-3 bg-[#111] border border-[#1a1a1a] rounded-lg text-sm text-[#ccc] hover:border-[#D4A84B] hover:bg-[rgba(212,168,75,0.05)] transition-all"
              >
                <span className="text-[#D4A84B] font-bold min-w-[28px]">{m.number}</span>
                {m.title}
              </a>
            ))}
          </div>
        </div>

        {/* Modules */}
        {modules.map((m) => (
          <ModuleCard key={m.id} module={m} />
        ))}
      </div>

      {/* Footer */}
      <footer className="py-12 px-6 text-center text-[#666] text-xs border-t border-[#1a1a1a]">
        <p className="text-[#D4A84B] font-semibold mb-2">Exotic Car Hacks — Knowledge Base</p>
        <p className="max-w-xl mx-auto">
          Compiled from publicly available sources. Not affiliated with Exotic Car Hacks or Secret Consulting, Inc.
          All strategies should be verified with appropriate professionals before implementation.
        </p>
        <p className="mt-4">Generated: March 2026</p>
      </footer>
    </main>
  );
}
