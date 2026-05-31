import { memo } from 'react'
import { Handle, Position } from '@xyflow/react'

function OutputNode({ data, selected }) {
  return (
    <div className={`pipeline-node node-output ${selected ? 'selected' : ''}`}>
      <div className="pipeline-node__gradient-header node-output-gradient" />

      <div className="pipeline-node__header">
        <div className="pipeline-node__icon-wrap">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7"/>
            <circle cx="5" cy="12" r="2" fill="currentColor" stroke="none"/>
          </svg>
        </div>
        <div>
          <div className="pipeline-node__label">{data.label || 'Output'}</div>
          <div className="pipeline-node__type-badge">sink · exit</div>
        </div>
      </div>

      <div className="pipeline-node__body">
        <p className="pipeline-node__desc">{data.description}</p>

        <div className="pipeline-node__field">
          <label>Output Name</label>
          <input type="text" value={data.outputName || ''} readOnly placeholder="pipeline_output" />
        </div>

        <div className="pipeline-node__field">
          <label>Format</label>
          <div className="node-pill node-pill--green">{data.format || 'text'}</div>
        </div>
      </div>

      <Handle type="target" position={Position.Left} id="input" />
    </div>
  )
}

export default memo(OutputNode)
