import { create } from 'zustand'
import {
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
} from '@xyflow/react'

let nodeIdCounter = 1

function generateNodeId() {
  return `node_${nodeIdCounter++}_${Date.now()}`
}

const defaultNodeData = {
  inputNode: {
    label: 'Input',
    description: 'Pipeline entry point. Receives data from external sources.',
    inputName: 'user_input',
    dataType: 'text',
  },
  outputNode: {
    label: 'Output',
    description: 'Pipeline exit point. Delivers the final result.',
    outputName: 'pipeline_output',
    format: 'text',
  },
  llmNode: {
    label: 'LLM',
    description: 'Calls a large language model to generate or transform text.',
    model: 'gpt-4o',
    temperature: 0.7,
    maxTokens: 512,
    systemPrompt: 'You are a helpful assistant.',
  },
  textNode: {
    label: 'Text',
    description: 'Stores or transforms a text value in the pipeline.',
    content: 'Enter your text here...',
    operation: 'passthrough',
  },
  mathNode: {
    label: 'Math',
    description: 'Performs mathematical operations on numeric values.',
    operation: 'add',
    value: 0,
  },
}

const usePipelineStore = create((set, get) => ({
  nodes: [],
  edges: [],
  selectedNodeId: null,

  // ── Node changes (drag, select, remove) ──────────────────
  onNodesChange: (changes) => {
    set({ nodes: applyNodeChanges(changes, get().nodes) })
  },

  // ── Edge changes (remove) ─────────────────────────────────
  onEdgesChange: (changes) => {
    set({ edges: applyEdgeChanges(changes, get().edges) })
  },

  // ── Connect two handles ───────────────────────────────────
  onConnect: (connection) => {
    const edge = {
      ...connection,
      id: `edge_${Date.now()}`,
      animated: true,
      style: { stroke: 'url(#edgeGradient)', strokeWidth: 2 },
      className: 'animated-edge',
    }
    set({ edges: addEdge(edge, get().edges) })
  },

  // ── Add a new node from sidebar drop ─────────────────────
  addNode: (type, position) => {
    const id = generateNodeId()
    const data = { ...defaultNodeData[type] }

    const newNode = {
      id,
      type,
      position,
      data,
      selected: false,
    }

    set({ nodes: [...get().nodes, newNode] })
    return id
  },

  // ── Select a node ─────────────────────────────────────────
  setSelectedNode: (nodeId) => {
    set({ selectedNodeId: nodeId })
  },

  // ── Update node data (from panel) ─────────────────────────
  updateNodeData: (nodeId, newData) => {
    set({
      nodes: get().nodes.map((n) =>
        n.id === nodeId ? { ...n, data: { ...n.data, ...newData } } : n
      ),
    })
  },

  // ── Delete a node and its connected edges ─────────────────
  deleteNode: (nodeId) => {
    set({
      nodes: get().nodes.filter((n) => n.id !== nodeId),
      edges: get().edges.filter(
        (e) => e.source !== nodeId && e.target !== nodeId
      ),
      selectedNodeId: get().selectedNodeId === nodeId ? null : get().selectedNodeId,
    })
  },

  // ── Clear the entire canvas ───────────────────────────────
  clearCanvas: () => {
    set({ nodes: [], edges: [], selectedNodeId: null })
  },

  // ── Getters ───────────────────────────────────────────────
  getSelectedNode: () => {
    const { nodes, selectedNodeId } = get()
    return nodes.find((n) => n.id === selectedNodeId) || null
  },
}))

export default usePipelineStore
