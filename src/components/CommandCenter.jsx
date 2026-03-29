import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { DollarSign, Activity, AlertTriangle, Zap } from 'lucide-react'

const areaData = [
  { t: '00:00', sessions: 2 }, { t: '02:00', sessions: 1 }, { t: '04:00', sessions: 3 },
  { t: '06:00', sessions: 5 }, { t: '08:00', sessions: 8 }, { t: '10:00', sessions: 12 },
  { t: '12:00', sessions: 9 }, { t: '14:00', sessions: 14 }, { t: '16:00', sessions: 11 },
  { t: '18:00', sessions: 7 }, { t: '20:00', sessions: 4 }, { t: '22:00', sessions: 3 },
]

const barData = [
  { agent: 'HW Eng', interventions: 4 },
  { agent: 'Patent', interventions: 2 },
  { agent: 'Supply', interventions: 6 },
  { agent: 'Sales', interventions: 1 },
  { agent: 'COO', interventions: 3 },
]

const KPI_CARDS = [
  { label: 'Total Burn Rate', value: '$0.84', sub: '+12% vs yesterday', icon: DollarSign, accent: 'text-cyan-400', bg: 'bg-cyan-500/10' },
  { label: 'Active Sessions', value: '3', sub: '2 idle, 1 running', icon: Activity, accent: 'text-purple-400', bg: 'bg-purple-500/10' },
  { label: 'Interventions', value: '16', sub: '5 pending approval', icon: AlertTriangle, accent: 'text-amber-400', bg: 'bg-amber-500/10' },
  { label: 'Avg Latency', value: '1.4s', sub: 'p95: 3.1s', icon: Zap, accent: 'text-emerald-400', bg: 'bg-emerald-500/10' },
]

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200">
        <p className="text-slate-400 mb-1">{label}</p>
        <p>{payload[0].name}: <span className="text-cyan-400 font-semibold">{payload[0].value}</span></p>
      </div>
    )
  }
  return null
}

export default function CommandCenter() {
  return (
    <div className="flex flex-col h-full overflow-y-auto">
      <div className="px-6 py-4 border-b border-slate-800">
        <h2 className="text-cyan-400 font-semibold text-lg tracking-wide">Command Center</h2>
        <p className="text-slate-500 text-xs mt-0.5">Real-time agent orchestration metrics</p>
      </div>

      <div className="px-6 py-5 space-y-6">
        {/* KPI Cards */}
        <div className="grid grid-cols-2 gap-3">
          {KPI_CARDS.map(({ label, value, sub, icon: Icon, accent, bg }) => (
            <div key={label} className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex gap-3 items-start">
              <div className={`${bg} p-2 rounded-lg flex-shrink-0`}>
                <Icon size={16} className={accent} />
              </div>
              <div>
                <p className="text-slate-400 text-xs">{label}</p>
                <p className={`text-2xl font-bold ${accent} leading-tight`}>{value}</p>
                <p className="text-slate-500 text-xs mt-0.5">{sub}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 gap-4">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
            <p className="text-slate-300 text-sm font-medium mb-4">Active Sessions — 24h</p>
            <ResponsiveContainer width="100%" height={160}>
              <AreaChart data={areaData}>
                <defs>
                  <linearGradient id="sessionGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="t" tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="sessions" stroke="#22d3ee" strokeWidth={2} fill="url(#sessionGrad)" name="Sessions" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
            <p className="text-slate-300 text-sm font-medium mb-4">HITL Interventions by Agent</p>
            <ResponsiveContainer width="100%" height={160}>
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="agent" tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="interventions" fill="#a855f7" radius={[4, 4, 0, 0]} name="Interventions" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  )
}
