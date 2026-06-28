// toolbar.js

import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {
    return (
        <div className="toolbar">
            <DraggableNode type='customInput' label='Input' />
            <DraggableNode type='llm' label='LLM' />
            <DraggableNode type='text' label='Text' />
            <DraggableNode type='webSearch' label='Web Search' />
            <DraggableNode type='ifElse' label='IfElse' />
            <DraggableNode type='connections' label='Connections' />
            <DraggableNode type='fileConverter' label='File Converter' />
            <DraggableNode type='database' label='Database' />
            <DraggableNode type='customOutput' label='Output' />
        </div>
    );
};
