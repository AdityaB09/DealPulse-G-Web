export default function Navbar() {
  return (
    <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
        <div className="font-semibold tracking-tight">
          DealPulse<span className="text-indigo-400">-G Lite</span>
        </div>
        <nav className="space-x-4 text-sm text-slate-300">
          <a href="/" className="hover:text-white">Dashboard</a>
          <a href="/deals" className="hover:text-white">Deals</a>
          <a href="/analytics/heatmap" className="hover:text-white">Heatmap</a>
        </nav>
      </div>
    </header>
  );
}
