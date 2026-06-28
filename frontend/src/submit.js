// submit.js

import { useStore } from "./store";
import { useShallow } from "zustand/react/shallow";

const selector = (state) => ({
    nodes: state.nodes,
    edges: state.edges
})

export const SubmitButton = () => {

    const { edges, nodes } = useStore(useShallow(selector));

    const pipeline = {
        nodes,
        edges
    }

    console.log(pipeline);

    const handleSubmit = () => {
        fetch('http://localhost:8000/pipelines/parse', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(pipeline)
        })
            .then(response => response.json())
            .then(data => alert(`Nodes: ${data.num_nodes}, Edges: ${data.num_edges}, Is DAG: ${data.is_dag}`))
            .catch(error => console.error('Error:', error));
    }

    return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <button onClick={handleSubmit}>Submit</button>
        </div>
    );
}
