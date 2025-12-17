import Link from "next/link";
import Badge from "@/components/Badge";

export default function WorkCard({ work }: { work: any }) {
  return (
    <Link href={`/work/${work.work_id}`} className="block border border-black/10 rounded-2xl p-4 hover:bg-black/[0.02]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="font-semibold tracking-tight">{work.title}</div>
          <div className="text-sm text-black/60 mt-1">
            {work.genre}{work.submood ? ` · ${work.submood}` : ""}{work.primary_mood ? ` · ${work.primary_mood}` : ""}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {work.energy_level ? <Badge>{work.energy_level}</Badge> : null}
            {work.tempo_bpm ? <Badge>{work.tempo_bpm} BPM</Badge> : null}
            {work.key ? <Badge>Key {work.key}</Badge> : null}
          </div>
        </div>
        <div className="text-xs text-black/50">{work.work_id}</div>
      </div>
    </Link>
  );
}
