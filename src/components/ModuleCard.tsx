"use client";

import { type Module, type ContentBlock, type ModuleCategory } from "@/data/modules";

const categoryStyles: Record<ModuleCategory, { label: string; bg: string; text: string }> = {
  core: { label: "Core Training", bg: "bg-blue-500/10", text: "text-blue-400" },
  advanced: { label: "Part Deux", bg: "bg-purple-500/10", text: "text-purple-400" },
  wealth: { label: "Wealth Transfer", bg: "bg-amber-500/10", text: "text-amber-400" },
  sales: { label: "Sales Mastery", bg: "bg-green-500/10", text: "text-green-400" },
  strategy: { label: "Strategy", bg: "bg-red-500/10", text: "text-red-400" },
};

function formatBold(text: string) {
  const parts = text.split(/\*\*(.*?)\*\*/g);
  return parts.map((part, i) =>
    i % 2 === 1 ? <strong key={i} className="text-white">{part}</strong> : part
  );
}

function Block({ block }: { block: ContentBlock }) {
  switch (block.type) {
    case "text":
      return <p className="mb-4 text-[#ccc] leading-relaxed">{block.content}</p>;

    case "heading":
      return (
        <h3 className="text-lg font-bold text-white mt-8 mb-3 pt-4 border-t border-[#1a1a1a]">
          {block.content}
        </h3>
      );

    case "list":
      return (
        <div className="mb-4">
          {block.title && <h4 className="text-[#D4A84B] font-semibold mb-2">{block.title}</h4>}
          <ul className="space-y-2 ml-4">
            {block.items?.map((item, i) => (
              <li key={i} className="text-[#ccc] text-sm leading-relaxed list-disc list-outside">
                {formatBold(item)}
              </li>
            ))}
          </ul>
        </div>
      );

    case "table":
      return (
        <div className="mb-6">
          {block.title && <h4 className="text-[#D4A84B] font-semibold mb-3">{block.title}</h4>}
          <div className="overflow-x-auto rounded-lg border border-[#1a1a1a]">
            <table className="w-full text-sm">
              {block.headers && (
                <thead>
                  <tr>
                    {block.headers.map((h, i) => (
                      <th key={i} className="text-left px-4 py-3 bg-[#111] text-[#D4A84B] font-semibold text-xs uppercase tracking-wider border-b border-[#1a1a1a]">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
              )}
              <tbody>
                {block.rows?.map((row, i) => (
                  <tr key={i} className="hover:bg-[rgba(212,168,75,0.04)] transition-colors">
                    {row.cells.map((cell, j) => (
                      <td key={j} className="px-4 py-2.5 border-b border-[#1a1a1a] text-[#ccc]">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );

    case "formula":
      return (
        <div className="mb-4">
          {block.title && <h4 className="text-[#D4A84B] font-semibold mb-2">{block.title}</h4>}
          <pre className="bg-[#0d1117] border border-[#30363d] rounded-lg p-5 text-[#4ade80] text-sm font-mono overflow-x-auto whitespace-pre-wrap leading-relaxed">
            {block.content}
          </pre>
        </div>
      );

    case "tip":
      return (
        <div className="bg-green-500/5 border border-green-500/20 rounded-lg p-4 mb-4 text-sm">
          <span className="text-green-400 font-semibold">Tip: </span>
          <span className="text-[#ccc]">{block.content}</span>
        </div>
      );

    case "warning":
      return (
        <div className="bg-red-500/5 border border-red-500/20 rounded-lg p-4 mb-4 text-sm">
          <span className="text-red-400 font-semibold">Warning: </span>
          <span className="text-[#ccc]">{block.content}</span>
        </div>
      );

    case "insight":
      return (
        <div className="bg-amber-500/5 border-l-2 border-[#D4A84B] p-4 mb-4 text-sm text-[#ccc]">
          {block.content}
        </div>
      );

    case "card":
      return (
        <div className="bg-[#111] border border-[#D4A84B]/30 rounded-xl p-5 mb-4 bg-gradient-to-br from-[rgba(212,168,75,0.06)] to-transparent">
          {block.title && <h4 className="text-[#D4A84B] font-semibold mb-2">{block.title}</h4>}
          <p className="text-[#ccc] text-sm leading-relaxed">{block.content}</p>
        </div>
      );

    default:
      return null;
  }
}

export default function ModuleCard({ module }: { module: Module }) {
  const cat = categoryStyles[module.category];

  return (
    <section id={module.id} className="py-16 border-b border-[#1a1a1a]">
      <span className={`inline-block px-3 py-1 rounded text-xs font-bold uppercase tracking-wider mb-3 ${cat.bg} ${cat.text}`}>
        {cat.label}
      </span>
      <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-1">
        {module.number}. {module.title}
      </h2>
      <p className="text-[#888] mb-8">{module.subtitle}</p>

      {module.blocks.map((block, i) => (
        <Block key={i} block={block} />
      ))}
    </section>
  );
}
