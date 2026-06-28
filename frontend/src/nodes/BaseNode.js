// BaseNode.js

import { Handle, Position } from 'reactflow';

export function BaseNode({ id, title, inputs, outputs, children }) {
  return (
    <div style={{
      width: 200,
      border: '1px solid #ccc',
      borderRadius: 8,
      background: 'white'
    }}>

      {/* Header */}
      <div style={{ background: '#6366f1', color: 'white', padding: '6px 10px' }}>
        {title}
      </div>

      {/* Fields — jo bhi InputNode pass karega */}
      <div style={{ padding: 10 }}>
        {children}
      </div>

      {inputs.map((inp, i) => (
        <Handle
          key={inp.id}
          type="target"
          position={Position.Left}
          id={`${id}-${inp.id}`}
          style={{ top: `${((i + 1) / (inputs.length + 1)) * 100}%` }}
        />
      ))}

      {outputs.map((out, i) => (
        <Handle
          key={out.id}
          type="source"
          position={Position.Right}
          id={`${id}-${out.id}`}
          style={{ top: `${((i + 1) / (outputs.length + 1)) * 100}%` }}
        />
      ))}

    </div>
  );
}