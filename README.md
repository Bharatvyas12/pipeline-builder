# PipelineAI — Visual AI Pipeline Builder

A professional, dark-themed pipeline builder web application built with React, React Flow (xyflow), and FastAPI. Drag nodes onto a canvas, connect them with animated edges, and run your pipeline through a backend API.

---

## 🚀 Quick Start

### Backend (FastAPI)

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

The backend will be available at: http://localhost:8000

### Frontend (React + Vite)

```bash
cd frontend
npm install
npm run dev
```

The frontend will be available at: http://localhost:5173

---

## 📁 Project Structure

```
builder pipeline/
├── backend/
│   ├── main.py              ← FastAPI app with /pipelines/parse endpoint
│   └── requirements.txt     ← Python dependencies
│
└── frontend/
    ├── index.html           ← HTML entry with SEO meta & Google Fonts
    ├── vite.config.js       ← Vite + Tailwind plugin config
    ├── package.json
    └── src/
        ├── main.jsx         ← React entry point
        ├── App.jsx          ← Root layout: Toolbar + Sidebar + Canvas + Panel
        ├── index.css        ← Global design tokens, animations, component styles
        │
        ├── components/
        │   ├── Sidebar.jsx  ← Draggable node library panel (left)
        │   ├── Toolbar.jsx  ← Top bar with stats and Run Pipeline button
        │   ├── NodePanel.jsx ← Right panel: node config inspector
        │   └── nodes/
        │       ├── InputNode.jsx  ← Pipeline entry (blue glow)
        │       ├── OutputNode.jsx ← Pipeline exit (green glow)
        │       ├── LLMNode.jsx    ← AI language model (purple glow)
        │       ├── TextNode.jsx   ← Text processor (orange glow)
        │       └── MathNode.jsx   ← Math operations (pink glow)
        │
        ├── hooks/
        │   └── usePipelineStore.js ← Zustand store: nodes, edges, selection
        │
        └── utils/
            └── api.js       ← Axios client for /pipelines/parse
```

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| **5 Node Types** | Input, Output, LLM, Text, Math — each with unique color glows |
| **Drag & Drop** | Drag from sidebar panel onto canvas to place nodes |
| **Visual Connections** | Connect node handles with animated gradient edges |
| **Node Inspector** | Click any node to see & edit its config in the right panel |
| **Run Pipeline** | Sends nodes + edges to FastAPI backend, shows result modal |
| **Clear Canvas** | Wipe all nodes and edges with one click |
| **Minimap** | Navigational overview in the bottom-right corner |
| **Glass Morphism** | Frosted glass nodes with glow borders |
| **Ambient Particles** | Subtle floating dots on the canvas background |

---

## 🔌 API

### `POST /pipelines/parse`

**Request body:**
```json
{
  "nodes": [
    { "id": "node_1", "type": "inputNode", "data": {...}, "position": {"x": 100, "y": 200} }
  ],
  "edges": [
    { "id": "edge_1", "source": "node_1", "target": "node_2" }
  ]
}
```

**Response:**
```json
{
  "status": "parsed",
  "num_nodes": 3,
  "num_edges": 2,
  "isolated_nodes": 0,
  "warnings": [],
  "message": "Pipeline with 3 nodes and 2 connections parsed successfully."
}
```

---

## 🎨 Design System

- **Primary Font**: Geist (body), Syne (headings/logo), DM Mono (code/labels)
- **Base Color**: `#080811` canvas, `#0e0e1c` surface, `#14142a` elevated
- **Accent Colors**: Purple (#8b5cf6), Blue (#3b82f6), Green (#10b981), Orange (#f59e0b), Pink (#ec4899)
- **Animations**: Spring-physics node drop, gradient edge dash, checkmark draw, modal spring

---

## 🛠 Tech Stack

- **Frontend**: React 18 + Vite 6
- **Canvas**: @xyflow/react (React Flow)
- **State**: Zustand
- **HTTP**: Axios
- **Styling**: Vanilla CSS with CSS custom properties + Tailwind CSS v4
- **Backend**: FastAPI + Uvicorn (Python)

---

## 📝 Node Types

| Node | Color | Inputs | Outputs | Purpose |
|------|-------|--------|---------|---------|
| **Input** | 🔵 Blue | — | 1 | Pipeline data entry point |
| **Output** | 🟢 Green | 1 | — | Pipeline result delivery |
| **LLM** | 🟣 Purple | 2 (prompt, context) | 1 (response) | AI text generation |
| **Text** | 🟠 Orange | 1 | 1 | Text manipulation/template |
| **Math** | 🩷 Pink | 2 (a, b) | 1 (result) | Numeric computation |
