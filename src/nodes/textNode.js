import { useState, useEffect, useRef } from "react";
import { Position } from "reactflow";
import BaseNode from "./baseNode";
import { extractVariables } from "../utils/parseVariables";

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || "{{input}}");
  const [variables, setVariables] = useState([]);

  const textareaRef = useRef(null);

  //  Extract variables whenever text changes
  useEffect(() => {
    const vars = extractVariables(currText);
    setVariables(vars);
  }, [currText]);


  return (
    <div
    >
      <BaseNode
        title="Text"
        handles={[
          // dynamic variable handles
          ...variables.map((v, index) => ({
            type: "target",
            position: Position.Left,
            id: `${id}-${v}`,
            style: { top: `${(index + 1) * 20 + 20}px` },
          })),
          // static output handle
          {
            type: "source",
            position: Position.Right,
            id: `${id}-output`,
          },
        ]}
      >
        <label className="flex flex-col">
          <span className="font-medium">Text</span>

          <textarea
          style={{scrollbarWidth:"thin" ,scrollBehavior:"smooth"}}
            ref={textareaRef}
            className="border rounded px-2 py-1 text-sm w-full resize-none"
            rows={4}
            value={currText}
            onChange={(e) => setCurrText(e.target.value)}
          />
        </label>

        {/* Show variables visually */}
        {variables.length > 0 && (
          <div className="mt-2 text-xs text-gray-500  flex flex-wrap  ">
            <span className="w-full">Variables:</span>
            {variables.map((v) => (
              <span
                key={v}
                className="m-1 px-2 py-[2px] bg-gray-200 rounded text-gray-700 mr-1"
              >
                {v}
              </span>
            ))}
          </div>
        )}
      </BaseNode>
    </div>
  );
};
