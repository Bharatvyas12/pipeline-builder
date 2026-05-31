import { memo } from 'react'
import { Handle, Position } from '@xyflow/react'

function InputNode({ data, selected }) {
  return (
    <div className={`pipeline-node node-input ${selected ? 'selected' : ''}`}>
      {/* Gradient header strip */}
      <div className="pipeline-node__gradient-header node-input-gradient" />

      <div className="pipeline-node__header">
        <div className="pipeline-node__icon-wrap">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </div>
        <div>
          <div className="pipeline-node__label">{data.label || 'Input'}</div>
          <div className="pipeline-node__type-badge">source · entry</div>
        </div>
      </div>

      <div className="pipeline-node__body">
        <p className="pipeline-node__desc">{data.description}</p>

        <div className="pipeline-node__field">
          <label>Variable Name</label>
          <input type="text" value={data.inputName || ''} readOnly placeholder="input_var" />
        </div>

        <div className="pipeline-node__field">
          <label>Data Type</label>
          <div className="node-pill node-pill--blue">{data.dataType || 'text'}</div>
        </div>
      </div>

      <Handle type="source" position={Position.Right} id="output" />
    </div>
  )
}

export default memo(InputNode)
