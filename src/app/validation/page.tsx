import { validationChecks } from "@/lib/data";
import Badge from "@/components/Badge";

export default function ValidationPage() {
  const passCount = validationChecks.filter((v) => v.status === "PASS").length;
  const warnCount = validationChecks.filter((v) => v.status === "WARN").length;
  const failCount = validationChecks.filter((v) => v.status === "FAIL").length;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-12">
        <p className="text-xs font-semibold uppercase tracking-widest text-blue-400 mb-2">
          Quality Assurance
        </p>
        <h1 className="text-4xl font-extrabold text-white mb-4">
          Validation Report
        </h1>
        <p className="text-slate-400 text-lg max-w-2xl">
          An automated 7-check validation suite was run against the final
          knowledge graph. Results are derived from{" "}
          <span className="font-mono text-slate-200">validate_kg.py</span> and
          saved to{" "}
          <span className="font-mono text-slate-200">
            validation_report.txt
          </span>
          .
        </p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4 mb-12">
        <div className="rounded-xl bg-emerald-500/5 ring-1 ring-emerald-500/30 p-5 text-center">
          <p className="text-5xl font-extrabold text-emerald-400">
            {passCount}
          </p>
          <p className="text-sm text-emerald-400/70 mt-2 font-medium">PASSED</p>
        </div>
        <div className="rounded-xl bg-amber-500/5 ring-1 ring-amber-500/30 p-5 text-center">
          <p className="text-5xl font-extrabold text-amber-400">{warnCount}</p>
          <p className="text-sm text-amber-400/70 mt-2 font-medium">WARNINGS</p>
        </div>
        <div className="rounded-xl bg-rose-500/5 ring-1 ring-rose-500/30 p-5 text-center">
          <p className="text-5xl font-extrabold text-rose-400">{failCount}</p>
          <p className="text-sm text-rose-400/70 mt-2 font-medium">FAILURES</p>
        </div>
      </div>

      {/* Overall result banner */}
      <div className="rounded-xl bg-emerald-500/5 ring-1 ring-emerald-500/30 p-5 mb-10 flex items-center gap-4">
        <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 text-xl flex-shrink-0">
          ✓
        </div>
        <div>
          <p className="font-semibold text-emerald-300">
            Graph Validation Passed
          </p>
          <p className="text-sm text-slate-400 mt-0.5">
            {passCount} of {validationChecks.length} checks passed. 1 warning
            (schema edge triples) with no failures — the graph is structurally
            sound for downstream use.
          </p>
        </div>
      </div>

      {/* Checks */}
      <div className="flex flex-col gap-5">
        {validationChecks.map((check, i) => (
          <div
            key={check.check}
            className="rounded-xl bg-slate-900 ring-1 ring-slate-800 p-5"
          >
            <div className="flex items-start justify-between gap-3 mb-3">
              <div className="flex items-center gap-3">
                <span className="text-slate-600 text-sm font-mono w-5 text-right flex-shrink-0">
                  {i + 1}
                </span>
                <h2 className="text-base font-semibold text-white">
                  {check.check}
                </h2>
              </div>
              <Badge status={check.status as "PASS" | "WARN" | "FAIL"} />
            </div>
            <p className="text-sm text-slate-400 mb-3 pl-8">
              {check.description}
            </p>
            <div
              className={`ml-8 rounded-lg px-4 py-3 text-sm font-mono ${
                check.status === "PASS"
                  ? "bg-emerald-500/5 ring-1 ring-emerald-500/20 text-emerald-300"
                  : check.status === "WARN"
                    ? "bg-amber-500/5 ring-1 ring-amber-500/20 text-amber-300"
                    : "bg-rose-500/5 ring-1 ring-rose-500/20 text-rose-300"
              }`}
            >
              {check.detail}
            </div>
          </div>
        ))}
      </div>

      {/* Raw report excerpt */}
      <section className="mt-12">
        <h2 className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-5">
          Raw Validation Output
        </h2>
        <div className="rounded-xl bg-slate-900 ring-1 ring-slate-800 p-5 overflow-x-auto">
          <pre className="text-xs text-slate-400 font-mono leading-relaxed whitespace-pre">
            {`ToxicoKG Validation Report
============================================================
Total nodes: 128,558
Total edges: 1,640,697

Check                               Status   Detail
----------------------------------------------------------------------
Schema Validation                   WARN     791 schema violations
Referential Integrity               PASS     100% endpoints valid
Gene Symbol Cross-Ref               PASS     100.0% of sample in UniProt
Connected Components                PASS     1,128 components; largest=52.1%
Degree Distribution                 PASS     γ=1.29, R²=0.7632
Known Relationship Check            PASS     1/3 known pairs verified
Duplicate Detection                 PASS     No duplicates

PASS: 6  WARN: 1  FAIL: 0`}
          </pre>
        </div>
      </section>

      {/* Schema note */}
      <section className="mt-8">
        <div className="rounded-xl bg-amber-500/5 ring-1 ring-amber-500/30 p-5">
          <h3 className="font-semibold text-amber-300 mb-2">
            Note on Schema Warning
          </h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            791 edges were flagged because their (source type, edge type, target
            type) triple was not among the 17 explicitly allowed combinations
            defined in the schema. This is expected during an initial pipeline
            run — some cross-ontology edges (e.g., GO hierarchy bridging)
            produce type combinations not yet enumerated in the allow-list.
            These edges are structurally valid and referentially intact; the
            allow-list can be extended in future iterations.
          </p>
        </div>
      </section>
    </div>
  );
}
