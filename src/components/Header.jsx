import { Bell, CircleDot, Menu, Shield } from 'lucide-react'
import { showActionToast } from '../utils/alerts.js'

export default function Header({ active, onOpenSidebar }) {
  return (
    <header className="h-[72px] border-b border-white/[0.06] flex items-center justify-between px-5 md:px-8 bg-[#09130f]">
      <div className="flex items-center gap-3">
        <button onClick={onOpenSidebar} className="md:hidden text-slate-400">
          <Menu size={22} />
        </button>
        <div>
          <h2 className="text-sm font-semibold">{active}</h2>
          <p className="text-xs text-slate-500 hidden sm:block"><b>TIM 2</b></p>
        </div>
      </div>

      <div className="flex items-center gap-3 md:gap-5">
        <div className="hidden sm:flex items-center gap-2 px-3 py-2 bg-emerald-500/5 border border-emerald-500/10 rounded-lg">
          <CircleDot size={12} className="text-emerald-400" />
          <span className="text-xs text-emerald-400">Simulation Mode</span>
        </div>

        <button
          onClick={() => showActionToast({
            icon: 'info',
            title: 'You’re all caught up',
            text: 'There are no new notifications.'
          })}
          aria-label="View notifications"
          className="relative text-slate-400 hover:text-white"
        >
          <Bell size={19} />
          <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-red-500" />
        </button>

        <div className="flex items-center gap-2 border-l border-white/[0.06] pl-3 md:pl-5">
          <div className="w-9 h-9 rounded-full bg-emerald-500/15 border border-emerald-500/20 flex items-center justify-center">
            <Shield size={17} className="text-emerald-400" />
          </div>
          <div className="hidden md:block">
            <p className="text-xs font-medium">Security Analyst</p>
            <p className="text-[10px] text-slate-500">Blue Team</p>
          </div>
        </div>
      </div>
    </header>
  )
}
