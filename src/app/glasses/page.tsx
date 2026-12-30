import Link from "next/link";
import { CHECKED, GLASSES } from "@/data/glasses";

export const metadata = { title: "Gaming glasses compared — smartglass.games" };

export default function GlassesPage() {
  return (
    <div className="pt-12">
      <h1 className="display text-4xl font-bold">
        Gaming glasses, <span className="gradient-text">compared</span>
      </h1>
      <p className="mt-2 max-w-xl text-dim">
        In the order we&apos;d consider them for games. This is our judgement
        from published specs and reviews, not lab testing. Prices and specs
        checked {CHECKED}.
      </p>

      <div className="mt-8 space-y-4">
        {GLASSES.map((g, i) => (
          <Link
            key={g.slug}
            href={`/glasses/${g.slug}`}
            className="glass glass-hover flex flex-wrap items-center gap-5 p-6"
          >
            <span className="display w-8 text-2xl font-bold text-dim/60">#{i + 1}</span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="display text-xl font-bold">{g.name}</h2>
                <span className="tag tag-cyan">{g.bestFor}</span>
              </div>
              <p className="mt-1 text-sm leading-relaxed text-dim">{g.tagline}</p>
              <p className="mt-1.5 text-xs text-dim/70">
                {g.specs.resolution} · {g.specs.refresh} · {g.specs.brightness} · {g.specs.fov} FOV
              </p>
            </div>
            <span className="display text-lg font-bold sm:max-w-40 sm:text-right">{g.price}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
