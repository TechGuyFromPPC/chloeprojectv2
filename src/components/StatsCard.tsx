// src/components/StatsCard.tsx
export default function StatsCard({ label, value, growth }: { label: string, value: string, growth: string }) {
  return (
    <div className="p-6 rounded-2xl bg-neutral-50 border border-neutral-100 shadow-sm">
      <p className="text-sm text-neutral-500 uppercase tracking-wider font-semibold">{label}</p>
      <div className="mt-2 flex items-baseline gap-2">
        <h3 className="text-3xl font-bold tracking-tight text-neutral-900">{value}</h3>
        <span className="text-sm font-medium text-emerald-600">+{growth}</span>
      </div>
    </div>
  );
}