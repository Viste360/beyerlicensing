import { supabase } from "@/lib/supabase";
import SearchBar from "@/components/SearchBar";
import WorkCard from "@/components/WorkCard";

export default async function Browse({ searchParams }: { searchParams: { q?: string } }) {
  const q = (searchParams?.q ?? "").toString().trim();

  let query = supabase
    .from("works")
    .select("*")
    .eq("published", true)
    .order("created_at", { ascending: false });

  if (q) {
    query = query.or(`title.ilike.%${q}%,descriptors.ilike.%${q}%,use_cases.ilike.%${q}%`);
  }

  const { data, error } = await query;

  return (
    <main>
      <section className="container py-10">
        <div className="flex flex-col gap-6">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Browse</h2>
            <p className="text-sm text-black/60 mt-1">Search the catalog. Click a title to preview versions.</p>
          </div>

          <SearchBar defaultValue={q} />

          {error ? (
            <div className="border border-red-300 bg-red-50 rounded-2xl p-4 text-sm">
              Error loading catalog: {error.message}
            </div>
          ) : null}

          <div className="grid gap-3">
            {(data ?? []).map((work: any) => (
              <WorkCard key={work.work_id} work={work} />
            ))}
            {(data ?? []).length === 0 ? (
              <div className="text-sm text-black/60">No results yet. Try a broader search.</div>
            ) : null}
          </div>
        </div>
      </section>
    </main>
  );
}
