import { useState } from 'react';
import {Position } from 'reactflow';
import BaseNode from "./baseNode";

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.outputName || id.replace("customOutput-", "output_"));
  const [outputType, setOutputType] = useState(data.outputType || "Text");

  return (
    <BaseNode
      title="Output"
      handles={[
        {
          type: "target",
          position: Position.Left,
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
          value={outputType}
          onChange={(e) => setOutputType(e.target.value)}
        >
          <option value="Text">Text</option>
          <option value="File">Image</option>
        </select>
      </label>
    </BaseNode>
  );
};

