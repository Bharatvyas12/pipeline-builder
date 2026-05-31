import React, { useCallback, useRef, useState } from 'react'
import {
  ReactFlow,
  Background,
  BackgroundVariant,
  Controls,
  SelectionMode,
  ReactFlowProvider,
} from '@xyflow/react'
import '@xyflow/react/dist/style.css'

import usePipelineStore from './hooks/usePipelineStore'
import Sidebar from './components/Sidebar'
import Toolbar from './components/Toolbar'
import NodePanel from './components/NodePanel'

import InputNode from './components/nodes/InputNode'
import OutputNode from './components/nodes/OutputNode'
import LLMNode from './components/nodes/LLMNode'
import TextNode from './components/nodes/TextNode'
import MathNode from './components/nodes/MathNode'

/* ─── React Flow node type registry ──────────────────── */
const nodeTypes = {
  inputNode: InputNode,
  outputNode: OutputNode,
  llmNode: LLMNode,
  textNode: TextNode,
  mathNode: MathNode,
}

/* ─── SVG gradient defs for edges ────────────────────── */
function EdgeGradientDefs() {
  return (
    <svg style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }}>
      <defs>
        <linearGradient id="edgeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#8b5cf6" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>
        <linearGradient id="edgeGradientActive" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#a78bfa" />
          <stop offset="100%" stopColor="#60a5fa" />
        </linearGradient>
        {/* Animated gradient for selected/hovered edges */}
        <linearGradient id="edgeGradientHot" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#c084fc" />
          <stop offset="50%" stopColor="#818cf8" />
          <stop offset="100%" stopColor="#38bdf8" />
        </linearGradient>
      </defs>
    </svg>
  )
}

/* ─── Canvas radial glow overlay ─────────────────────── */
function CanvasGlow() {
  return (
    <div className="canvas-glow" aria-hidden="true" />
  )
}

/* ─── Drop hint when canvas is empty ─────────────────── */
function CanvasHint({ visible }) {
  if (!visible) return null
  return (
    <div className="canvas-drop-hint" aria-hidden="true">
      <div className="canvas-drop-hint__icon">⚡</div>
      <div className="canvas-drop-hint__text">Drop nodes here to begin</div>
      <div className="canvas-drop-hint__sub">
        Drag from the sidebar panel on the left
      </div>
    </div>
  )
}

/* ─── Canvas component ───────────────────────────────── */
function PipelineCanvas() {
  const reactFlowWrapper = useRef(null)
  const [reactFlowInstance, setReactFlowInstance] = useState(null)

  const nodes = usePipelineStore((s) => s.nodes)
  const edges = usePipelineStore((s) => s.edges)
  const onNodesChange = usePipelineStore((s) => s.onNodesChange)
  const onEdgesChange = usePipelineStore((s) => s.onEdgesChange)
  const onConnect = usePipelineStore((s) => s.onConnect)
  const addNode = usePipelineStore((s) => s.addNode)
  const setSelectedNode = usePipelineStore((s) => s.setSelectedNode)

  const onDragOver = useCallback((e) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
  }, [])

  const onDrop = useCallback(
    (e) => {
      e.preventDefault()
      const nodeType = e.dataTransfer.getData('application/reactflow')
      if (!nodeType || !reactFlowInstance) return

      const rect = reactFlowWrapper.current.getBoundingClientRect()
      const position = reactFlowInstance.screenToFlowPosition({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      })

      addNode(nodeType, position)
    },
    [reactFlowInstance, addNode]
  )

  const onNodeClick = useCallback(
    (_, node) => { setSelectedNode(node.id) },
    [setSelectedNode]
  )

  const onPaneClick = useCallback(() => {
    setSelectedNode(null)
  }, [setSelectedNode])

  return (
    <div
      ref={reactFlowWrapper}
      className="canvas-wrap"
      onDragOver={onDragOver}
      onDrop={onDrop}
    >
      <EdgeGradientDefs />
      <CanvasGlow />
      <CanvasHint visible={nodes.length === 0} />

      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onInit={setReactFlowInstance}
        onNodeClick={onNodeClick}
        onPaneClick={onPaneClick}
        nodeTypes={nodeTypes}
        selectionMode={SelectionMode.Partial}
        fitView
        fitViewOptions={{ padding: 0.3, maxZoom: 1.2 }}
        minZoom={0.2}
        maxZoom={2.5}
        defaultEdgeOptions={{
          animated: true,
          style: { stroke: 'url(#edgeGradient)', strokeWidth: 2 },
        }}
        proOptions={{ hideAttribution: true }}
        style={{ background: 'transparent' }}
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={28}
          size={1.4}
          color="rgba(109,40,217,0.18)"
        />
        <Controls
          showInteractive={false}
          style={{ bottom: 24, left: 24 }}
        />
      </ReactFlow>
    </div>
  )
}

/* ─── Root App ────────────────────────────────────────── */
function App() {
  return (
    <ReactFlowProvider>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          width: '100vw',
          height: '100vh',
          overflow: 'hidden',
          background: 'var(--bg-canvas)',
        }}
      >
        <Toolbar />
        <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
          <Sidebar />
          <PipelineCanvas />
          <NodePanel />
        </div>
      </div>
    </ReactFlowProvider>
  )
}

export default App
