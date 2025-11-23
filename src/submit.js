import { useReactFlow } from "reactflow";

export const SubmitButton = () => {
  const { getNodes, getEdges } = useReactFlow();

  const handleSubmit = async () => {
    const nodes = getNodes();
    const edges = getEdges();

    try {
      // Timeout controller (8 seconds)
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 8000);

      const res = await fetch("http://127.0.0.1:8000/pipelines/parse", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nodes, edges }),
        signal: controller.signal,
      });

      clearTimeout(timeout);

      // Handle fastapi errors
      if (!res.ok) {
        throw new Error(`Backend responded with status ${res.status}`);
      }

      // Parse JSON safely
      const data = await res.json().catch(() => {
        throw new Error("Backend returned invalid JSON.");
      });

      // Success UI
      alert(`
Nodes: ${data.num_nodes}
Edges: ${data.num_edges}
Is DAG: ${data.is_dag}
      `);
      console.log("Submission successful:", data.is_dag);
    } catch (err) {
      // All errors are handled here
      if (err.name === "AbortError") {
        alert(" Request timed out. Backend might be offline.");
      } else if (err.message.includes("Failed to fetch")) {
        alert("Could not connect to backend. Is it running on port 8000?");
      } else {
        alert(`Error: ${err.message}`);
      }
    }
  };

  return (
    <button
      onClick={handleSubmit}
      className="z-10 absolute bottom-4 right-[220px] bg-black text-white px-4 py-2 rounded shadow hover:bg-black/50 transition"
    >
      Submit
    </button>
  );
};
