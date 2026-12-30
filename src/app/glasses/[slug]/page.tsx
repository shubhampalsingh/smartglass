import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CHECKED, GLASSES, glassesBySlug } from "@/data/glasses";
import { Sources } from "@/components/Sources";

export function generateStaticParams() {
  return GLASSES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const g = glassesBySlug((await params).slug);
  return g ? { title: `${g.name} for gaming — smartglass.games`, description: g.tagline } : {};
}

export default async function GlassesDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const g = glassesBySlug(slug);
  if (!g) notFound();

  return (
    <div className="mx-auto max-w-3xl pt-12">
      <Link href="/glasses" className="text-sm font-semibold text-cyan hover:underline">
        ← All glasses
      </Link>

      <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
        <div>
          <span className="tag tag-cyan">{g.bestFor}</span>
          <h1 className="display mt-2 text-4xl font-bold">{g.name}</h1>
          <p className="mt-1 text-dim">
            {g.brand} · {g.price}
          </p>
        </div>
      </div>

      <p className="mt-4 text-lg leading-relaxed text-frost/90">{g.tagline}</p>

      <div className="glass mt-6 p-6">
        <h2 className="display text-lg font-bold text-cyan">Verdict</h2>
        <p className="mt-2 leading-relaxed text-frost/90">{g.verdict}</p>
        {g.buyUrl && (
          <a
            href={g.buyUrl}
            rel="sponsored noopener noreferrer"
            target="_blank"
            className="btn mt-4 inline-block px-6 py-2.5 text-sm"
          >
            Check price (affiliate link) →
          </a>
        )}
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="glass p-6">
          <h2 className="display text-lg font-bold text-cyan">Pros</h2>
          <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-frost/85">
            {g.pros.map((p, i) => (
              <li key={i}>✓ {p}</li>
            ))}
          </ul>
        </div>
        <div className="glass p-6">
          <h2 className="display text-lg font-bold text-amber">Cons</h2>
          <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-frost/85">
            {g.cons.map((c, i) => (
              <li key={i}>✗ {c}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="glass mt-6 p-6">
        <h2 className="display text-lg font-bold text-cyan">Key specs</h2>
        <div className="mt-3 grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2">
          {Object.entries({
            Resolution: g.specs.resolution,
            "Refresh rate": g.specs.refresh,
            Brightness: g.specs.brightness,
            "Field of view": g.specs.fov,
            Weight: g.specs.weight,
            Tracking: g.specs.tracking,
            ...(g.specs.audio && { Audio: g.specs.audio }),
          }).map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4 border-b border-line py-1.5">
              <span className="text-dim">{k}</span>
              <span className="text-right font-semibold">{v}</span>
            </div>
          ))}
        </div>
      </div>

      {g.conflicts && (
        <p className="mt-4 text-sm leading-relaxed text-dim">
          <span className="font-semibold text-amber">Worth checking:</span> {g.conflicts}
        </p>
      )}
      <Sources sources={g.sources} />
      <p className="mt-4 text-xs text-dim">
        Specs are manufacturer claims or published figures, checked {CHECKED}. Prices change often.
      </p>
    </div>
  );
}
