"use client";

import { useState, useCallback, useRef, useEffect, useMemo } from "react";
import dynamic from "next/dynamic";
import {
  SAMPLE_NODES,
  SAMPLE_LINKS,
  NODE_TYPE_COLORS,
  EDGE_TYPE_COLORS,
  NODE_TYPE_DESCRIPTIONS,
  getNeighbors,
  type GraphNode,
  type NodeType,
} from "@/lib/sampleGraphData";

// Canvas-based force graph — must be dynamically imported (uses browser APIs)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const ForceGraph2D = dynamic<any>(() => import("react-force-graph-2d"), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-full text-slate-500 text-sm">
      Loading graph engine...
    </div>
  ),
});

const ALL_TYPES = Object.keys(NODE_TYPE_COLORS) as NodeType[];

function edgeTypeLabel(type: string) {
  return type.replace(/_/g, " ");
}

export default function InteractiveGraph() {
  const containerRef = useRef<HTMLDivElement>(null);
  const fgRef = useRef<any>(null);

  const [dimensions, setDimensions] = useState({ width: 700, height: 520 });
  const [selectedNode, setSelectedNode] = useState<GraphNode | null>(null);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [activeTypes, setActiveTypes] = useState<Set<NodeType>>(
    new Set(ALL_TYPES),
  );

  // Track container size
  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new ResizeObserver((entries) => {
      const { width, height } = entries[0].contentRect;
      if (width > 0 && height > 0) setDimensions({ width, height });
    });
    observer.observe(containerRef.current);
    // Set initial size
    const rect = containerRef.current.getBoundingClientRect();
    if (rect.width > 0)
      setDimensions({ width: rect.width, height: rect.height });
    return () => observer.disconnect();
  }, []);

  // Filter graph data by active node types
  const graphData = useMemo(() => {
    const visibleIds = new Set(
      SAMPLE_NODES.filter((n) => activeTypes.has(n.type)).map((n) => n.id),
    );
    return {
      nodes: SAMPLE_NODES.filter((n) => visibleIds.has(n.id)),
      links: SAMPLE_LINKS.filter(
        (l) =>
          visibleIds.has(
            typeof l.source === "string" ? l.source : l.source.id,
          ) &&
          visibleIds.has(typeof l.target === "string" ? l.target : l.target.id),
      ),
    };
  }, [activeTypes]);

  // Neighbors of the selected node
  const neighbors = useMemo(
    () => (selectedNode ? getNeighbors(selectedNode.id) : []),
    [selectedNode],
  );

  const neighborIds = useMemo(
    () => new Set(neighbors.map((n) => n.id)),
    [neighbors],
  );

  const handleNodeClick = useCallback((node: GraphNode) => {
    setSelectedNode((prev) => (prev?.id === node.id ? null : node));
    // Gently zoom towards the clicked node
    if (fgRef.current) {
      fgRef.current.centerAt(node.x, node.y, 600);
      fgRef.current.zoom(2.5, 600);
    }
  }, []);

  const handleBackgroundClick = useCallback(() => {
    setSelectedNode(null);
  }, []);

  const toggleType = (type: NodeType) => {
    setActiveTypes((prev) => {
      const next = new Set(prev);
      if (next.has(type)) {
        if (next.size > 1) next.delete(type); // keep at least one
      } else {
        next.add(type);
      }
      return next;
    });
    setSelectedNode(null);
  };

  // Custom canvas node drawing
  const nodeCanvasObject = useCallback(
    (node: GraphNode, ctx: CanvasRenderingContext2D, globalScale: number) => {
      const isSelected = selectedNode?.id === node.id;
      const isNeighbor = neighborIds.has(node.id);
      const isHovered = hoveredNode === node.id;
      const isDimmed = selectedNode !== null && !isSelected && !isNeighbor;

      const baseRadius = 6;
      const r = isSelected
        ? baseRadius * 1.7
        : isHovered
          ? baseRadius * 1.3
          : baseRadius;
      const color = NODE_TYPE_COLORS[node.type] ?? "#888";

      // Glow ring for selected
      if (isSelected) {
        ctx.beginPath();
        ctx.arc(node.x!, node.y!, r + 4, 0, 2 * Math.PI);
        ctx.fillStyle = color + "40";
        ctx.fill();
      }

      // Node circle
      ctx.beginPath();
      ctx.arc(node.x!, node.y!, r, 0, 2 * Math.PI);
      ctx.fillStyle = isDimmed ? color + "40" : color;
      ctx.fill();

      if (isSelected || isNeighbor) {
        ctx.strokeStyle = "white";
        ctx.lineWidth = 1.5 / globalScale;
        ctx.stroke();
      }

      // Label — only when zoomed in enough or selected/hovered
      if (globalScale >= 1.4 || isSelected || isHovered) {
        const label =
          node.name.length > 22 ? node.name.slice(0, 20) + "…" : node.name;
        const fontSize = Math.max(10 / globalScale, 9);
        ctx.font = `${isSelected ? "bold " : ""}${fontSize}px Inter, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "top";
        const textWidth = ctx.measureText(label).width;
        const padding = 3 / globalScale;

        // Label background
        ctx.fillStyle = isDimmed ? "rgba(0,0,0,0)" : "rgba(15,23,42,0.85)";
        ctx.fillRect(
          node.x! - textWidth / 2 - padding,
          node.y! + r + 2 / globalScale,
          textWidth + padding * 2,
          fontSize + padding * 2,
        );

        ctx.fillStyle = isDimmed
          ? "#ffffff30"
          : isSelected
            ? "white"
            : "#e2e8f0";
        ctx.fillText(label, node.x!, node.y! + r + 3 / globalScale);
      }
    },
    [selectedNode, neighborIds, hoveredNode],
  );

  // Custom link drawing
  const linkCanvasObject = useCallback(
    (link: any, ctx: CanvasRenderingContext2D) => {
      const srcId =
        typeof link.source === "object" ? link.source.id : link.source;
      const tgtId =
        typeof link.target === "object" ? link.target.id : link.target;
      const isRelated =
        selectedNode !== null &&
        (srcId === selectedNode.id || tgtId === selectedNode.id);
      const isDimmed = selectedNode !== null && !isRelated;

      const color = EDGE_TYPE_COLORS[link.type] ?? "#888";
      const sx = typeof link.source === "object" ? link.source.x : 0;
      const sy = typeof link.source === "object" ? link.source.y : 0;
      const tx = typeof link.target === "object" ? link.target.x : 0;
      const ty = typeof link.target === "object" ? link.target.y : 0;

      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(tx, ty);
      ctx.strokeStyle = isDimmed
        ? color + "18"
        : isRelated
          ? color + "dd"
          : color + "60";
      ctx.lineWidth = isRelated ? 1.8 : 0.8;
      ctx.stroke();
    },
    [selectedNode],
  );

  const nodeColor = useCallback(
    (node: GraphNode) => NODE_TYPE_COLORS[node.type] ?? "#888",
    [],
  );

  return (
    <div className="flex flex-col gap-0">
      {/* Type filter pills */}
      <div className="flex flex-wrap gap-2 mb-4">
        <button
          onClick={() => setActiveTypes(new Set(ALL_TYPES))}
          className="text-xs px-3 py-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors ring-1 ring-slate-700"
        >
          All
        </button>
        {ALL_TYPES.map((type) => (
          <button
            key={type}
            onClick={() => toggleType(type)}
            className={`text-xs px-3 py-1.5 rounded-full transition-all ring-1 font-medium ${
              activeTypes.has(type)
                ? "text-slate-900"
                : "text-slate-500 bg-transparent ring-slate-700"
            }`}
            style={
              activeTypes.has(type)
                ? {
                    backgroundColor: NODE_TYPE_COLORS[type],
                    borderColor: NODE_TYPE_COLORS[type],
                  }
                : { borderColor: NODE_TYPE_COLORS[type] + "60" }
            }
          >
            {type}
          </button>
        ))}
      </div>

      <div className="flex flex-col lg:flex-row gap-4">
        {/* Graph canvas */}
        <div
          ref={containerRef}
          className="relative rounded-xl bg-slate-950 ring-1 ring-slate-800 overflow-hidden flex-1 min-h-[500px]"
          style={{ cursor: hoveredNode ? "pointer" : "default" }}
        >
          <div className="absolute top-3 left-3 z-10 bg-slate-950/80 rounded-lg px-3 py-2 text-xs text-slate-400 backdrop-blur pointer-events-none">
            <span className="text-slate-200 font-medium">
              {graphData.nodes.length}
            </span>{" "}
            nodes &middot;{" "}
            <span className="text-slate-200 font-medium">
              {graphData.links.length}
            </span>{" "}
            edges
            <span className="block mt-0.5 text-slate-500">
              Click a node to explore
            </span>
          </div>

          {selectedNode && (
            <button
              onClick={() => setSelectedNode(null)}
              className="absolute top-3 right-3 z-10 bg-slate-800/90 rounded-lg px-3 py-1.5 text-xs text-slate-300 hover:text-white hover:bg-slate-700 transition-colors backdrop-blur"
            >
              Clear selection ✕
            </button>
          )}

          <ForceGraph2D
            ref={fgRef}
            graphData={graphData}
            width={dimensions.width}
            height={dimensions.height}
            backgroundColor="#020617"
            nodeCanvasObject={nodeCanvasObject}
            nodeCanvasObjectMode={() => "replace"}
            linkCanvasObject={linkCanvasObject}
            linkCanvasObjectMode={() => "replace"}
            nodeColor={nodeColor}
            onNodeClick={handleNodeClick}
            onNodeHover={(node: GraphNode | null) =>
              setHoveredNode(node?.id ?? null)
            }
            onBackgroundClick={handleBackgroundClick}
            nodeLabel={(node: GraphNode) => `${node.type}: ${node.name}`}
            cooldownTicks={120}
            d3AlphaDecay={0.025}
            d3VelocityDecay={0.4}
            linkDirectionalArrowLength={4}
            linkDirectionalArrowRelPos={1}
            linkDirectionalArrowColor={(link: any) =>
              (EDGE_TYPE_COLORS[link.type] ?? "#888") + "aa"
            }
          />
        </div>

        {/* Detail panel */}
        <div
          className={`lg:w-80 flex-shrink-0 rounded-xl ring-1 ring-slate-800 bg-slate-900 transition-all duration-300 ${
            selectedNode ? "opacity-100" : "opacity-60 pointer-events-none"
          }`}
        >
          {selectedNode ? (
            <NodePanel node={selectedNode} neighbors={neighbors} />
          ) : (
            <div className="flex flex-col items-center justify-center h-full py-16 px-6 text-center">
              <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center mb-4">
                <svg
                  className="w-6 h-6 text-slate-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
              </div>
              <p className="text-slate-400 text-sm font-medium">
                Click any node
              </p>
              <p className="text-slate-600 text-xs mt-1">
                to see its details, source, and connections
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Edge type legend */}
      <div className="mt-4 rounded-xl bg-slate-900 ring-1 ring-slate-800 p-4">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
          Edge Types
        </p>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          {Object.entries(EDGE_TYPE_COLORS).map(([type, color]) => (
            <div key={type} className="flex items-center gap-1.5">
              <div
                className="w-5 h-0.5 flex-shrink-0"
                style={{ backgroundColor: color }}
              />
              <span className="text-xs text-slate-400 font-mono">
                {edgeTypeLabel(type)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Node Detail Panel ────────────────────────────────────────────────────────

function NodePanel({
  node,
  neighbors,
}: {
  node: GraphNode;
  neighbors: { id: string; edgeType: string; direction: "in" | "out" }[];
}) {
  const color = NODE_TYPE_COLORS[node.type] ?? "#888";
  const nodeMap = useMemo(
    () => new Map(SAMPLE_NODES.map((n) => [n.id, n])),
    [],
  );

  return (
    <div className="p-5 flex flex-col gap-4 h-full overflow-y-auto max-h-[520px]">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-2">
          <span
            className="px-2 py-0.5 rounded-full text-xs font-semibold text-slate-900"
            style={{ backgroundColor: color }}
          >
            {node.type}
          </span>
        </div>
        <h3 className="text-base font-bold text-white leading-snug">
          {node.name}
        </h3>
        <p className="text-sm text-slate-400 mt-1">{node.shortDesc}</p>
        <p className="text-xs text-slate-600 mt-1 font-mono break-all">
          {node.id}
        </p>
      </div>

      {/* Type description */}
      <div className="rounded-lg bg-slate-800/60 p-3 text-xs text-slate-400 italic">
        {NODE_TYPE_DESCRIPTIONS[node.type]}
      </div>

      {/* Details */}
      <div>
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
          Attributes
        </p>
        <dl className="space-y-1.5">
          {Object.entries(node.details).map(([k, v]) => (
            <div key={k} className="flex gap-2 text-xs">
              <dt className="text-slate-500 flex-shrink-0 w-28 truncate">
                {k}
              </dt>
              <dd className="text-slate-300 break-words min-w-0">
                {String(v)}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Connections */}
      {neighbors.length > 0 && (
        <div>
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Connections ({neighbors.length})
          </p>
          <div className="flex flex-col gap-1.5">
            {neighbors.map(({ id, edgeType, direction }) => {
              const neighbor = nodeMap.get(id);
              if (!neighbor) return null;
              const nColor = NODE_TYPE_COLORS[neighbor.type] ?? "#888";
              return (
                <div
                  key={id + edgeType + direction}
                  className="flex items-start gap-2 text-xs bg-slate-800/60 rounded-lg p-2"
                >
                  <span
                    className="mt-0.5 w-2 h-2 rounded-full flex-shrink-0"
                    style={{ backgroundColor: nColor }}
                  />
                  <div className="min-w-0">
                    <p className="text-slate-200 font-medium truncate">
                      {neighbor.name}
                    </p>
                    <p className="text-slate-500 font-mono mt-0.5 truncate">
                      {direction === "out" ? "→ " : "← "}
                      {edgeTypeLabel(edgeType)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
