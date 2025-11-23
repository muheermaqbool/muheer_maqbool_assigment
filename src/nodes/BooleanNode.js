import BaseNode from "./baseNode";
import { Position } from "reactflow";

export const BooleanNode = ({ id }) => {
  return (
    <BaseNode
      title="Boolean"
      handles={[
        { type: "source", position: Position.Right, id: `${id}-value` }
      ]}
    >
      <label className="flex flex-col">
        <span>Value</span>
        <select className="border rounded px-2 py-1 text-sm">
          <option>true</option>
          <option>false</option>
        </select>
      </label>
    </BaseNode>
  );
};
