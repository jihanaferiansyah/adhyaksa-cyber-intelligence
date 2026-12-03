import {
  Activity, Clock, Radar, ScanLine, Search, ShieldAlert, ShieldCheck
} from 'lucide-react'
import StatCard from '../components/StatCard.jsx'

const activities = [
  { title: 'Suspicious IP detected', detail: '185.220.101.45', time: '2 minutes ago', risk: 'CRITICAL' },
  { title: 'Domain investigation completed', detail: 'secure-login-example.test', time: '12 minutes ago', risk: 'HIGH' },
  { title: 'New investigation created', detail: 'Case #ACI-2026-001', time: '30 minutes ago', risk: 'INFO' },
  { title: 'Threat report generated', detail: 'Investigation report', time: '1 hour ago', risk: 'INFO' },
]

export default function OverviewPage({ onNavigate }) {
  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
            Intelligence <span className="text-emerald-400">Overview</span>
          </h1>
          <p className="text-sm text-slate-400 mt-2">
            Monitor, analyze and investigate digital threat indicators.
          </p>
        </div>

        <button
          onClick={onNavigate}
          className="flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-[#06110c] font-semibold text-sm px-4 py-3 rounded-lg"
        >
          <ScanLine size={17} />
          New Investigation
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        <StatCard title="Indicators Analyzed" value="128" subtitle="Sample dashboard data" icon={Search} color="bg-blue-500/10 text-blue-400" />
        <StatCard title="Threats Identified" value="24" subtitle="Sample dashboard data" icon={ShieldAlert} color="bg-red-500/10 text-red-400" />
        <StatCard title="Active Investigations" value="08" subtitle="Sample dashboard data" icon={Radar} color="bg-orange-500/10 text-orange-400" />
        <StatCard title="System Status" value="Secure" subtitle="Simulation engine operational" icon={ShieldCheck} color="bg-emerald-500/10 text-emerald-400" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 mb-6">
        <div className="xl:col-span-2 bg-[#101b17] border border-white/[0.06] rounded-xl p-5 md:p-6">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="font-semibold">Threat Activity</h3>
              <p className="text-xs text-slate-500 mt-1">Weekly sample activity</p>
            </div>
            <div className="flex items-center gap-2 text-xs text-emerald-400">
              <Activity size={15} />
              <span>Simulation</span>
            </div>
          </div>

          <div className="flex items-end justify-between gap-3 h-48">
            {[35, 58, 45, 80, 55, 95, 68].map((height, index) => (
              <div key={index} className="flex-1 flex flex-col items-center gap-3">
                <div className="w-full flex items-end justify-center h-40">
                  <div
                    style={{ height: `${height}%` }}
                    className={`w-full max-w-[45px] rounded-t-md ${
                      index === 5 ? 'bg-emerald-400' : 'bg-emerald-500/20'
                    }`}
                  />
                </div>
                <span className="text-[11px] text-slate-500">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][index]}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#101b17] border border-white/[0.06] rounded-xl p-5 md:p-6">
          <div className="flex justify-between items-center mb-5">
            <div>
              <h3 className="font-semibold">Recent Activity</h3>
              <p className="text-xs text-slate-500 mt-1">Sample events</p>
            </div>
            <Clock size={17} className="text-slate-500" />
          </div>

          <div className="space-y-4">
            {activities.map((item, index) => (
              <div key={index} className="flex gap-3">
                <div className="mt-1">
                  <span className={`w-2 h-2 rounded-full block ${
                    item.risk === 'CRITICAL' ? 'bg-red-400' :
                    item.risk === 'HIGH' ? 'bg-orange-400' :
                    'bg-emerald-400'
                  }`} />
                </div>
                <div className="flex-1 min-w-0 border-b border-white/[0.04] pb-4">
                  <p className="text-sm text-slate-200">{item.title}</p>
                  <p className="text-xs text-slate-500 mt-1 truncate">{item.detail}</p>
                  <p className="text-[10px] text-slate-600 mt-2">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-[#101b17] border border-white/[0.06] rounded-xl p-5">
        <h3 className="font-semibold mb-2">Start an Investigation</h3>
        <p className="text-sm text-slate-400 mb-4">
          Investigate an indicator using the current simulation dataset.
        </p>
        <button
          onClick={onNavigate}
          className="bg-emerald-500 hover:bg-emerald-400 text-[#06110c] px-4 py-3 rounded-lg font-semibold text-sm"
        >
          Open Threat Lookup
        </button>
      </div>
    </div>
  )
}
