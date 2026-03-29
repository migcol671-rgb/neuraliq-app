import { useState } from 'react'
import { MessageSquare, Activity, Settings as SettingsIcon, Cpu } from 'lucide-react'
import Workspace from './components/Workspace'
import CommandCenter from './components/CommandCenter'
import Settings from './components/Settings'

const NAV = [
  { id: 'workspace', label: 'Workspace', icon: MessageSquare },
  { id: 'command', label: 'Command Center', icon: Activity },
  { id: 'settings', label: 'Settings', icon: SettingsIcon },
]

export default function App() {
  const [currentView, setCurrentView] = useState('workspace')

  const renderView = () => {
    switch (currentView) {
      case 'workspace': return <Workspace />
      case 'command': return <CommandCenter />
      case 'settings': return <Settings />
    }
  }

  return (
    <div className="flex h-screen w-screen bg-slate-950 text-slate-100 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-16 lg:w-56 bg-slate-900 border-r border-slate-800 flex flex-col py-4 flex-shrink-0">
        {/* Logo */}
        <div className="px-4 mb-6 flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center flex-shrink-0">
            <Cpu size={15} className="text-white" />
          </div>
          <span className="hidden lg:block font-bold text-sm tracking-wide bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            NeuralIQ
          </span>
        </div>

        {/* Nav items */}
        <nav className="flex-1 px-2 space-y-1">
          {NAV.map(({ id, label, icon: Icon }) => {
            const active = currentView === id
            return (
              <button
                key={id}
                onClick={() => setCurrentView(id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
                  active
                    ? 'bg-cyan-500/10 text-cyan-400'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`}
              >
                <Icon size={17} className="flex-shrink-0" />
                <span className="hidden lg:block">{label}</span>
                {active && <span className="hidden lg:block ml-auto w-1.5 h-1.5 rounded-full bg-cyan-400" />}
              </button>
            )
          })}
        </nav>

        {/* Footer */}
        <div className="px-4 hidden lg:block">
          <div className="border-t border-slate-800 pt-4">
            <p className="text-slate-600 text-xs">v0.1.0 · Mocked State</p>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {renderView()}
      </main>
    </div>
  )
}
