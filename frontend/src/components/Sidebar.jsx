const NODE_TYPES = [
  {
    type: 'inputNode',
    label: 'Input Node',
    shortDesc: 'Pipeline entry point',
    color: 'var(--node-input-color)',
    bg: 'rgba(59,130,246,0.13)',
    gradient: 'linear-gradient(90deg, #1d4ed8, #3b82f6)',
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12h14M12 5l7 7-7 7"/>
      </svg>
    ),
  },
  {
    type: 'outputNode',
    label: 'Output Node',
    shortDesc: 'Pipeline exit point',
    color: 'var(--node-output-color)',
    bg: 'rgba(16,185,129,0.13)',
    gradient: 'linear-gradient(90deg, #047857, #10b981)',
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><path d="M12 8v8M8 12h8"/>
      </svg>
    ),
  },
  {
    type: 'llmNode',
    label: 'LLM Node',
    shortDesc: 'AI language model',
    color: 'var(--node-llm-color)',
    bg: 'rgba(139,92,246,0.13)',
    gradient: 'linear-gradient(90deg, #6d28d9, #8b5cf6)',
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a7 7 0 0 1 7 7c0 2.38-1.19 4.47-3 5.74V17a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1v-2.26C6.19 13.47 5 11.38 5 9a7 7 0 0 1 7-7z"/>
        <path d="M9 21h6"/>
      </svg>
    ),
  },
  {
    type: 'textNode',
    label: 'Text Node',
    shortDesc: 'Text manipulation',
    color: 'var(--node-text-color)',
    bg: 'rgba(245,158,11,0.13)',
    gradient: 'linear-gradient(90deg, #b45309, #f59e0b)',
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/>
      </svg>
    ),
  },
  {
    type: 'mathNode',
    label: 'Math Node',
    shortDesc: 'Numeric computation',
    color: 'var(--node-math-color)',
    bg: 'rgba(236,72,153,0.13)',
    gradient: 'linear-gradient(90deg, #9d174d, #ec4899)',
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
      </svg>
    ),
  },
]

function Sidebar() {
  const handleDragStart = (e, nodeType) => {
    e.dataTransfer.setData('application/reactflow', nodeType)
    e.dataTransfer.effectAllowed = 'move'
  }

  return (
    <aside className="sidebar">
      {/* Brand */}
      <div className="sidebar__logo">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div
            style={{
              width: 30, height: 30, borderRadius: 6, flexShrink: 0,
              background: 'linear-gradient(135deg, #6d28d9, #3b82f6)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 14, boxShadow: '0 0 14px rgba(139,92,246,0.5)',
            }}
          >
            ⚡
          </div>
          <div>
            <div style={{
              fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 15,
              background: 'linear-gradient(135deg, #1a1a2e 20%, #7c3aed 60%, #2563eb)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              backgroundClip: 'text', letterSpacing: '-0.025em', lineHeight: 1,
            }}>
              PipelineAI
            </div>
            <div style={{
              fontFamily: "'DM Mono', monospace", fontSize: 9.5,
              color: 'var(--text-muted)', letterSpacing: '0.08em',
              textTransform: 'uppercase', marginTop: 3,
            }}>
              Node Library
            </div>
          </div>
        </div>
      </div>

      <div className="sidebar__section-title">Drag to Canvas</div>

      <div className="sidebar__items">
        {NODE_TYPES.map((nt) => (
          <div
            key={nt.type}
            className="sidebar-node-item"
            draggable
            onDragStart={(e) => handleDragStart(e, nt.type)}
          >
            {/* Color accent strip */}
            <div style={{
              position: 'absolute', left: 0, top: 0, bottom: 0, width: 3,
              borderRadius: '99px 0 0 99px',
              background: nt.gradient,
              opacity: 0,
              transition: 'opacity 0.2s ease',
            }} className="sidebar-node-item__accent" />

            <div
              className="sidebar-node-item__icon"
              style={{ background: nt.bg, color: nt.color }}
            >
              {nt.icon}
            </div>
            <div className="sidebar-node-item__info" style={{ flex: 1, minWidth: 0 }}>
              <div className="sidebar-node-item__name">{nt.label}</div>
              <div className="sidebar-node-item__desc">{nt.shortDesc}</div>
            </div>
            <span className="sidebar-node-item__drag-hint">⠿</span>
          </div>
        ))}
      </div>

      {/* Tips */}
      <div className="sidebar__tips">
        <div className="sidebar__tips-title">Quick Tips</div>
        {[
          { icon: '↔', text: 'Drag nodes to canvas' },
          { icon: '◎', text: 'Connect via handles' },
          { icon: '↗', text: 'Click node to inspect' },
          { icon: '⌦', text: 'Delete selected nodes' },
        ].map((tip, i) => (
          <div key={i} className="sidebar__tip">
            <span style={{ width: 14, textAlign: 'center', opacity: 0.5, fontFamily: 'monospace' }}>{tip.icon}</span>
            {tip.text}
          </div>
        ))}
      </div>
    </aside>
  )
}

export default Sidebar
