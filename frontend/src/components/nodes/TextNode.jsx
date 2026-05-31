import { memo } from 'react'
import { Handle, Position } from '@xyflow/react'

function TextNode({ data, selected }) {
  return (
    <div className={`pipeline-node node-text ${selected ? 'selected' : ''}`}>
      <div className="pipeline-node__gradient-header node-text-gradient" />

      <div className="pipeline-node__header">
        <div className="pipeline-node__icon-wrap">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="4 7 4 4 20 4 20 7"/>
            <line x1="9" y1="20" x2="15" y2="20"/>
            <line x1="12" y1="4" x2="12" y2="20"/>
          </svg>
        </div>
        <div>
          <div className="pipeline-node__label">{data.label || 'Text'}</div>
          <div className="pipeline-node__type-badge">text · string</div>
        </div>
        <div className="node-pill node-pill--orange" style={{ marginLeft: 'auto', fontSize: 10 }}>
          {data.operation || 'passthrough'}
        </div>
      </div>

      <div className="pipeline-node__body">
        <p className="pipeline-node__desc">{data.description}</p>

        <div className="pipeline-node__field">
          <label>Content</label>
          <textarea value={data.content || ''} readOnly rows={3} style={{ maxHeight: '70px' }} />
        </div>
      </div>

      <Handle type="target" position={Position.Left} id="input" />
      <Handle type="source" position={Position.Right} id="output" />
    </div>
  )
}

export default memo(TextNode)
