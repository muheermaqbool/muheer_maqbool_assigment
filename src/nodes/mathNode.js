import BaseNode from "./baseNode";
import {  Position } from "reactflow";

export const MathNode = ({ id }) => {
  return (
    <BaseNode
      title="Math"
      handles={[
        { type: "target", position: Position.Left, id: `${id}-a`, style: { top: "30%" } },
        { type: "target", position: Position.Left, id: `${id}-b`, style: { top: "60%" } },
        { type: "source", position: Position.Right, id: `${id}-result` }
      ]}
    >
      <p>Select Operation:</p>
      <select className="border rounded px-2 py-1 text-sm w-full">
        <option>Add</option>
        <option>Multiply</option>
      </select>
    </BaseNode>
  );
};
