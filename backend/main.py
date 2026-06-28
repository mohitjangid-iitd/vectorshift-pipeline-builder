from fastapi import FastAPI, Form
from collections import defaultdict
from fastapi    .middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

def build_graph(edges):
    graph = defaultdict(list)
    for edge in edges:
        u = edge['source']
        v = edge['target']
        graph[u].append(v)
    return graph

def has_cycle(graph):
    visited = set()
    rec_stack = set()

    def dsf(node):
        visited.add(node)
        rec_stack.add(node)
        for i in graph.get(node, []):
            if i in rec_stack:
                return True
            elif i not in visited:
                if dsf(i):
                    return True
        rec_stack.remove(node)
        return False
    
    for node in graph:
        if node not in visited:
            if dsf(node):
                return True
    
    return False
    

@app.get('/')
def read_root():
    return {'Ping': 'Pong'}

@app.get('/pipelines/parse')
def parse_pipeline(pipeline: str = Form(...)):
    return {'status': 'parsed'}

@app.post('/pipelines/parse')
def parse_pipeline(pipeline: dict):
    edges = pipeline['edges']
    nodes = pipeline['nodes']

    graph = build_graph(edges)

    return {
        'num_nodes' : len(nodes),
        'num_edges' : len(edges),
        'is_dag' : not has_cycle(graph)
    }

if __name__ == '__main__':
    import uvicorn
    uvicorn.run(app, host='127.0.0.1', port=8000)