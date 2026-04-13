# ToxicoKG Report

An interactive web report for **ToxicoKG** — a large-scale multi-source biomedical Knowledge Graph built from CTD, STRING, UniProt, SIDER, Gene Ontology, ChEMBL, and ChEBI.

## Live Site

Deployed on Vercel: **[your-url-here.vercel.app]**

## What's Inside

| Page            | Description                                                                     |
| --------------- | ------------------------------------------------------------------------------- |
| Overview        | Key stats: 128,558 nodes, 1,640,697 edges, pipeline summary, validation summary |
| Pipeline        | 6-stage build pipeline with scripts and outputs                                 |
| Data Sources    | All 10 integrated databases with record counts and contributions                |
| Knowledge Graph | Node/edge type breakdowns with interactive charts                               |
| Validation      | 7-check automated validation report (6 PASS, 1 WARN, 0 FAIL)                    |

## Tech Stack

- **Next.js 14** (App Router, static export)
- **Tailwind CSS** for styling
- **Recharts** for charts
- **TypeScript** throughout

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) → New Project → Import your repo.
3. Vercel auto-detects Next.js. Click Deploy.
4. Share the generated URL with your teacher.

## Data

All data shown is derived directly from the pipeline output files:

- `output/toxicokg_summary.json`
- `output/validation_report.txt`
- `output/toxicokg_nodes.csv` (128,558 rows)
- `output/toxicokg_edges.csv` (1,640,697 rows)
- Individual extracted CSVs from each data source
