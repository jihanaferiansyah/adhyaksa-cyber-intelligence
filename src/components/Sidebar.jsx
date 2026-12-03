import {
  Files, Globe, History, LayoutDashboard, Radar, Search, Settings,
  Shield, ShieldCheck, X
} from 'lucide-react'

const navItems = [
  { name: 'Overview', icon: LayoutDashboard },
  { name: 'Threat Lookup', icon: Search },
  { name: 'Investigation', icon: Radar },
  { name: 'Threat Intelligence', icon: Globe },
  { name: 'Reports', icon: Files },
  { name: 'Case History', icon: History },
  { name: 'Settings', icon: Settings },
]

export default function Sidebar({ active, onNavigate, isOpen, setIsOpen }) {
  return (
    <aside className={`fixed md:static inset-y-0 left-0 z-50 w-64 bg-[#0b1511] border-r border-white/[0.06] flex flex-col transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
      <div className="p-6 border-b border-white/[0.06] flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/20 flex items-center justify-center">
            <Shield className="text-emerald-400" size={23} />
          </div>
          <div>
            <h1 className="font-bold text-sm tracking-wide">ADHYAKSA</h1>
            <p className="text-[10px] text-emerald-400 tracking-[2px]">CYBER INTELLIGENCE</p>
          </div>
        </div>
        <button onClick={() => setIsOpen(false)} className="md:hidden text-slate-400">
          <X size={20} />
        </button>
      </div>

      <div className="px-4 pt-6">
        <p className="text-[10px] text-slate-500 uppercase tracking-[2px] px-3 mb-3">Main Menu</p>
        {navItems.map(({ name, icon: Icon }) => (
          <button
            key={name}
            onClick={() => {
              onNavigate(name)
              setIsOpen(false)
            }}
            className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg mb-1 text-sm transition-all ${
              active === name
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/10'
                : 'text-slate-400 hover:bg-white/[0.03] hover:text-white'
            }`}
          >
            <Icon size={18} />
            {name}
            {name === 'Threat Lookup' && (
              <span className="ml-auto text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-1 rounded">NEW</span>
            )}
          </button>
        ))}
      </div>

      <div className="mt-auto p-4">
        <div className="bg-[#111f18] border border-emerald-500/10 rounded-xl p-4">
          <div className="flex items-center gap-2 text-emerald-400 mb-2">
            <ShieldCheck size={17} />
            <span className="text-xs font-semibold">System Protected</span>
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Platform currently uses a synthetic dataset.
          </p>
          <div className="flex items-center gap-2 mt-3">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[10px] text-emerald-400">SYSTEM ONLINE</span>
          </div>
        </div>
      </div>
    </aside>
  )
}
