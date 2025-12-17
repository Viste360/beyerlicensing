import { supabase } from "@/lib/supabase";
import Badge from "@/components/Badge";
import AudioPreview from "@/components/AudioPreview";

export default async function WorkPage({ params }: { params: { work_id: string } }) {
  const workId = params.work_id;

  const { data: work } = await supabase.from("works").select("*").eq("work_id", workId).single();
  const { data: tracks } = await supabase
    .from("tracks")
    .select("*")
    .eq("work_id", workId)
    .eq("published", true)
    .order("version", { ascending: true });

  if (!work) return <main className="container py-10">Not found.</main>;

  return (
    <main>
      <section className="container py-10">
        <div className="max-w-3xl">
          <h1 className="text-3xl font-semibold tracking-tight">{work.title}</h1>
          <div className="mt-3 flex flex-wrap gap-2">
            {work.genre ? <Badge>{work.genre}</Badge> : null}
            {work.submood ? <Badge>{work.submood}</Badge> : null}
            {work.primary_mood ? <Badge>{work.primary_mood}</Badge> : null}
            {work.energy_level ? <Badge>{work.energy_level}</Badge> : null}
            {work.tempo_bpm ? <Badge>{work.tempo_bpm} BPM</Badge> : null}
            {work.key ? <Badge>Key {work.key}</Badge> : null}
          </div>

          {work.descriptors ? (
            <p className="mt-4 text-sm text-black/65">{work.descriptors}</p>
          ) : null}

          <div className="mt-8 border border-black/10 rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <div className="font-medium">Versions</div>
              <div className="text-xs text-black/50">{work.work_id}</div>
            </div>

            <div className="mt-4 grid gap-3">
              {(tracks ?? []).map((t: any) => (
                <div key={t.id} className="border border-black/10 rounded-2xl p-3">
                  <div className="flex items-center justify-between gap-3">
                    <div className="font-medium">{t.version}</div>
                    {t.duration_seconds ? (
                      <div className="text-xs text-black/50">{t.duration_seconds}s</div>
                    ) : (
                      <div className="text-xs text-black/50">preview</div>
                    )}
                  </div>
                  <div className="mt-2">
                    <AudioPreview src={t.preview_url || ""} seconds={30} />
                  </div>
                </div>
              ))}
              {(tracks ?? []).length === 0 ? (
                <div className="text-sm text-black/60">
                  No published versions yet for this title.
                </div>
              ) : null}
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <button className="rounded-2xl px-5 py-3 bg-ink text-white font-medium hover:opacity-90">
                License this track (next step)
              </button>
              <a className="rounded-2xl px-5 py-3 border border-black/15 hover:bg-black/[0.02]" href="/contact">
                Need enterprise/broadcast?
              </a>
            </div>

            <div className="mt-3 text-xs text-black/55">
              Worldwide · Perpetual · Commercial use · WAV delivery
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
