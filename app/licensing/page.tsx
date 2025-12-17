export default function Licensing() {
  return (
    <main>
      <section className="container py-10">
        <div className="max-w-3xl">
          <h1 className="text-3xl font-semibold tracking-tight">Standard License</h1>
          <p className="mt-4 text-black/65">
            BeyerLicensing tracks are offered under a simple standard license designed for modern content.
          </p>

          <div className="mt-8 grid gap-4 text-sm text-black/70">
            <div className="border border-black/10 rounded-2xl p-4">
              <div className="font-medium text-black">Included</div>
              <ul className="mt-2 list-disc pl-5 space-y-1">
                <li>Worldwide, perpetual usage</li>
                <li>Commercial use permitted</li>
                <li>Online video, social, ads, websites, pitch decks</li>
                <li>Apps, games, podcasts, internal corporate use</li>
              </ul>
            </div>

            <div className="border border-black/10 rounded-2xl p-4">
              <div className="font-medium text-black">Not included</div>
              <ul className="mt-2 list-disc pl-5 space-y-1">
                <li>Reselling or redistributing the music as a standalone product</li>
                <li>Claiming authorship/ownership of the track</li>
              </ul>
            </div>

            <div className="text-xs text-black/55">
              Enterprise/broadcast or custom terms are available via Contact.
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
