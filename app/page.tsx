import SearchBar from "@/components/SearchBar";
import Link from "next/link";

const featured = [
  { title: "Corporate / Tech", q: "corporate tech saas" },
  { title: "True Crime / Investigative", q: "true crime investigative tension" },
  { title: "Ambient Sleep", q: "ambient sleep drift" },
  { title: "Gaming Cyber", q: "dark cyber gameplay" },
];

export default function Home() {
  return (
    <main>
      <section className="container py-16">
        <div className="max-w-3xl">
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight">
            Music licensing made simple.
          </h1>
          <p className="mt-4 text-lg text-black/65">
            Search by mood, use-case, genre and energy. Preview instantly. License worldwide. WAV delivery.
          </p>
          <div className="mt-8">
            <SearchBar />
          </div>

          <div className="mt-10 grid sm:grid-cols-2 gap-3">
            {featured.map((c) => (
              <Link
                key={c.title}
                href={`/browse?q=${encodeURIComponent(c.q)}`}
                className="border border-black/10 rounded-2xl p-4 hover:bg-black/[0.02]"
              >
                <div className="font-medium">{c.title}</div>
                <div className="text-sm text-black/60 mt-1">Browse collection</div>
              </Link>
            ))}
          </div>

          <div className="mt-10 text-sm text-black/60">
            New tracks added weekly. Need enterprise/broadcast? Use the Contact page.
          </div>
        </div>
      </section>
    </main>
  );
}
