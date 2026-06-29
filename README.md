# VectorShift Pipeline Builder

A no-code AI pipeline builder — drag, connect, and validate workflows visually.

Built with React + FastAPI as part of the VectorShift technical assessment.

## Features

- **9 Node Types** — Input, Output, LLM, Text, Web Search, IfElse, Connections, File Converter, Database
- **BaseNode Abstraction** — all nodes built from a single reusable component
- **Dynamic Handles** — Text node detects `{{variable}}` patterns and creates handles automatically
- **Auto-resize Textarea** — Text node resizes as you type
- **DAG Validation** — Submit pipeline to backend; detects cycles via DFS

## Setup

### Frontend
```bash
cd frontend
npm install
npm start
```
Runs at http://localhost:3000

### Backend
```bash
cd backend
pip install fastapi uvicorn
uvicorn main:app --reload
```
Runs at http://localhost:8000

> Both must run simultaneously for Submit to work.

## Tech Stack
- **Frontend:** React, ReactFlow
- **Backend:** Python, FastAPI