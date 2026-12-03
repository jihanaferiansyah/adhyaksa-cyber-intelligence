export default function StatCard({ title, value, subtitle, icon: Icon, color }) {
  return (
    <div className="bg-[#101b17] border border-white/[0.06] rounded-xl p-5">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-slate-400 text-sm">{title}</p>
          <h2 className="text-3xl font-semibold text-white mt-3">{value}</h2>
          <p className="text-xs text-slate-500 mt-2">{subtitle}</p>
        </div>
        <div className={`p-3 rounded-xl ${color}`}>
          <Icon size={22} />
        </div>
      </div>
    </div>
  )
}
