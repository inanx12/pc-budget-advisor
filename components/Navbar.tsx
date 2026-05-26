export default function Navbar() {
  return (
    <nav className="flex items-center justify-between max-w-7xl mx-auto px-12 py-6">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-accent rounded-[10px] flex items-center justify-center text-card font-serif italic text-xl leading-none">
          i
        </div>
        <span className="text-text font-medium">inan</span>
        <span className="text-text-dim mx-0.5">/</span>
        <span className="text-text-muted">pc bütçe danışmanı</span>
      </div>

      <div className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 bg-card border border-border rounded-full text-xs text-text-muted">
        <span className="w-1.5 h-1.5 bg-success rounded-full" />
        güncel · 22.04.2026
      </div>
    </nav>
  );
}