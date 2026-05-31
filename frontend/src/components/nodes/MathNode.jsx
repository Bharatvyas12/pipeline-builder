import { memo } from 'react'
import { Handle, Position } from '@xyflow/react'

const OP_SYMBOLS = { add: '+', subtract: '−', multiply: '×', divide: '÷', power: '^', modulo: '%', sqrt: '√', abs: '|x|' }

function MathNode({ data, selected }) {
  const op = data.operation || 'add'
  const sym = OP_SYMBOLS[op] || '+'

  return (
    <div className={`pipeline-node node-math ${selected ? 'selected' : ''}`}>
      <div className="pipeline-node__gradient-header node-math-gradient" />

      <div className="pipeline-node__header">
        <div className="pipeline-node__icon-wrap">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19"/>
            <line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
        </div>
        <div>
          <div className="pipeline-node__label">{data.label || 'Math'}</div>
          <div className="pipeline-node__type-badge">math · compute</div>
        </div>
        <div
          className="node-op-badge"
          style={{ background: 'rgba(236,72,153,0.15)', color: 'var(--node-math-color)', border: '1px solid rgba(236,72,153,0.3)' }}
        >
          {sym}
        </div>
      </div>

      <div className="pipeline-node__body">
        <p className="pipeline-node__desc">{data.description}</p>

        <div className="pipeline-node__field">
          <label>Operation</label>
          <input type="text" value={op} readOnly />
        </div>

        <div className="pipeline-node__field">
          <label>Constant (B)</label>
          <input type="text" value={data.value ?? 0} readOnly />
        </div>
      </div>

      {/* A and B inputs on left, result on right */}
      <Handle type="target" position={Position.Left} id="a" style={{ top: '38%' }} />
      <Handle type="target" position={Position.Left} id="b" style={{ top: '62%' }} />
      <Handle type="source" position={Position.Right} id="result" />
    </div>
  )
}

export default memo(MathNode)
