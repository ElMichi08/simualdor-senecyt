export default function StatTile({ label, value }) {
  return (
    <div className="bg-bg border border-border rounded-lg p-4 text-center">
      <div className="text-2xl font-bold text-accent">{value}</div>
      <div className="text-sm text-text-secondary mt-1">{label}</div>
    </div>
  )
}
