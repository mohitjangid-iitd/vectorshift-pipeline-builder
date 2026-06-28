// submit.js

import { useState, useEffect } from 'react';
import { useStore } from "./store";
import { useShallow } from "zustand/react/shallow";

const selector = (state) => ({ nodes: state.nodes, edges: state.edges });

export const SubmitButton = () => {
    const { edges, nodes } = useStore(useShallow(selector));
    const [result, setResult] = useState(null);

    // Auto dismiss after 3 seconds
    useEffect(() => {
        if (result) {
            const timer = setTimeout(() => setResult(null), 5000);
            return () => clearTimeout(timer);
        }
    }, [result]);

    const handleSubmit = () => {
        fetch('http://localhost:8000/pipelines/parse', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nodes, edges })
        })
            .then(res => res.json())
            .then(data => setResult(data))
            .catch(error => console.error('Error:', error));
    }

    return (
        <div className="submit-bar">
            <button className="submit-btn" onClick={handleSubmit}>Submit</button>

            {result && (
                <>
                    {/* Click outside to dismiss */}
                    <div
                        style={{ position: 'fixed', inset: 0, zIndex: 999 }}
                        onClick={() => setResult(null)}
                    />
                    {/* Popup card */}
                    <div style={{
                        position: 'fixed',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        background: '#1e293b',
                        color: '#f1f5f9',
                        padding: '20px 32px',
                        borderRadius: 12,
                        fontSize: 15,
                        boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
                        zIndex: 1000,
                        textAlign: 'center',
                    }}>
                        <div>Nodes: {result.num_nodes}</div>
                        <div>Edges: {result.num_edges}</div>
                        <div>Pipeline Valid: {result.is_dag ? '✅ Yes' : '❌ No'}</div>
                        <div style={{ fontSize: 11, marginTop: 8, opacity: 0.6 }}>click outside to dismiss</div>
                    </div>
                </>
            )}
        </div>
    );
}