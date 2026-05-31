import { useState } from 'react'
import usePipelineStore from '../hooks/usePipelineStore'
import { parsePipeline } from '../utils/api'

function ResultModal({ result, error, onClose, onRetry, loading }) {
  if (!result && !error && !loading) return null

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`modal ${result ? 'success' : error ? 'error' : ''}`}>
        {loading ? (
          <>
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: '50%',
                background: 'rgba(139, 92, 246, 0.12)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 20px',
              }}
            >
              <div className="spinner" style={{ width: 28, height: 28, border: '3px solid rgba(139,92,246,0.2)', borderTopColor: 'var(--accent-purple)' }} />
            </div>
            <div className="modal__title" style={{ color: 'var(--text-primary)' }}>
              Running Pipeline...
            </div>
            <div className="modal__message">
              Sending pipeline to the backend for analysis.
            </div>
          </>
        ) : result ? (
          <>
            <div className="modal__icon">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <polyline
                  points="6,17 13,24 26,10"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                  strokeDasharray="48"
                  strokeDashoffset="48"
                  style={{ animation: 'checkmarkDraw 0.6s cubic-bezier(0.65,0,0.35,1) 0.1s forwards' }}
                />
              </svg>
            </div>
            <div className="modal__title">Pipeline Parsed!</div>
            <div className="modal__message">{result.message}</div>
            <div className="modal__stats">
              <div className="modal__stat">
                <div className="modal__stat-value">{result.num_nodes}</div>
                <div className="modal__stat-label">Nodes</div>
              </div>
              <div className="modal__stat">
                <div className="modal__stat-value">{result.num_edges}</div>
                <div className="modal__stat-label">Connections</div>
              </div>
              {result.isolated_nodes > 0 && (
                <div className="modal__stat">
                  <div className="modal__stat-value" style={{ color: 'var(--accent-orange)' }}>
                    {result.isolated_nodes}
                  </div>
                  <div className="modal__stat-label">Isolated</div>
                </div>
              )}
            </div>
            <div className="modal__actions">
              <button className="btn btn-primary" onClick={onClose}>
                Done ✓
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="modal__icon">⚠️</div>
            <div className="modal__title">Pipeline Error</div>
            <div className="modal__message">
              {error?.message || 'Failed to connect to backend. Make sure the server is running on port 8000.'}
            </div>
            <div className="modal__actions">
              <button className="btn btn-ghost" onClick={onClose}>
                Dismiss
              </button>
              <button className="btn btn-primary" onClick={onRetry}>
                Retry ↺
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

function Toolbar() {
  const nodes = usePipelineStore((s) => s.nodes)
  const edges = usePipelineStore((s) => s.edges)
  const clearCanvas = usePipelineStore((s) => s.clearCanvas)

  const [modalState, setModalState] = useState({
    open: false,
    loading: false,
    result: null,
    error: null,
  })

  const runPipeline = async () => {
    setModalState({ open: true, loading: true, result: null, error: null })
    try {
      const result = await parsePipeline(nodes, edges)
      setModalState({ open: true, loading: false, result, error: null })
    } catch (err) {
      setModalState({ open: true, loading: false, result: null, error: err })
    }
  }

  const handleClear = () => {
    if (nodes.length === 0 && edges.length === 0) return
    if (window.confirm('Clear the entire canvas? This cannot be undone.')) {
      clearCanvas()
    }
  }

  const closeModal = () =>
    setModalState({ open: false, loading: false, result: null, error: null })

  return (
    <>
      <header className="toolbar">
        {/* Logo */}
        <div className="toolbar__logo">
          <div className="toolbar__logo-icon">⚡</div>
          <span className="toolbar__logo-name">PipelineAI</span>
        </div>

        <div className="toolbar__divider" />

        {/* Stats */}
        <div className="toolbar__stats">
          <div className="stat-badge">
            <span className="stat-dot" style={{ background: 'var(--accent-purple)', boxShadow: '0 0 6px var(--accent-purple)' }} />
            Nodes: <span>{nodes.length}</span>
          </div>
          <div className="stat-badge">
            <span className="stat-dot" style={{ background: 'var(--accent-blue)', boxShadow: '0 0 6px var(--accent-blue)' }} />
            Connections: <span>{edges.length}</span>
          </div>
        </div>

        <div style={{ flex: 1 }} />

        {/* Actions */}
        <div className="toolbar__actions">
          <button
            className="btn btn-ghost"
            onClick={handleClear}
            disabled={nodes.length === 0 && edges.length === 0}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
            </svg>
            Clear Canvas
          </button>

          <div className="toolbar__divider" />

          <button
            className="btn btn-primary"
            onClick={runPipeline}
            disabled={modalState.loading}
          >
            {modalState.loading ? (
              <>
                <div className="spinner" style={{ width: 13, height: 13, borderWidth: 2 }} />
                Running…
              </>
            ) : (
              <>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                  <polygon points="5 3 19 12 5 21 5 3"/>
                </svg>
                Run Pipeline
              </>
            )}
          </button>
        </div>
      </header>


      {modalState.open && (
        <ResultModal
          result={modalState.result}
          error={modalState.error}
          loading={modalState.loading}
          onClose={closeModal}
          onRetry={runPipeline}
        />
      )}
    </>
  )
}

export default Toolbar
