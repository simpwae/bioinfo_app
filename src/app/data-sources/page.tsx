import { dataSources, idHarmonizationStats } from "@/lib/data";
import Badge from "@/components/Badge";

export default function DataSourcesPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-12">
        <p className="text-xs font-semibold uppercase tracking-widest text-blue-400 mb-2">
          Data Sources
        </p>
        <h1 className="text-4xl font-extrabold text-white mb-4">
          Integrated Databases
        </h1>
        <p className="text-slate-400 text-lg max-w-2xl">
          ToxicoKG integrates data from 10 public biomedical databases. Each
          source was independently extracted, normalized, and linked through the
          ID harmonization step.
        </p>
      </div>

      {/* Source cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-16">
        {dataSources.map((ds) => (
          <div
            key={ds.name}
            className="rounded-xl bg-slate-900 ring-1 ring-slate-800 p-5 flex flex-col gap-3"
          >
            <div className="flex items-start justify-between gap-3">
              <h2 className="text-base font-semibold text-white">{ds.name}</h2>
              <Badge status={ds.status as "success" | "partial" | "empty"} />
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              {ds.description}
            </p>

            <div className="grid grid-cols-2 gap-3 text-xs mt-1">
              <div className="bg-slate-800/60 rounded-lg p-3">
                <p className="text-slate-500 mb-1">Records Extracted</p>
                <p className="text-white font-semibold">
                  {ds.recordsExtracted !== null &&
                  ds.recordsExtracted !== undefined
                    ? ds.recordsExtracted.toLocaleString()
                    : "—"}
                </p>
              </div>
              <div className="bg-slate-800/60 rounded-lg p-3">
                <p className="text-slate-500 mb-1">Nodes Contributed</p>
                <p className="text-slate-300">{ds.nodesContributed}</p>
              </div>
            </div>

            <div className="bg-slate-800/60 rounded-lg p-3 text-xs">
              <p className="text-slate-500 mb-1">Edges Contributed</p>
              <p className="font-mono text-cyan-400/80">
                {ds.edgesContributed}
              </p>
            </div>

            <p className="text-xs text-slate-600 font-mono">📄 {ds.file}</p>
          </div>
        ))}
      </div>

      {/* ID Harmonization */}
      <section>
        <h2 className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-5">
          ID Harmonization (Stage 2)
        </h2>
        <p className="text-slate-400 text-sm mb-6 max-w-2xl">
          Before building nodes and edges, all entity identifiers were bridged
          across databases. Two mapping tables were produced:
        </p>
        <div className="grid sm:grid-cols-2 gap-5">
          <div className="rounded-xl bg-slate-900 ring-1 ring-slate-800 p-5">
            <h3 className="font-semibold text-white mb-3">Chemical ID Map</h3>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-slate-500">CTD unique chemicals</dt>
                <dd className="text-white font-mono">
                  {idHarmonizationStats.chemical.ctdUnique.toLocaleString()}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">ChEMBL reference</dt>
                <dd className="text-white font-mono">
                  {idHarmonizationStats.chemical.chemblEntries}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Bridge method</dt>
                <dd className="text-slate-300 text-xs text-right max-w-[180px]">
                  {idHarmonizationStats.chemical.bridgeMethod}
                </dd>
              </div>
              <div className="flex justify-between border-t border-slate-800 pt-2">
                <dt className="text-slate-400 font-medium">
                  Final map entries
                </dt>
                <dd className="text-blue-400 font-semibold font-mono">
                  {idHarmonizationStats.chemical.output.toLocaleString()}
                </dd>
              </div>
            </dl>
            <p className="text-xs text-slate-600 font-mono mt-3">
              → id_map_chemicals.csv
            </p>
          </div>

          <div className="rounded-xl bg-slate-900 ring-1 ring-slate-800 p-5">
            <h3 className="font-semibold text-white mb-3">
              Gene / Protein ID Map
            </h3>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-slate-500">UniProt entries</dt>
                <dd className="text-white font-mono">
                  {idHarmonizationStats.geneProtein.uniprotEntries.toLocaleString()}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">STRING ENSP mapped</dt>
                <dd className="text-white font-mono">
                  {idHarmonizationStats.geneProtein.enpsMappedFromString.toLocaleString()}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Bridge method</dt>
                <dd className="text-slate-300 text-xs text-right max-w-[180px]">
                  {idHarmonizationStats.geneProtein.bridgeMethod}
                </dd>
              </div>
              <div className="flex justify-between border-t border-slate-800 pt-2">
                <dt className="text-slate-400 font-medium">
                  Final map entries
                </dt>
                <dd className="text-blue-400 font-semibold font-mono">
                  {idHarmonizationStats.geneProtein.output.toLocaleString()}
                </dd>
              </div>
            </dl>
            <p className="text-xs text-slate-600 font-mono mt-3">
              → id_map_genes_proteins.csv
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
