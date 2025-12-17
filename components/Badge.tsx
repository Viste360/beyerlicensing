export default function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full bg-black/5 px-2.5 py-1 text-xs text-black/70">
      {children}
    </span>
  );
}
