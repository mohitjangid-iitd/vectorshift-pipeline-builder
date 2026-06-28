// toolbar.js

import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {

    return (
        <div style={{ padding: '10px' }}>
            <div style={{ marginTop: '20px', display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                <DraggableNode type='customInput' label='Input' />
                <DraggableNode type='llm' label='LLM' />
                <DraggableNode type='customOutput' label='Output' />
                <DraggableNode type='text' label='Text' />
                <DraggableNode type='webSearch' label='Web Search' />
                <DraggableNode type='ifElse' label='IfElse' />
                <DraggableNode type='connections' label='Connections' />
                <DraggableNode type='fileConverter' label='File Converter' />
                <DraggableNode type='database' label='Database' />
            </div>
        </div>
    );
};
