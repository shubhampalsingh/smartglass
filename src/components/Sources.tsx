import type { Source } from "@/data/glasses";

export function Sources({ sources }: { sources: Source[] }) {
  return (
    <div className="glass mt-6 p-6">
      <h2 className="display text-lg font-bold text-cyan">Sources</h2>
      <ul className="mt-2 space-y-1.5 text-sm">
        {sources.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-dim underline hover:text-frost">
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
