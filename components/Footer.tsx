export default function Footer() {
  return (
    <footer className="border-t border-black/10 mt-16">
      <div className="container py-10 text-sm text-black/60 flex flex-col gap-2">
        <div>© {new Date().getFullYear()} BeyerLicensing. All rights reserved.</div>
        <div>Worldwide · Perpetual · Commercial use · WAV delivery</div>
      </div>
    </footer>
  );
}
