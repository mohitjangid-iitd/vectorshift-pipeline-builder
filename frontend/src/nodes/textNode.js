// textNode.js

import { useState, useEffect } from 'react';
import { BaseNode } from "./BaseNode";
import { Handle, Position, useUpdateNodeInternals } from 'reactflow';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '');
  const updateNodeInternals = useUpdateNodeInternals();

  const lineWidth = 25;
  const newlines = currText.split('\n').length;
  const wrappedLines = currText.split('\n').reduce((acc, line) => {
    return acc + Math.ceil((line.length || 1) / lineWidth);
  }, 0);
  const vars = [...currText.matchAll(/\{\{(\w+)\}\}/g)].map(m => m[1]);
  const rows = Math.max(newlines, wrappedLines);

  useEffect(() => {
    updateNodeInternals(id);
  }, [vars.length, id]);

  const handleTextChange = (e) => {
    setCurrText(e.target.value);
  };

  return (
    <BaseNode
      id={id}
      title="Text"
      inputs={[]}
      outputs={[{ id: "output" }]}
    >
      <label>
        Text:
        <textarea
          value={currText}
          onChange={handleTextChange}
          style={{
            resize: 'none',
            width: '100%',
            height: `${rows * 20}px`,
            lineHeight: '20px',
            padding: '2px 4px',
            boxSizing: 'border-box'
          }}
        />
      </label>
      {vars.map((v, i) => (
        <Handle
          key={v}
          type="target"
          position={Position.Left}
          id={`-${v}`}
          style={{ top: `${((i + 1) / (vars.length + 1)) * 100}%` }}
        />
      ))}
    </BaseNode>
  );
}