export default function Contact() {
  return (
    <main>
      <section className="container py-10">
        <div className="max-w-xl">
          <h1 className="text-3xl font-semibold tracking-tight">Contact</h1>
          <p className="mt-3 text-black/65">
            Tell us what you’re building and the type of music you need. We’ll reply quickly.
          </p>

          <form className="mt-8 grid gap-3">
            <input className="border border-black/15 rounded-2xl px-4 py-3" placeholder="Name" />
            <input className="border border-black/15 rounded-2xl px-4 py-3" placeholder="Email" />
            <textarea className="border border-black/15 rounded-2xl px-4 py-3 min-h-[140px]" placeholder="Project details (use-case, mood, deadline)"></textarea>
            <button className="rounded-2xl px-5 py-3 bg-ink text-white font-medium hover:opacity-90">
              Send
            </button>
            <p className="text-xs text-black/55">
              (Form wiring comes next — for now this is a placeholder UI.)
            </p>
          </form>
        </div>
      </section>
    </main>
  );
}
