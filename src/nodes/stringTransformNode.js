import BaseNode from "./baseNode";
import { Position } from "reactflow";

export const StringTransformNode = ({ id }) => {
  return (
    <BaseNode
      title="String Transform"
      handles={[
        { type: "target", position: Position.Left, id: `${id}-input` },
        { type: "source", position: Position.Right, id: `${id}-output` }
      ]}
    >
      <p>Transform:</p>
      <select className="border rounded px-2 py-1 text-sm w-full">
        <option>uppercase</option>
        <option>lowercase</option>
      </select>
    </BaseNode>
  );
};
