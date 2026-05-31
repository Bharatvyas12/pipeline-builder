import { memo } from 'react'
import { Handle, Position } from '@xyflow/react'

function LLMNode({ data, selected }) {
  return (
    <div className={`pipeline-node node-llm ${selected ? 'selected' : ''}`}>
      <div className="pipeline-node__gradient-header node-llm-gradient" />

      <div className="pipeline-node__header">
        <div className="pipeline-node__icon-wrap">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2a7 7 0 0 1 7 7c0 2.38-1.19 4.47-3 5.74V17a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1v-2.26C6.19 13.47 5 11.38 5 9a7 7 0 0 1 7-7z"/>
            <path d="M9 21h6M10 17v4M14 17v4"/>
          </svg>
        </div>
        <div>
          <div className="pipeline-node__label">{data.label || 'LLM'}</div>
          <div className="pipeline-node__type-badge">ai · language model</div>
        </div>
        <div className="pipeline-node__model-badge">{data.model || 'gpt-4o'}</div>
      </div>

      <div className="pipeline-node__body">
        <p className="pipeline-node__desc">{data.description}</p>

        <div className="pipeline-node__field">
          <label>Temperature</label>
          <div className="node-range-display">
            <div
              className="node-range-fill node-range-fill--purple"
              style={{ width: `${((data.temperature ?? 0.7) / 2) * 100}%` }}
            />
            <span>{data.temperature ?? 0.7}</span>
          </div>
        </div>

        <div className="pipeline-node__field">
          <label>System Prompt</label>
          <textarea value={data.systemPrompt || ''} readOnly rows={2} style={{ maxHeight: '52px' }} />
        </div>
      </div>

      {/* Two input handles: prompt (top) and context (bottom) */}
      <Handle type="target" position={Position.Left} id="prompt" style={{ top: '38%' }} />
      <Handle type="target" position={Position.Left} id="context" style={{ top: '62%' }} />
      <Handle type="source" position={Position.Right} id="response" />
    </div>
  )
}

export default memo(LLMNode)
