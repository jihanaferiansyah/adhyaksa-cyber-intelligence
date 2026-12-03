import { Zap } from 'lucide-react'

export default function ModulePlaceholder({ active, onNavigate }) {
  return (
    <div className="bg-[#101b17] border border-white/[0.06] rounded-xl p-8">
      <div className="flex items-center gap-3 text-emerald-400 mb-4">
        <Zap size={22} />
        <h1 className="text-xl font-bold">{active}</h1>
      </div>
      <p className="text-slate-400 text-sm">
        This module is planned for the next development stage.
      </p>
      <button
        onClick={onNavigate}
        className="mt-5 bg-emerald-500 hover:bg-emerald-400 text-[#06110c] px-4 py-3 rounded-lg font-semibold text-sm"
      >
        Go to Threat Lookup
      </button>
    </div>
  )
}
