export default function TranscriptsAnalyticsPage() {
  return (
    <main className="p-6">
      <h1 className="text-xl font-semibold mb-4">Transcript Analytics</h1>
      <p className="text-slate-300 text-sm">
        Hook this page to <code>/api/analytics/transcripts/:dealId</code> to visualize talk-time and sentiment waves.
      </p>
    </main>
  );
}
