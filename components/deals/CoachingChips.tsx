type Props = {
  deal: any;
};

export default function CoachingChips({ deal }: Props) {
  return (
    <div className="flex flex-wrap gap-2 text-xs">
      <span className="px-2 py-1 rounded-full bg-slate-900 border border-slate-700">
        Try scheduling a next-step call
      </span>
      <span className="px-2 py-1 rounded-full bg-slate-900 border border-slate-700">
        Confirm decision maker is engaged
      </span>
      <span className="px-2 py-1 rounded-full bg-slate-900 border border-slate-700">
        Address pricing early if raised
      </span>
    </div>
  );
}
