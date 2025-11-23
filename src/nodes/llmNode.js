import {  Position } from 'reactflow';
import BaseNode from "./baseNode";

export const LLMNode = ({ id }) => {
  return (
    <BaseNode
      title="LLM"
      handles={[
        {
          type: "target",
          position: Position.Left,
          id: `${id}-system`,
          style: { top: "30%" }
        },
        {
          type: "target",
          position: Position.Left,
          id: `${id}-prompt`,
          style: { top: "60%" }
        },
        {
          type: "source",
          position: Position.Right,
          id: `${id}-response`,
        }
      ]}
    >
      <p>This is an LLM node.</p>
    </BaseNode>
  );
};
