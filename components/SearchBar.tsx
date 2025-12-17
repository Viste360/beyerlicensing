export default function SearchBar({ defaultValue = "" }: { defaultValue?: string }) {
  return (
    <form action="/browse" className="w-full flex flex-col sm:flex-row gap-3">
      <input
        name="q"
        defaultValue={defaultValue}
        placeholder="Search: calm tech, true crime tension, ambient sleep…"
        className="w-full border border-black/15 rounded-2xl px-4 py-3 text-base outline-none focus:ring-2 focus:ring-accent/40"
      />
      <button className="rounded-2xl px-5 py-3 bg-ink text-white font-medium hover:opacity-90">
        Search
      </button>
    </form>
  );
}
