import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b border-black/10">
      <div className="container py-5 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3">
          {/* Replace with your transparent PNG later */}
          <div className="h-9 w-9 rounded-xl bg-ink text-white grid place-items-center font-semibold">
            BL
          </div>
          <div className="leading-tight">
            <div className="font-semibold tracking-tight">BeyerLicensing</div>
            <div className="text-xs text-black/60">Royalty-free music licensing</div>
          </div>
        </Link>

        <nav className="text-sm flex items-center gap-5">
          <Link className="hover:underline" href="/browse">Browse</Link>
          <Link className="hover:underline" href="/licensing">Licensing</Link>
          <Link className="hover:underline" href="/contact">Contact</Link>
        </nav>
      </div>
    </header>
  );
}
