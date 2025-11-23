import { Handle } from "reactflow";

export default function BaseNode({
  title,
  children,
  handles = [],
  className = ""
}) {
  return (
    <div className={
      `bg-white rounded-xl shadow-md border border-black p-3 w-[230px] 
       transition-all duration-200 hover:shadow-lg ${className}`
    }>
      
      {/* title */}
      <div className="font-semibold text-gray-700 mb-2 text-sm">
        {title}
      </div>

      {/* dynamic handles */}
      {handles.map((h) => (
        <Handle
          key={h.id}
          id={h.id}
          type={h.type}
          position={h.position}
          style={h.style}
        />
      ))}

      {/* custom content */}
      <div className="text-xs text-gray-600 space-y-2">
        {children}
      </div>
    </div>
  );
}
