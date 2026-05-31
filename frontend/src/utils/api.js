import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:8000',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
})

/**
 * Parse a pipeline by sending nodes and edges to the backend.
 * @param {Array} nodes - ReactFlow node objects
 * @param {Array} edges - ReactFlow edge objects
 * @returns {Promise<{status: string, num_nodes: number, num_edges: number, message: string}>}
 */
export async function parsePipeline(nodes, edges) {
  const payload = {
    nodes: nodes.map((n) => ({
      id: n.id,
      type: n.type,
      data: n.data,
      position: n.position,
    })),
    edges: edges.map((e) => ({
      id: e.id,
      source: e.source,
      target: e.target,
      sourceHandle: e.sourceHandle || null,
      targetHandle: e.targetHandle || null,
    })),
  }

  const response = await api.post('/pipelines/parse', payload)
  return response.data
}

export default api
