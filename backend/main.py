from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Any, Dict, List, Optional
import json

app = FastAPI(title="PipelineAI Backend", version="1.0.0")

# Enable CORS for frontend dev servers
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://localhost:5173",
        "http://127.0.0.1:3000",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class NodeData(BaseModel):
    id: str
    type: Optional[str] = None
    data: Optional[Dict[str, Any]] = None
    position: Optional[Dict[str, float]] = None


class EdgeData(BaseModel):
    id: str
    source: str
    target: str
    sourceHandle: Optional[str] = None
    targetHandle: Optional[str] = None


class PipelinePayload(BaseModel):
    nodes: List[NodeData]
    edges: List[EdgeData]


@app.get("/")
async def root():
    return {"message": "PipelineAI Backend is running", "version": "1.0.0"}


@app.get("/pipelines/parse")
async def parse_pipeline_get(pipeline: str):
    """Legacy GET endpoint for pipeline parsing."""
    try:
        data = json.loads(pipeline)
        nodes = data.get("nodes", [])
        edges = data.get("edges", [])
        return {
            "status": "parsed",
            "num_nodes": len(nodes),
            "num_edges": len(edges),
        }
    except json.JSONDecodeError:
        raise HTTPException(status_code=400, detail="Invalid JSON in pipeline parameter")


@app.post("/pipelines/parse")
async def parse_pipeline(payload: PipelinePayload):
    """Parse a pipeline and return statistics."""
    num_nodes = len(payload.nodes)
    num_edges = len(payload.edges)

    # Basic validation: check for disconnected nodes (warning only)
    node_ids = {node.id for node in payload.nodes}
    warnings = []

    for edge in payload.edges:
        if edge.source not in node_ids:
            warnings.append(f"Edge {edge.id} references unknown source node {edge.source}")
        if edge.target not in node_ids:
            warnings.append(f"Edge {edge.id} references unknown target node {edge.target}")

    # Check for isolated nodes (no connections)
    connected_nodes = set()
    for edge in payload.edges:
        connected_nodes.add(edge.source)
        connected_nodes.add(edge.target)

    isolated_count = len(node_ids - connected_nodes) if num_nodes > 0 else 0

    return {
        "status": "parsed",
        "num_nodes": num_nodes,
        "num_edges": num_edges,
        "isolated_nodes": isolated_count,
        "warnings": warnings,
        "message": f"Pipeline with {num_nodes} nodes and {num_edges} connections parsed successfully.",
    }


@app.get("/health")
async def health_check():
    return {"status": "healthy"}
