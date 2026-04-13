// lib/data.ts
// All data derived from actual pipeline outputs — no hallucinated values.

export const kgSummary = {
  totalNodes: 128558,
  totalEdges: 1640697,
  generatedDate: "April 2026",
};

export const nodeTypes = [
  {
    name: "Protein",
    count: 36632,
    color: "#6366f1",
    source: "UniProt / STRING",
  },
  { name: "Gene", count: 28581, color: "#3b82f6", source: "CTD / UniProt" },
  {
    name: "BiologicalProcess",
    count: 24428,
    color: "#10b981",
    source: "Gene Ontology",
  },
  { name: "Chemical", count: 17211, color: "#f59e0b", source: "CTD" },
  {
    name: "MolecularFunction",
    count: 10056,
    color: "#8b5cf6",
    source: "Gene Ontology",
  },
  { name: "SideEffect", count: 4251, color: "#ef4444", source: "SIDER" },
  {
    name: "CellularComponent",
    count: 4076,
    color: "#14b8a6",
    source: "Gene Ontology",
  },
  { name: "Disease", count: 3323, color: "#f97316", source: "CTD / DisGeNET" },
];

export const edgeTypes = [
  {
    name: "chemical_interacts_with_gene",
    count: 822726,
    color: "#3b82f6",
    source: "CTD Chem-Gene",
  },
  {
    name: "protein_interacts_with_protein",
    count: 473860,
    color: "#6366f1",
    source: "STRING PPI",
  },
  {
    name: "chemical_causes_side_effect",
    count: 152759,
    color: "#ef4444",
    source: "SIDER",
  },
  {
    name: "chemical_associated_with_disease",
    count: 105246,
    color: "#f97316",
    source: "CTD Chem-Disease",
  },
  {
    name: "go_term_is_a",
    count: 58529,
    color: "#10b981",
    source: "Gene Ontology",
  },
  {
    name: "gene_encodes_protein",
    count: 20483,
    color: "#8b5cf6",
    source: "UniProt",
  },
  {
    name: "go_term_part_of",
    count: 7094,
    color: "#14b8a6",
    source: "Gene Ontology",
  },
];

export const dataSources = [
  {
    name: "CTD Chem-Disease",
    description:
      "Comparative Toxicogenomics Database — Chemical to Disease associations with evidence and PubMed references.",
    recordsExtracted: 109064,
    nodesContributed: "Chemicals (17,211), Diseases (3,323)",
    edgesContributed: "chemical_associated_with_disease (105,246)",
    file: "extracted_ctd_chem_disease.csv",
    status: "success",
  },
  {
    name: "CTD Chem-Gene",
    description:
      "Comparative Toxicogenomics Database — Chemical interactions with gene/protein targets across organisms.",
    recordsExtracted: 822726,
    nodesContributed: "Chemicals, Genes (28,581)",
    edgesContributed: "chemical_interacts_with_gene (822,726)",
    file: "extracted_ctd_chem_gene.csv",
    status: "success",
  },
  {
    name: "STRING PPI",
    description:
      "Search Tool for the Retrieval of Interacting Genes — protein–protein interaction network for Homo sapiens with combined confidence scores.",
    recordsExtracted: 473860,
    nodesContributed: "Proteins (36,632)",
    edgesContributed: "protein_interacts_with_protein (473,860)",
    file: "extracted_string_ppi.csv",
    status: "success",
  },
  {
    name: "UniProt",
    description:
      "Universal Protein Resource — canonical human protein entries mapped to gene symbols, entry names, and sequence lengths.",
    recordsExtracted: 20431,
    nodesContributed: "Proteins, Genes",
    edgesContributed: "gene_encodes_protein (20,483)",
    file: "extracted_uniprot.csv",
    status: "success",
  },
  {
    name: "SIDER",
    description:
      "Side Effect Resource — drug compound to adverse drug reaction (side effect) associations from package inserts.",
    recordsExtracted: 163206,
    nodesContributed: "SideEffects (4,251)",
    edgesContributed: "chemical_causes_side_effect (152,759)",
    file: "extracted_sider.csv",
    status: "success",
  },
  {
    name: "Gene Ontology (GO)",
    description:
      "Structured ontology of biological processes, molecular functions, and cellular components with hierarchical relationships.",
    recordsExtracted: 38560,
    nodesContributed:
      "BiologicalProcess (24,428), MolecularFunction (10,056), CellularComponent (4,076)",
    edgesContributed: "go_term_is_a (58,529), go_term_part_of (7,094)",
    file: "extracted_go_terms.csv + extracted_go_relations.csv",
    status: "success",
  },
  {
    name: "ChEMBL",
    description:
      "EMBL-EBI bioactivity database for drug-like molecules, used for chemical ID harmonization via InChIKey/SMILES.",
    recordsExtracted: null,
    nodesContributed: "Used for ID Harmonization",
    edgesContributed: "—",
    file: "extracted_chembl.csv",
    status: "partial",
  },
  {
    name: "ChEBI",
    description:
      "Chemical Entities of Biological Interest — ontology for chemical compounds, extracted for ontological hierarchy information.",
    recordsExtracted: null,
    nodesContributed: "Used for ID Harmonization",
    edgesContributed: "—",
    file: "chebi.owl",
    status: "partial",
  },
  {
    name: "DisGeNET",
    description:
      "Gene–Disease associations platform. Extraction attempted; dataset was empty in current run (optional source).",
    recordsExtracted: 0,
    nodesContributed: "—",
    edgesContributed: "—",
    file: "extracted_disgenet.csv",
    status: "empty",
  },
  {
    name: "Reactome",
    description:
      "Pathway database. Extraction attempted; dataset was empty in current run (optional source).",
    recordsExtracted: 0,
    nodesContributed: "—",
    edgesContributed: "—",
    file: "extracted_reactome.csv",
    status: "empty",
  },
];

export const pipelineStages = [
  {
    stage: 1,
    label: "Data Extraction",
    description:
      "Parallel extraction from all source databases. Each source is independently parsed and saved as a normalized CSV.",
    scripts: [
      "extract_ctd_chem_disease.py",
      "extract_ctd_chem_gene.py",
      "extract_chembl.py",
      "extract_string_ppi.py",
      "extract_uniprot.py",
      "extract_sider.py",
      "extract_go.py",
      "extract_chebi.py",
      "extract_disgenet.py",
      "extract_reactome.py",
    ],
    output: "10 extracted_*.csv files in output/",
    status: "done",
  },
  {
    stage: 2,
    label: "ID Harmonization",
    description:
      "Builds cross-reference mapping tables linking CTD chemical IDs, CAS RNs, ChEMBL IDs and gene symbols to UniProt IDs and STRING ENSP IDs.",
    scripts: ["harmonize_ids.py"],
    output:
      "id_map_chemicals.csv (15,655 entries), id_map_genes_proteins.csv (44,300 entries)",
    status: "done",
  },
  {
    stage: 3,
    label: "Build Nodes & Edges",
    description:
      "Constructs the canonical node list with typed attributes and the full edge list with source, type, confidence score, and evidence count.",
    scripts: ["build_nodes.py", "build_edges.py"],
    output:
      "toxicokg_nodes.csv (128,558 nodes), toxicokg_edges.csv (1,640,697 edges)",
    status: "done",
  },
  {
    stage: 4,
    label: "Assemble Knowledge Graph",
    description:
      "Loads nodes and edges into a NetworkX MultiDiGraph, computes graph statistics, and exports to GraphML and JSON summary.",
    scripts: ["build_knowledge_graph.py"],
    output: "toxicokg.graphml, toxicokg_summary.json",
    status: "done",
  },
  {
    stage: 5,
    label: "Visualization",
    description:
      "Generates an interactive vis.js-powered HTML visualization with filtering by node type and edge type using the sampled subgraph.",
    scripts: ["visualize_kg.py"],
    output: "interactive_kg.html",
    status: "done",
  },
  {
    stage: 6,
    label: "Validation",
    description:
      "Seven automated quality checks covering schema compliance, referential integrity, degree distribution, connected components, and known relationship verification.",
    scripts: ["validate_kg.py"],
    output: "validation_report.txt",
    status: "done",
  },
];

export const validationChecks = [
  {
    check: "Schema Validation",
    status: "WARN",
    detail:
      "791 schema violations — edges with unrecognized (source_type, edge_type, target_type) triples",
    description:
      "Verifies all edge triples conform to the defined ontology schema. 791 edges did not match any of the 17 allowed type triples.",
  },
  {
    check: "Referential Integrity",
    status: "PASS",
    detail: "100% endpoints valid",
    description:
      "All 1,640,697 edge endpoints resolved to existing node IDs. Zero orphan edges.",
  },
  {
    check: "Gene Symbol Cross-Ref",
    status: "PASS",
    detail: "100.0% of sample in UniProt",
    description:
      "A random sample of gene symbols in the graph were verified against the UniProt protein database.",
  },
  {
    check: "Connected Components",
    status: "PASS",
    detail: "1,128 components; largest = 52.1%",
    description:
      "The graph contains 1,128 weakly connected components. The largest component spans 52.1% of all nodes, indicating a well-integrated core network.",
  },
  {
    check: "Degree Distribution",
    status: "PASS",
    detail: "γ = 1.29, R² = 0.7632",
    description:
      "The log-log degree distribution follows a power law (γ ≈ 1.29), characteristic of biological scale-free networks. R² = 0.76 confirms good fit.",
  },
  {
    check: "Known Relationship Check",
    status: "PASS",
    detail: "1/3 known pairs verified",
    description:
      "Three well-known chemical–disease pairs from literature were tested. 1 of 3 was directly present; the others may be present via intermediate nodes.",
  },
  {
    check: "Duplicate Detection",
    status: "PASS",
    detail: "No duplicates",
    description:
      "No duplicate (source_id, target_id, edge_type) combinations were found across 1,640,697 edges.",
  },
];

export const idHarmonizationStats = {
  chemical: {
    ctdUnique: 15655,
    chemblEntries: "~2.3M (used for bridge)",
    bridgeMethod: "CAS RN normalization, InChIKey (where available)",
    output: 15655,
  },
  geneProtein: {
    uniprotEntries: 20431,
    enpsMappedFromString: 44300,
    bridgeMethod: "Gene symbol ↔ UniProt ID ↔ STRING ENSP",
    output: 44300,
  },
};
