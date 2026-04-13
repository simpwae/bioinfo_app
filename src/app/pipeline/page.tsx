import { pipelineStages, dataSources } from "@/lib/data";
import Badge from "@/components/Badge";

const stageColors: Record<number, string> = {
  1: "bg-violet-600",
  2: "bg-blue-600",
  3: "bg-cyan-600",
  4: "bg-teal-600",
  5: "bg-emerald-600",
  6: "bg-amber-600",
};

export default function PipelinePage() {
  const totalSources = dataSources.filter((d) => d.status !== "empty").length;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-12">
        <p className="text-xs font-semibold uppercase tracking-widest text-blue-400 mb-2">
          ToxicoKG Pipeline
        </p>
        <h1 className="text-4xl font-extrabold text-white mb-4">
          Build Pipeline
        </h1>
        <p className="text-slate-400 text-lg max-w-2xl">
          The ToxicoKG pipeline is a 6-stage Python workflow orchestrated by{" "}
          <span className="font-mono text-slate-200">run_pipeline.py</span>.
          Each stage ingests the outputs of the previous one, from raw database
          files to a validated knowledge graph.
        </p>
      </div>

      {/* Pipeline diagram */}
      <div className="relative mb-16">
        <div className="absolute left-6 top-8 bottom-8 w-0.5 bg-gradient-to-b from-violet-600 via-teal-600 to-amber-600 hidden sm:block" />
        <div className="flex flex-col gap-6">
          {pipelineStages.map((s) => (
            <div
              key={s.stage}
              className="flex gap-5 items-start sm:pl-16 relative"
            >
              {/* Circle */}
              <div
                className={`hidden sm:flex absolute left-0 top-0 w-12 h-12 rounded-full ${stageColors[s.stage] ?? "bg-slate-600"} items-center justify-center text-white font-bold text-sm flex-shrink-0 shadow-lg`}
              >
                {s.stage}
              </div>
              <div
                className={`sm:hidden w-12 h-12 rounded-full ${stageColors[s.stage] ?? "bg-slate-600"} flex items-center justify-center text-white font-bold text-sm flex-shrink-0 shadow-lg`}
              >
                {s.stage}
              </div>

              <div className="rounded-xl bg-slate-900 ring-1 ring-slate-800 p-5 flex-1">
                <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
                  <h2 className="text-base font-semibold text-white">
                    Stage {s.stage} — {s.label}
                  </h2>
                  <Badge status={s.status as "done"} />
                </div>
                <p className="text-slate-400 text-sm mb-4">{s.description}</p>

                <div className="mb-3">
                  <p className="text-xs text-slate-500 uppercase tracking-wide mb-2">
                    Scripts
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {s.scripts.map((sc) => (
                      <span
                        key={sc}
                        className="font-mono text-xs bg-slate-800 text-slate-300 px-2.5 py-1 rounded-md ring-1 ring-slate-700"
                      >
                        {sc}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-2 mt-3 pt-3 border-t border-slate-800">
                  <span className="text-xs text-slate-500 uppercase tracking-wide mt-0.5">
                    Output
                  </span>
                  <p className="text-sm text-cyan-400/80 font-mono">
                    {s.output}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tech stack */}
      <section>
        <h2 className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-5">
          Technology Stack
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {[
            { name: "Python 3.11+", role: "Pipeline language", icon: "🐍" },
            { name: "Pandas", role: "Data wrangling & CSV I/O", icon: "📊" },
            {
              name: "NetworkX",
              role: "Graph construction & analysis",
              icon: "🔗",
            },
            {
              name: "OWLReady2 / rdflib",
              role: "Ontology parsing (GO, ChEBI)",
              icon: "🧬",
            },
            {
              name: "vis.js",
              role: "Interactive HTML visualization",
              icon: "🌐",
            },
            {
              name: "GraphML",
              role: "Standard graph export format",
              icon: "📁",
            },
          ].map((t) => (
            <div
              key={t.name}
              className="rounded-xl bg-slate-900 ring-1 ring-slate-800 p-4"
            >
              <p className="text-2xl mb-2">{t.icon}</p>
              <p className="text-sm font-semibold text-white">{t.name}</p>
              <p className="text-xs text-slate-500 mt-0.5">{t.role}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
