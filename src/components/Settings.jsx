import { useState } from 'react'
import { Search, FolderOpen, Globe, Shield, Cpu, Bell } from 'lucide-react'

const SETTINGS = [
  {
    group: 'Agent Tools',
    items: [
      { id: 'web_search', label: 'Web Search Tool', desc: 'Allow agents to query the web for real-time data', icon: Search, defaultOn: true },
      { id: 'file_rw', label: 'File Read / Write', desc: 'Allow agents to read and write workspace files', icon: FolderOpen, defaultOn: true },
      { id: 'external_api', label: 'External API Access', desc: 'Allow agents to call third-party APIs', icon: Globe, defaultOn: false },
    ]
  },
  {
    group: 'Safety & Oversight',
    items: [
      { id: 'hitl', label: 'HITL Intervention Mode', desc: 'Require human approval before executing agent prompts', icon: Shield, defaultOn: true },
      { id: 'subagent_spawn', label: 'Sub-Agent Spawning', desc: 'Allow orchestrator to spawn specialized sub-agents', icon: Cpu, defaultOn: true },
      { id: 'notifications', label: 'Completion Notifications', desc: 'Notify when long-running agent tasks complete', icon: Bell, defaultOn: false },
    ]
  }
]

function Toggle({ on, onToggle }) {
  return (
    <button
      onClick={onToggle}
      className={`relative w-10 h-5 rounded-full transition-colors duration-200 flex-shrink-0 ${on ? 'bg-cyan-500' : 'bg-slate-700'}`}
    >
      <span className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform duration-200 ${on ? 'translate-x-5' : 'translate-x-0'}`} />
    </button>
  )
}

export default function Settings() {
  const [toggles, setToggles] = useState(() =>
    Object.fromEntries(
      SETTINGS.flatMap(g => g.items).map(item => [item.id, item.defaultOn])
    )
  )

  const flip = (id) => setToggles(prev => ({ ...prev, [id]: !prev[id] }))

  return (
    <div className="flex flex-col h-full overflow-y-auto">
      <div className="px-6 py-4 border-b border-slate-800">
        <h2 className="text-cyan-400 font-semibold text-lg tracking-wide">Settings</h2>
        <p className="text-slate-500 text-xs mt-0.5">Agent permissions and platform configuration</p>
      </div>

      <div className="px-6 py-5 space-y-6">
        {SETTINGS.map(group => (
          <div key={group.group}>
            <p className="text-slate-400 text-xs font-semibold uppercase tracking-widest mb-3">{group.group}</p>
            <div className="space-y-2">
              {group.items.map(({ id, label, desc, icon: Icon }) => (
                <div key={id} className="bg-slate-900 border border-slate-800 rounded-xl px-4 py-3.5 flex items-center gap-4">
                  <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center flex-shrink-0">
                    <Icon size={15} className={toggles[id] ? 'text-cyan-400' : 'text-slate-500'} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-slate-200 text-sm font-medium">{label}</p>
                    <p className="text-slate-500 text-xs mt-0.5 truncate">{desc}</p>
                  </div>
                  <Toggle on={toggles[id]} onToggle={() => flip(id)} />
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="bg-slate-900 border border-slate-700/50 rounded-xl p-4 text-xs text-slate-500 leading-relaxed">
          <span className="text-amber-400 font-semibold">Note:</span> Changes to agent permissions take effect on the next session. Active sessions are not affected.
        </div>
      </div>
    </div>
  )
}
