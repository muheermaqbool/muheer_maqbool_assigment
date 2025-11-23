// toolbar.js

import { DraggableNode } from "./draggableNode";

export const PipelineToolbar = () => {
  return (
    <div className="px-5 py-2 bg-white border-b border-gray-300">
      <div className="flex  gap-1.5  items-center ">
        <DraggableNode type="text" label="Text" />
        <DraggableNode type="customInput" label="Input" />
        <DraggableNode type="llm" label="LLM" />
        <DraggableNode type="customOutput" label="Output" />
        <DraggableNode type="customboolean" label="Boolean" />
        <DraggableNode type="combineNode" label="CombineNode" />
        <DraggableNode type="stringtransformnode" label="StringTransformNode" />
        <DraggableNode type="mathnode" label="MathNode" />
      </div>
    </div>
  );
};
