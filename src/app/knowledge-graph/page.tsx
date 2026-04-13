"use client";
import { nodeTypes, edgeTypes, kgSummary } from "@/lib/data";
import HorizontalBarChart from "@/components/HorizontalBarChart";
import DonutChart from "@/components/DonutChart";
import StatCard from "@/components/StatCard";
import InteractiveGraph from "@/components/InteractiveGraph";

export default function KnowledgeGraphPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-12">
        <p className="text-xs font-semibold uppercase tracking-widest text-blue-400 mb-2">
          Knowledge Graph
        </p>
        <h1 className="text-4xl font-extrabold text-white mb-4">
          Graph Structure
        </h1>
        <p className="text-slate-400 text-lg max-w-2xl">
          ToxicoKG is represented as a{" "}
          <span className="text-slate-200 font-medium">
            NetworkX MultiDiGraph
          </span>{" "}
          — a directed multigraph supporting multiple edge types between the
          same pair of nodes. The graph is exported to GraphML for downstream
          analysis.
        </p>
      </div>

      {/* Top stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        <StatCard
          label="Total Nodes"
          value={kgSummary.totalNodes}
          sub="8 types"
          accent="blue"
        />
        <StatCard
          label="Total Edges"
          value={kgSummary.totalEdges}
          sub="7 relationship types"
          accent="cyan"
        />
        <StatCard
          label="Graph Format"
          value="MultiDiGraph"
          sub="NetworkX directed multigraph"
          accent="violet"
        />
        <StatCard
          label="Export"
          value="GraphML + JSON"
          sub="toxicokg.graphml"
          accent="emerald"
        />
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6 mb-12">
        <DonutChart data={nodeTypes} title="Node Distribution by Type" />
        <HorizontalBarChart
          data={edgeTypes}
          title="Edge Distribution by Relationship Type"
        />
      </div>

      {/* Node types detail */}
      <section className="mb-12">
        <h2 className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-5">
          Node Types — Detail
        </h2>
        <div className="overflow-hidden rounded-xl ring-1 ring-slate-800">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-900 text-slate-400 text-xs uppercase tracking-wide">
                <th className="px-5 py-3 text-left">Type</th>
                <th className="px-5 py-3 text-right">Count</th>
                <th className="px-5 py-3 text-right hidden sm:table-cell">
                  Share
                </th>
                <th className="px-5 py-3 text-left hidden md:table-cell">
                  Data Source
                </th>
              </tr>
            </thead>
            <tbody>
              {[...nodeTypes]
                .sort((a, b) => b.count - a.count)
                .map((nt, i) => (
                  <tr
                    key={nt.name}
                    className={`border-t border-slate-800 ${i % 2 === 0 ? "bg-slate-950" : "bg-slate-900/40"}`}
                  >
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <span
                          className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                          style={{ backgroundColor: nt.color }}
                        />
                        <span className="text-slate-200 font-medium">
                          {nt.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-right font-semibold text-white tabular-nums">
                      {nt.count.toLocaleString()}
                    </td>
                    <td className="px-5 py-3 text-right text-slate-400 hidden sm:table-cell tabular-nums">
                      {((nt.count / kgSummary.totalNodes) * 100).toFixed(1)}%
                    </td>
                    <td className="px-5 py-3 text-slate-500 text-xs hidden md:table-cell">
                      {nt.source}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Graph properties */}
      <section>
        <h2 className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-5">
          Graph Properties
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              label: "Graph Type",
              value: "Directed Multigraph",
              note: "Multiple edge types allowed between same nodes",
            },
            {
              label: "Connected Components",
              value: "1,128",
              note: "Weakly connected; largest spans 52.1% of nodes",
            },
            {
              label: "Power-Law Exponent",
              value: "γ = 1.29",
              note: "R² = 0.7632 — scale-free degree distribution",
            },
            {
              label: "Largest Component",
              value: "52.1%",
              note: `≈ ${Math.round(kgSummary.totalNodes * 0.521).toLocaleString()} nodes in the main cluster`,
            },
            {
              label: "Node ID Scheme",
              value: "Typed prefix",
              note: "e.g. Chemical:MESH:C046983, Protein:A0A087X1C5",
            },
            {
              label: "Edge Attributes",
              value: "4 fields",
              note: "edge_type, data_source, confidence_score, evidence_count",
            },
          ].map((p) => (
            <div
              key={p.label}
              className="rounded-xl bg-slate-900 ring-1 ring-slate-800 p-5"
            >
              <p className="text-xs text-slate-500 uppercase tracking-wide mb-2">
                {p.label}
              </p>
              <p className="text-xl font-bold text-white mb-1">{p.value}</p>
              <p className="text-xs text-slate-500">{p.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Interactive Explorer ── */}
      <section className="mt-16">
        <div className="mb-6">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-2">
            Interactive Explorer
          </h2>
          <h3 className="text-2xl font-bold text-white mb-2">
            Explore the Knowledge Graph
          </h3>
          <p className="text-slate-400 text-sm max-w-2xl">
            A curated subgraph covering all 8 node types and all 7 relationship
            types from ToxicoKG.
            <span className="text-slate-300"> Click any node</span> to inspect
            its details, source database, and direct connections. Use the type
            filters to focus on specific entity classes. Scroll to zoom · Drag
            to pan · Drag nodes to rearrange.
          </p>
        </div>
        <InteractiveGraph />
      </section>
    </div>
  );
}
