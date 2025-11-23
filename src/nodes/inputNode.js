// inputNode.js
import { useState } from 'react';
import { Position } from 'reactflow';
import BaseNode from './baseNode';


export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.inputName || id.replace("customInput-", "input_"));
  const [inputType, setInputType] = useState(data.inputType || "Text");

  return (
    <BaseNode
      title="Input"
      handles={[
        {
          type: "source",
          position: Position.Right,
          id: `${id}-value`,
        }
      ]}
    >
      <label className="flex flex-col">
        <span className="font-medium">Name</span>
        <input
          className="border rounded px-2 py-1 text-sm"
          value={currName}
          onChange={(e) => setCurrName(e.target.value)}
        />
      </label>

      <label className="flex flex-col">
        <span className="font-medium">Type</span>
        <select
          className="border rounded px-2 py-1 text-sm"
          value={inputType}
          onChange={(e) => setInputType(e.target.value)}
        >
          <option value="Text">Text</option>
          <option value="File">File</option>
        </select>
      </label>
    </BaseNode>
  );
};
