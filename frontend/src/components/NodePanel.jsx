import usePipelineStore from '../hooks/usePipelineStore'

const NODE_META = {
  inputNode: {
    icon: '⬅️',
    color: 'var(--node-input-color)',
    bg: 'rgba(59, 130, 246, 0.15)',
    label: 'Input Node',
  },
  outputNode: {
    icon: '➡️',
    color: 'var(--node-output-color)',
    bg: 'rgba(16, 185, 129, 0.15)',
    label: 'Output Node',
  },
  llmNode: {
    icon: '🧠',
    color: 'var(--node-llm-color)',
    bg: 'rgba(139, 92, 246, 0.15)',
    label: 'LLM Node',
  },
  textNode: {
    icon: '📝',
    color: 'var(--node-text-color)',
    bg: 'rgba(245, 158, 11, 0.15)',
    label: 'Text Node',
  },
  mathNode: {
    icon: '🔢',
    color: 'var(--node-math-color)',
    bg: 'rgba(236, 72, 153, 0.15)',
    label: 'Math Node',
  },
}

/* ─── Shared field components ─────────────────────────── */
function PanelField({ label, children }) {
  return (
    <div className="panel-field">
      <label>{label}</label>
      {children}
    </div>
  )
}

/* ─── Type-specific configuration panels ─────────────── */
function InputConfig({ data, onChange }) {
  return (
    <>
      <div className="panel-section-title">Configuration</div>
      <PanelField label="Variable Name">
        <input
          type="text"
          value={data.inputName || ''}
          onChange={(e) => onChange({ inputName: e.target.value })}
          placeholder="user_input"
        />
      </PanelField>
      <PanelField label="Data Type">
        <select
          value={data.dataType || 'text'}
          onChange={(e) => onChange({ dataType: e.target.value })}
        >
          <option value="text">Text</option>
          <option value="number">Number</option>
          <option value="boolean">Boolean</option>
          <option value="json">JSON</option>
          <option value="file">File</option>
        </select>
      </PanelField>
    </>
  )
}

function OutputConfig({ data, onChange }) {
  return (
    <>
      <div className="panel-section-title">Configuration</div>
      <PanelField label="Output Name">
        <input
          type="text"
          value={data.outputName || ''}
          onChange={(e) => onChange({ outputName: e.target.value })}
          placeholder="pipeline_output"
        />
      </PanelField>
      <PanelField label="Format">
        <select
          value={data.format || 'text'}
          onChange={(e) => onChange({ format: e.target.value })}
        >
          <option value="text">Text</option>
          <option value="json">JSON</option>
          <option value="markdown">Markdown</option>
          <option value="html">HTML</option>
        </select>
      </PanelField>
    </>
  )
}

function LLMConfig({ data, onChange }) {
  return (
    <>
      <div className="panel-section-title">Model Settings</div>
      <PanelField label="Model">
        <select
          value={data.model || 'gpt-4o'}
          onChange={(e) => onChange({ model: e.target.value })}
        >
          <option value="gpt-4o">GPT-4o</option>
          <option value="gpt-4-turbo">GPT-4 Turbo</option>
          <option value="gpt-3.5-turbo">GPT-3.5 Turbo</option>
          <option value="claude-3-5-sonnet">Claude 3.5 Sonnet</option>
          <option value="claude-3-haiku">Claude 3 Haiku</option>
          <option value="gemini-2.0-flash">Gemini 2.0 Flash</option>
          <option value="llama-3-70b">Llama 3 70B</option>
        </select>
      </PanelField>
      <PanelField label={`Temperature: ${data.temperature ?? 0.7}`}>
        <input
          type="range"
          min="0"
          max="2"
          step="0.1"
          value={data.temperature ?? 0.7}
          onChange={(e) => onChange({ temperature: parseFloat(e.target.value) })}
          style={{ width: '100%', accentColor: 'var(--accent-purple)' }}
        />
      </PanelField>
      <PanelField label="Max Tokens">
        <input
          type="number"
          value={data.maxTokens || 512}
          min={1}
          max={8192}
          onChange={(e) => onChange({ maxTokens: parseInt(e.target.value) })}
        />
      </PanelField>
      <div className="panel-section-title" style={{ marginTop: 4 }}>Prompt</div>
      <PanelField label="System Prompt">
        <textarea
          value={data.systemPrompt || ''}
          rows={4}
          onChange={(e) => onChange({ systemPrompt: e.target.value })}
          placeholder="You are a helpful assistant..."
        />
      </PanelField>
    </>
  )
}

function TextConfig({ data, onChange }) {
  return (
    <>
      <div className="panel-section-title">Configuration</div>
      <PanelField label="Operation">
        <select
          value={data.operation || 'passthrough'}
          onChange={(e) => onChange({ operation: e.target.value })}
        >
          <option value="passthrough">Passthrough</option>
          <option value="uppercase">Uppercase</option>
          <option value="lowercase">Lowercase</option>
          <option value="trim">Trim</option>
          <option value="reverse">Reverse</option>
          <option value="template">Template</option>
        </select>
      </PanelField>
      <PanelField label="Content">
        <textarea
          value={data.content || ''}
          rows={5}
          onChange={(e) => onChange({ content: e.target.value })}
          placeholder="Enter text content or template..."
        />
      </PanelField>
    </>
  )
}

function MathConfig({ data, onChange }) {
  return (
    <>
      <div className="panel-section-title">Configuration</div>
      <PanelField label="Operation">
        <select
          value={data.operation || 'add'}
          onChange={(e) => onChange({ operation: e.target.value })}
        >
          <option value="add">Add (+)</option>
          <option value="subtract">Subtract (−)</option>
          <option value="multiply">Multiply (×)</option>
          <option value="divide">Divide (÷)</option>
          <option value="power">Power (^)</option>
          <option value="modulo">Modulo (%)</option>
          <option value="sqrt">Square Root (√)</option>
          <option value="abs">Absolute Value (|x|)</option>
        </select>
      </PanelField>
      <PanelField label="Operand B (constant)">
        <input
          type="number"
          value={data.value ?? 0}
          step="any"
          onChange={(e) => onChange({ value: parseFloat(e.target.value) })}
        />
      </PanelField>
    </>
  )
}

const CONFIG_PANELS = {
  inputNode: InputConfig,
  outputNode: OutputConfig,
  llmNode: LLMConfig,
  textNode: TextConfig,
  mathNode: MathConfig,
}

/* ─── Main NodePanel ──────────────────────────────────── */
function NodePanel() {
  const selectedNode = usePipelineStore((s) => s.getSelectedNode())
  const updateNodeData = usePipelineStore((s) => s.updateNodeData)
  const deleteNode = usePipelineStore((s) => s.deleteNode)

  if (!selectedNode) {
    return (
      <aside className="node-panel">
        <div className="node-panel__header">
          <div className="node-panel__title">Inspector</div>
          <div className="node-panel__name" style={{ fontSize: 14, color: 'var(--text-muted)', fontWeight: 400 }}>
            No node selected
          </div>
        </div>
        <div className="node-panel__empty">
          <div className="node-panel__empty-icon">🎯</div>
          <div className="node-panel__empty-text">
            Click any node on the canvas to inspect and configure it.
          </div>
          <div
            style={{
              marginTop: 16,
              padding: '10px 14px',
              borderRadius: 'var(--radius-md)',
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border-subtle)',
              fontSize: 12,
              color: 'var(--text-muted)',
              fontFamily: "'DM Mono', monospace",
              textAlign: 'left',
              lineHeight: 1.8,
            }}
          >
            <div>⬅ Drag nodes from sidebar</div>
            <div>🔗 Connect via handles</div>
            <div>🖱 Click to configure</div>
            <div>▶ Run to parse pipeline</div>
          </div>
        </div>
      </aside>
    )
  }

  const meta = NODE_META[selectedNode.type] || {}
  const ConfigPanel = CONFIG_PANELS[selectedNode.type]

  const handleDataChange = (newData) => {
    updateNodeData(selectedNode.id, newData)
  }

  return (
    <aside className="node-panel">
      {/* Header */}
      <div className="node-panel__header">
        <div className="node-panel__title">Node Inspector</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 8,
              background: meta.bg,
              color: meta.color,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 20,
              flexShrink: 0,
            }}
          >
            {meta.icon}
          </div>
          <div className="node-panel__name">{selectedNode.data.label || meta.label}</div>
        </div>
        <div
          className="type-badge"
          style={{
            background: meta.bg,
            color: meta.color,
            border: `1px solid ${meta.color}30`,
          }}
        >
          {meta.icon} {meta.label}
        </div>
      </div>

      {/* Body */}
      <div className="node-panel__body">
        {/* General */}
        <div className="panel-section-title">General</div>

        <PanelField label="Node Label">
          <input
            type="text"
            value={selectedNode.data.label || ''}
            onChange={(e) => handleDataChange({ label: e.target.value })}
            placeholder="Node name..."
          />
        </PanelField>

        <PanelField label="Description">
          <textarea
            value={selectedNode.data.description || ''}
            rows={2}
            onChange={(e) => handleDataChange({ description: e.target.value })}
            placeholder="Describe this node..."
          />
        </PanelField>

        {/* Type-specific config */}
        {ConfigPanel && (
          <ConfigPanel
            data={selectedNode.data}
            onChange={handleDataChange}
          />
        )}

        {/* Node ID (read-only) */}
        <div className="panel-section-title">Metadata</div>
        <PanelField label="Node ID">
          <input
            type="text"
            value={selectedNode.id}
            readOnly
            style={{ opacity: 0.5, cursor: 'not-allowed', fontFamily: "'DM Mono', monospace", fontSize: 11 }}
          />
        </PanelField>
      </div>

      {/* Footer: Delete */}
      <div className="node-panel__footer">
        <button
          className="btn btn-danger"
          style={{ width: '100%', justifyContent: 'center' }}
          onClick={() => deleteNode(selectedNode.id)}
        >
          🗑 Delete Node
        </button>
      </div>
    </aside>
  )
}

export default NodePanel
