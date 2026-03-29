import { useState } from 'react'
import { Send, Bot, User, CheckCircle, XCircle } from 'lucide-react'

const MOCK_MESSAGES = [
  { id: 1, role: 'user', text: 'I want to build a cooling vest for workers.' },
  { id: 2, role: 'ai', text: 'Great starting point! I\'ve detected this may need more technical specifications. See the intervention below.' },
]

const SUGGESTED_PROMPT = `[TARGET AGENT: Lead_Hardware_Engineer]
[CONTEXT]: Design a wearable thermoregulation garment for occupational use in ambient temps of 85–95°F. Must integrate Phase Change Material (PCM) panels (n-octadecane, Tmelt 28–30°C, ΔH ≥ 240 kJ/kg) with solid-state Peltier TEC modules (Bi₂Te₃, COP 0.5–0.7) and a flexible CIGS photovoltaic strip for autonomous power.
[CONSTRAINTS]: 35 U.S.C. §102 novelty required vs. US4470263A and US5722482A. OSHA 29 CFR 1910.132 compliance. ANSI/ISEA 107 hi-vis standard. UL 2054 battery certification. Duration ≥ 8 hrs. Zero on-site infrastructure.
[DIRECTIVE]: Output a full technical spec with BOM table, thermal performance calculations, power budget, and patent claim directions in markdown.`

export default function Workspace() {
  const [messages, setMessages] = useState(MOCK_MESSAGES)
  const [input, setInput] = useState('')
  const [showHITL, setShowHITL] = useState(true)
  const [editedPrompt, setEditedPrompt] = useState(SUGGESTED_PROMPT)
  const [approved, setApproved] = useState(false)

  const sendMessage = () => {
    if (!input.trim()) return
    setMessages(prev => [...prev, { id: Date.now(), role: 'user', text: input }])
    setInput('')
    setTimeout(() => {
      setMessages(prev => [...prev, { id: Date.now() + 1, role: 'ai', text: 'Processing your request...' }])
    }, 600)
  }

  const handleApprove = () => {
    setApproved(true)
    setShowHITL(false)
    setMessages(prev => [...prev, {
      id: Date.now(),
      role: 'ai',
      text: '✅ Prompt approved. Dispatching to Hardware_Engineer agent...'
    }])
  }

  return (
    <div className="flex flex-col h-full">
      <div className="px-6 py-4 border-b border-slate-800">
        <h2 className="text-cyan-400 font-semibold text-lg tracking-wide">Workspace</h2>
        <p className="text-slate-500 text-xs mt-0.5">Human-in-the-Loop Agent Interface</p>
      </div>

      {/* Message thread */}
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
        {messages.map(msg => (
          <div key={msg.id} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            {msg.role === 'ai' && (
              <div className="w-7 h-7 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Bot size={14} className="text-purple-400" />
              </div>
            )}
            <div className={`max-w-xl px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
              msg.role === 'user'
                ? 'bg-cyan-500/10 text-cyan-100 rounded-tr-sm'
                : 'bg-slate-800 text-slate-200 rounded-tl-sm'
            }`}>
              {msg.text}
            </div>
            {msg.role === 'user' && (
              <div className="w-7 h-7 rounded-full bg-cyan-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                <User size={14} className="text-cyan-400" />
              </div>
            )}
          </div>
        ))}

        {/* HITL Intervention Box */}
        {showHITL && (
          <div className="border border-purple-500/40 bg-purple-500/5 rounded-2xl p-4 space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
              <span className="text-purple-400 font-semibold text-sm">⚠️ NeuralIQ HITL Intervention</span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              Your request was vague. NeuralIQ has drafted a technical specification prompt for a Hardware Engineer agent.
              Review and edit below, then approve or dismiss.
            </p>
            <textarea
              value={editedPrompt}
              onChange={e => setEditedPrompt(e.target.value)}
              className="w-full h-44 bg-slate-900 border border-slate-700 rounded-lg text-xs text-slate-300 font-mono p-3 resize-none focus:outline-none focus:border-purple-500/60"
            />
            <div className="flex gap-2 justify-end">
              <button
                onClick={() => setShowHITL(false)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
              >
                <XCircle size={13} /> Dismiss
              </button>
              <button
                onClick={handleApprove}
                className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs bg-purple-600 hover:bg-purple-500 text-white font-medium transition-colors"
              >
                <CheckCircle size={13} /> Approve & Execute
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Input bar */}
      <div className="px-6 py-4 border-t border-slate-800">
        <div className="flex gap-2 items-center bg-slate-800 rounded-xl px-4 py-2.5">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && sendMessage()}
            placeholder="Describe your product idea..."
            className="flex-1 bg-transparent text-sm text-slate-200 placeholder-slate-500 focus:outline-none"
          />
          <button
            onClick={sendMessage}
            className="text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            <Send size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}
