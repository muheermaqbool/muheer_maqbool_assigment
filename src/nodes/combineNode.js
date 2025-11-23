import BaseNode from "./baseNode";
import { Position } from "reactflow";
import { useState } from "react";

export const CombineNode = ({ id }) => {
  const [separator, setSeparator] = useState("space");

  return (
    <BaseNode
      title="Combine"
      handles={[
        {
          type: "target",
          position: Position.Left,
          id: `${id}-first`,
          style: { top: "35%" },
        },
        {
          type: "target",
          position: Position.Left,
          id: `${id}-second`,
          style: { top: "65%" },
        },
        {
          type: "source",
          position: Position.Right,
          id: `${id}-output`,
        },
      ]}
    >
      <label className="flex flex-col">
        <span className="font-medium">Separator</span>
        <select
          className="border rounded px-2 py-1 text-sm"
          value={separator}
          onChange={(e) => setSeparator(e.target.value)}
        >
          <option value="space">Space</option>
          <option value="comma">Comma</option>
          <option value="dash">Dash</option>
          <option value="newline">New Line</option>
        </select>
      </label>

      <p className="text-xs text-gray-500 mt-1">
        Combines two inputs into one output.
      </p>
    </BaseNode>
  );
};
