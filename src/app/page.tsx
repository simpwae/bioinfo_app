import Link from "next/link";
import StatCard from "@/components/StatCard";
import {
  kgSummary,
  nodeTypes,
  edgeTypes,
  validationChecks,
  pipelineStages,
} from "@/lib/data";

export default function HomePage() {
  const passCount = validationChecks.filter((v) => v.status === "PASS").length;
  const warnCount = validationChecks.filter((v) => v.status === "WARN").length;
  const failCount = validationChecks.filter((v) => v.status === "FAIL").length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Hero */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 ring-1 ring-blue-500/30 text-blue-400 text-xs font-medium mb-6">
          Bioinformatics Pipeline Report &middot; {kgSummary.generatedDate}
        </div>
        <h1 className="text-5xl sm:text-6xl font-extrabold mb-5">
          <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent">
            ToxicoKG
          </span>
        </h1>
        <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
          A large-scale multi-source biomedical{" "}
          <span className="text-slate-200 font-medium">
            Toxicology Knowledge Graph
          </span>{" "}
          integrating chemical compounds, genes, proteins, diseases, side
          effects, and gene ontology terms into a unified queryable network.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/knowledge-graph"
            className="px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm transition-colors"
          >
            Explore the Graph
          </Link>
          <Link
            href="/pipeline"
            className="px-5 py-2.5 rounded-lg ring-1 ring-slate-700 hover:ring-slate-500 text-slate-300 hover:text-white font-medium text-sm transition-colors"
          >
            View Pipeline
          </Link>
          <Link
            href="/validation"
            className="px-5 py-2.5 rounded-lg ring-1 ring-slate-700 hover:ring-slate-500 text-slate-300 hover:text-white font-medium text-sm transition-colors"
          >
            Validation Report
          </Link>
        </div>
      </div>

      {/* Key stats */}
      <section className="mb-16">
        <h2 className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-5">
          At a Glance
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard
            label="Total Nodes"
            value={kgSummary.totalNodes}
            sub="8 distinct types"
            accent="blue"
          />
          <StatCard
            label="Total Edges"
            value={kgSummary.totalEdges}
            sub="7 relationship types"
            accent="cyan"
          />
          <StatCard
            label="Data Sources"
            value={10}
            sub="CTD, STRING, UniProt & more"
            accent="violet"
          />
          <StatCard
            label="Validation"
            value={`${passCount}/${validationChecks.length} PASS`}
            sub={`${warnCount} warn · ${failCount} fail`}
            accent="emerald"
          />
        </div>
      </section>

      {/* Node type summary */}
      <section className="mb-16">
        <h2 className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-5">
          Node Types — {kgSummary.totalNodes.toLocaleString()} total
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {nodeTypes.map((nt) => (
            <div
              key={nt.name}
              className="rounded-xl bg-slate-900 ring-1 ring-slate-800 p-4 flex flex-col gap-1"
            >
              <div className="flex items-center gap-2">
                <span
                  className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                  style={{ backgroundColor: nt.color }}
                />
                <span className="text-xs text-slate-400 truncate">
                  {nt.name}
                </span>
              </div>
              <p className="text-2xl font-bold text-white">
                {nt.count.toLocaleString()}
              </p>
              <p className="text-xs text-slate-500">{nt.source}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Edge type summary */}
      <section className="mb-16">
        <h2 className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-5">
          Edge Types — {kgSummary.totalEdges.toLocaleString()} total
        </h2>
        <div className="overflow-hidden rounded-xl ring-1 ring-slate-800">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-900 text-slate-400 text-xs uppercase tracking-wide">
                <th className="px-5 py-3 text-left">Relationship</th>
                <th className="px-5 py-3 text-right">Count</th>
                <th className="px-5 py-3 text-right hidden sm:table-cell">
                  Share
                </th>
                <th className="px-5 py-3 text-left hidden md:table-cell">
                  Source
                </th>
              </tr>
            </thead>
            <tbody>
              {edgeTypes.map((et, i) => {
                const pct = ((et.count / kgSummary.totalEdges) * 100).toFixed(
                  1,
                );
                return (
                  <tr
                    key={et.name}
                    className={`border-t border-slate-800 ${i % 2 === 0 ? "bg-slate-950" : "bg-slate-900/40"}`}
                  >
                    <td className="px-5 py-3 font-mono text-slate-300 text-xs">
                      {et.name}
                    </td>
                    <td className="px-5 py-3 text-right font-semibold text-white tabular-nums">
                      {et.count.toLocaleString()}
                    </td>
                    <td className="px-5 py-3 text-right text-slate-400 hidden sm:table-cell tabular-nums">
                      {pct}%
                    </td>
                    <td className="px-5 py-3 text-slate-500 text-xs hidden md:table-cell">
                      {et.source}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Pipeline overview */}
      <section className="mb-16">
        <h2 className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-5">
          Pipeline Stages
        </h2>
        <div className="relative">
          <div className="absolute left-4 top-0 bottom-0 w-px bg-slate-800 hidden sm:block" />
          <div className="flex flex-col gap-4">
            {pipelineStages.map((s) => (
              <div
                key={s.stage}
                className="sm:pl-12 relative flex gap-4 items-start"
              >
                <div className="hidden sm:flex absolute left-0 top-1 w-8 h-8 rounded-full bg-blue-600 items-center justify-center text-xs font-bold text-white flex-shrink-0">
                  {s.stage}
                </div>
                <div className="sm:hidden w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                  {s.stage}
                </div>
                <div className="rounded-xl bg-slate-900 ring-1 ring-slate-800 p-4 flex-1">
                  <p className="font-semibold text-white text-sm">{s.label}</p>
                  <p className="text-slate-400 text-xs mt-1">{s.description}</p>
                  <p className="text-slate-500 text-xs mt-2 font-mono">
                    → {s.output}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick validation summary */}
      <section>
        <h2 className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-5">
          Validation Summary
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="rounded-xl bg-emerald-500/5 ring-1 ring-emerald-500/30 p-5 text-center">
            <p className="text-4xl font-bold text-emerald-400">{passCount}</p>
            <p className="text-sm text-emerald-400/70 mt-1">Checks Passed</p>
          </div>
          <div className="rounded-xl bg-amber-500/5 ring-1 ring-amber-500/30 p-5 text-center">
            <p className="text-4xl font-bold text-amber-400">{warnCount}</p>
            <p className="text-sm text-amber-400/70 mt-1">Warnings</p>
          </div>
          <div className="rounded-xl bg-rose-500/5 ring-1 ring-rose-500/30 p-5 text-center">
            <p className="text-4xl font-bold text-rose-400">{failCount}</p>
            <p className="text-sm text-rose-400/70 mt-1">Failures</p>
          </div>
        </div>
        <Link
          href="/validation"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg ring-1 ring-slate-700 hover:ring-slate-500 text-slate-300 hover:text-white text-sm transition-colors"
        >
          View full validation report →
        </Link>
      </section>
    </div>
  );
}
