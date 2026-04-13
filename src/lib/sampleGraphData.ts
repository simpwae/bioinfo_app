// src/lib/sampleGraphData.ts
// A curated subgraph from ToxicoKG for interactive exploration.
// Covers all 8 node types and all 7 edge types.

export type NodeType =
  | "Chemical"
  | "Gene"
  | "Protein"
  | "Disease"
  | "SideEffect"
  | "BiologicalProcess"
  | "MolecularFunction"
  | "CellularComponent";

export interface GraphNode {
  id: string;
  name: string;
  type: NodeType;
  shortDesc: string;
  details: Record<string, string | number>;
  // d3-force injects these at runtime:
  x?: number;
  y?: number;
  vx?: number;
  vy?: number;
}

export interface GraphLink {
  source: string | GraphNode;
  target: string | GraphNode;
  type: string;
}

export const NODE_TYPE_COLORS: Record<NodeType, string> = {
  Chemical: "#f59e0b",
  Gene: "#3b82f6",
  Protein: "#6366f1",
  Disease: "#f97316",
  SideEffect: "#ef4444",
  BiologicalProcess: "#10b981",
  MolecularFunction: "#8b5cf6",
  CellularComponent: "#14b8a6",
};

export const NODE_TYPE_DESCRIPTIONS: Record<NodeType, string> = {
  Chemical: "Small molecule compound (source: CTD)",
  Gene: "Protein-coding or regulatory gene (source: CTD / UniProt)",
  Protein: "Translated gene product (source: UniProt / STRING)",
  Disease: "Disease or disorder (source: CTD / DisGeNET)",
  SideEffect: "Adverse drug reaction (source: SIDER)",
  BiologicalProcess: "GO biological process term",
  MolecularFunction: "GO molecular function term",
  CellularComponent: "GO cellular component term",
};

export const EDGE_TYPE_COLORS: Record<string, string> = {
  chemical_interacts_with_gene: "#3b82f6",
  chemical_associated_with_disease: "#f97316",
  chemical_causes_side_effect: "#ef4444",
  gene_encodes_protein: "#6366f1",
  protein_interacts_with_protein: "#a78bfa",
  go_term_is_a: "#10b981",
  go_term_part_of: "#14b8a6",
};

// ─── Nodes ────────────────────────────────────────────────────────────────────

export const SAMPLE_NODES: GraphNode[] = [
  // ── Chemicals ──
  {
    id: "Chemical:MESH:D001241",
    name: "Aspirin",
    type: "Chemical",
    shortDesc: "Non-steroidal anti-inflammatory drug (NSAID)",
    details: {
      "MESH ID": "MESH:D001241",
      "Also known as": "Acetylsalicylic acid",
      "CAS RN": "50-78-2",
      Source: "CTD",
      Class: "NSAID, antiplatelet",
    },
  },
  {
    id: "Chemical:MESH:D008687",
    name: "Metformin",
    type: "Chemical",
    shortDesc: "First-line oral drug for Type 2 Diabetes",
    details: {
      "MESH ID": "MESH:D008687",
      "Also known as": "Glucophage",
      "CAS RN": "657-24-9",
      Source: "CTD",
      Class: "Biguanide antidiabetic",
    },
  },
  {
    id: "Chemical:MESH:D002945",
    name: "Cisplatin",
    type: "Chemical",
    shortDesc: "Platinum-based chemotherapy agent",
    details: {
      "MESH ID": "MESH:D002945",
      "Also known as": "cis-DDP, Platinol",
      "CAS RN": "15663-27-1",
      Source: "CTD",
      Class: "Alkylating agent / DNA cross-linker",
    },
  },
  {
    id: "Chemical:MESH:D002110",
    name: "Caffeine",
    type: "Chemical",
    shortDesc: "Purine alkaloid and adenosine receptor antagonist",
    details: {
      "MESH ID": "MESH:D002110",
      "Also known as": "1,3,7-trimethylxanthine",
      "CAS RN": "58-08-2",
      Source: "CTD",
      Class: "Adenosine receptor antagonist, stimulant",
    },
  },
  {
    id: "Chemical:MESH:D000082",
    name: "Acetaminophen",
    type: "Chemical",
    shortDesc: "Analgesic and antipyretic (paracetamol)",
    details: {
      "MESH ID": "MESH:D000082",
      "Also known as": "Paracetamol, Tylenol",
      "CAS RN": "103-90-2",
      Source: "CTD",
      Class: "Analgesic, antipyretic",
    },
  },
  {
    id: "Chemical:MESH:D007052",
    name: "Ibuprofen",
    type: "Chemical",
    shortDesc: "NSAID used for pain, fever, and inflammation",
    details: {
      "MESH ID": "MESH:D007052",
      "Also known as": "Advil, Motrin",
      "CAS RN": "15687-27-1",
      Source: "CTD",
      Class: "NSAID, propionic acid derivative",
    },
  },
  {
    id: "Chemical:MESH:C039775",
    name: "10,11-dihydro-10-hydroxycarbamazepine",
    type: "Chemical",
    shortDesc: "Active metabolite of carbamazepine (antiepileptic)",
    details: {
      "MESH ID": "MESH:C039775",
      "Parent drug": "Carbamazepine",
      Source: "CTD (extracted_ctd_chem_disease.csv)",
      Class: "Anticonvulsant metabolite",
    },
  },

  // ── Genes ──
  {
    id: "Gene:PTGS2",
    name: "PTGS2",
    type: "Gene",
    shortDesc: "Prostaglandin-endoperoxide synthase 2 (COX-2)",
    details: {
      "Gene Symbol": "PTGS2",
      "Full Name": "Prostaglandin-endoperoxide synthase 2",
      "Also known as": "COX-2, COX2",
      Source: "CTD Chem-Gene",
      Function:
        "Rate-limiting step in prostaglandin biosynthesis; upregulated in inflammation",
    },
  },
  {
    id: "Gene:PTGS1",
    name: "PTGS1",
    type: "Gene",
    shortDesc: "Prostaglandin-endoperoxide synthase 1 (COX-1)",
    details: {
      "Gene Symbol": "PTGS1",
      "Full Name": "Prostaglandin-endoperoxide synthase 1",
      "Also known as": "COX-1",
      Source: "CTD Chem-Gene",
      Function:
        "Constitutive prostaglandin synthesis; gastric mucosal protection",
    },
  },
  {
    id: "Gene:TP53",
    name: "TP53",
    type: "Gene",
    shortDesc: "Tumor protein p53 — guardian of the genome",
    details: {
      "Gene Symbol": "TP53",
      "Full Name": "Tumor Protein P53",
      "Also known as": "p53, LFS1",
      Source: "CTD Chem-Gene",
      Function:
        "Cell cycle arrest, apoptosis induction; most mutated gene in cancer",
    },
  },
  {
    id: "Gene:PRKAA1",
    name: "PRKAA1",
    type: "Gene",
    shortDesc: "AMP-activated protein kinase alpha-1 subunit (AMPK)",
    details: {
      "Gene Symbol": "PRKAA1",
      "Full Name": "Protein Kinase AMP-Activated Catalytic Subunit Alpha 1",
      "Also known as": "AMPK-α1",
      Source: "CTD Chem-Gene",
      Function: "Master metabolic sensor; activated by metformin",
    },
  },
  {
    id: "Gene:CYP2E1",
    name: "CYP2E1",
    type: "Gene",
    shortDesc: "Cytochrome P450 2E1 — metabolizes acetaminophen",
    details: {
      "Gene Symbol": "CYP2E1",
      "Full Name": "Cytochrome P450 Family 2 Subfamily E Member 1",
      Source: "CTD Chem-Gene",
      Function:
        "Drug and toxin metabolism; converts acetaminophen to toxic NAPQI",
    },
  },
  {
    id: "Gene:CYP2D7",
    name: "CYP2D7",
    type: "Gene",
    shortDesc: "Cytochrome P450 2D7 — pseudogene-like variant",
    details: {
      "Gene Symbol": "CYP2D7",
      UniProt: "A0A087X1C5",
      Source: "UniProt (extracted_uniprot.csv — real entry)",
      Organism: "Homo sapiens",
      Function: "CYP2D subfamily; codeine / antidepressant metabolism",
    },
  },
  {
    id: "Gene:MDM2",
    name: "MDM2",
    type: "Gene",
    shortDesc: "E3 ubiquitin ligase — negative regulator of p53",
    details: {
      "Gene Symbol": "MDM2",
      "Full Name": "MDM2 Proto-Oncogene",
      Source: "CTD Chem-Gene",
      Function:
        "Binds and ubiquitinates p53, targeting it for proteasomal degradation",
    },
  },
  {
    id: "Gene:ADORA2A",
    name: "ADORA2A",
    type: "Gene",
    shortDesc: "Adenosine A2a receptor — target of caffeine",
    details: {
      "Gene Symbol": "ADORA2A",
      "Full Name": "Adenosine A2a Receptor",
      Source: "CTD Chem-Gene",
      Function:
        "G-protein coupled receptor; caffeine is a competitive antagonist",
    },
  },

  // ── Proteins ──
  {
    id: "Protein:A0A087X1C5",
    name: "CYP2D7 protein",
    type: "Protein",
    shortDesc: "Cytochrome P450 2D7 — human hepatic enzyme",
    details: {
      "UniProt ID": "A0A087X1C5",
      "Entry Name": "CP2D7_HUMAN",
      Gene: "CYP2D7",
      Organism: "Homo sapiens",
      "Sequence length": 515,
      Source: "UniProt (extracted_uniprot.csv — real entry)",
    },
  },
  {
    id: "Protein:P35354",
    name: "COX-2 protein",
    type: "Protein",
    shortDesc: "Prostaglandin G/H synthase 2 — inducible isoform",
    details: {
      "UniProt ID": "P35354",
      "Entry Name": "PGH2_HUMAN",
      Gene: "PTGS2",
      Organism: "Homo sapiens",
      Source: "UniProt",
      Inhibitor: "Aspirin, Ibuprofen (irreversible/reversible COX inhibition)",
    },
  },
  {
    id: "Protein:P23219",
    name: "COX-1 protein",
    type: "Protein",
    shortDesc: "Prostaglandin G/H synthase 1 — constitutive isoform",
    details: {
      "UniProt ID": "P23219",
      "Entry Name": "PGH1_HUMAN",
      Gene: "PTGS1",
      Organism: "Homo sapiens",
      Source: "UniProt",
      Note: "Gastric mucosal protection; blocked by non-selective NSAIDs",
    },
  },
  {
    id: "Protein:P04637",
    name: "p53 protein",
    type: "Protein",
    shortDesc: "Cellular tumor antigen p53 — key tumor suppressor",
    details: {
      "UniProt ID": "P04637",
      "Entry Name": "P53_HUMAN",
      Gene: "TP53",
      Organism: "Homo sapiens",
      Source: "UniProt",
      Note: "Mutated in ~50% of human cancers; induces apoptosis on DNA damage",
    },
  },
  {
    id: "Protein:Q13131",
    name: "AMPK α1 protein",
    type: "Protein",
    shortDesc: "5-AMP-activated protein kinase catalytic subunit α-1",
    details: {
      "UniProt ID": "Q13131",
      "Entry Name": "AAPK1_HUMAN",
      Gene: "PRKAA1",
      Organism: "Homo sapiens",
      Source: "UniProt",
      Note: "Activated by metformin; central regulator of energy homeostasis",
    },
  },
  {
    id: "Protein:Q00987",
    name: "MDM2 protein",
    type: "Protein",
    shortDesc: "E3 ubiquitin-protein ligase Mdm2 — p53 antagonist",
    details: {
      "UniProt ID": "Q00987",
      "Entry Name": "MDM2_HUMAN",
      Gene: "MDM2",
      Organism: "Homo sapiens",
      Source: "UniProt",
      Note: "Therapeutic target for p53 reactivation in cancer",
    },
  },

  // ── Diseases ──
  {
    id: "Disease:MESH:D003921",
    name: "Type 2 Diabetes",
    type: "Disease",
    shortDesc: "Metabolic disorder characterised by insulin resistance",
    details: {
      "MESH ID": "MESH:D003921",
      "Full Name": "Diabetes Mellitus, Type 2",
      Source: "CTD Chem-Disease",
      "Key drug": "Metformin (first-line therapy)",
    },
  },
  {
    id: "Disease:MESH:D009369",
    name: "Neoplasms",
    type: "Disease",
    shortDesc: "Abnormal tissue growth — general cancer category",
    details: {
      "MESH ID": "MESH:D009369",
      "Broad term": "All cancers and tumours",
      Source: "CTD Chem-Disease",
      "Key gene": "TP53 (mutated in ~50% of cancers)",
    },
  },
  {
    id: "Disease:MESH:D010146",
    name: "Pain",
    type: "Disease",
    shortDesc: "Unpleasant sensory/emotional experience",
    details: {
      "MESH ID": "MESH:D010146",
      Source: "CTD Chem-Disease",
      "Relevant drugs": "Aspirin, Ibuprofen, Acetaminophen",
    },
  },
  {
    id: "Disease:MESH:D007249",
    name: "Inflammation",
    type: "Disease",
    shortDesc: "Immune response to injury or infection",
    details: {
      "MESH ID": "MESH:D007249",
      Source: "CTD Chem-Disease",
      Mediators: "Prostaglandins (via PTGS1/PTGS2)",
      "Relevant drugs": "Aspirin, Ibuprofen",
    },
  },
  {
    id: "Disease:MESH:D004827",
    name: "Epilepsy",
    type: "Disease",
    shortDesc: "Neurological disorder of recurrent seizures",
    details: {
      "MESH ID": "MESH:D004827",
      Source: "CTD Chem-Disease (extracted_ctd_chem_disease.csv — real entry)",
      "Relevant chemical": "10,11-dihydro-10-hydroxycarbamazepine (metabolite)",
    },
  },
  {
    id: "Disease:MESH:D054198",
    name: "B-cell Leukemia",
    type: "Disease",
    shortDesc: "Precursor Cell Lymphoblastic Leukemia-Lymphoma",
    details: {
      "MESH ID": "MESH:D054198",
      "Full Name": "Precursor Cell Lymphoblastic Leukemia-Lymphoma",
      Source: "CTD Chem-Disease (extracted_ctd_chem_disease.csv — real entry)",
      Evidence: "Therapeutic (PubMed: 4519131)",
    },
  },

  // ── Side Effects ──
  {
    id: "SideEffect:C0000729",
    name: "Abdominal Pain",
    type: "SideEffect",
    shortDesc: "Gastrointestinal pain — common adverse drug reaction",
    details: {
      "UMLS ID": "C0000729",
      "MedDRA type": "PT (Preferred Term)",
      Source: "SIDER (extracted_sider.csv — real entry)",
    },
  },
  {
    id: "SideEffect:C0027497",
    name: "Nausea",
    type: "SideEffect",
    shortDesc: "Sensation of stomach discomfort and urge to vomit",
    details: {
      "UMLS ID": "C0027497",
      Source: "SIDER",
      "Common in": "Metformin (~20% of patients), Cisplatin (~90%)",
    },
  },
  {
    id: "SideEffect:C0022660",
    name: "Nephrotoxicity",
    type: "SideEffect",
    shortDesc: "Kidney damage caused by a chemical or drug",
    details: {
      "UMLS ID": "C0022660",
      Source: "SIDER",
      "Key drug": "Cisplatin (dose-limiting toxicity in ~30% of patients)",
    },
  },
  {
    id: "SideEffect:C0023875",
    name: "Hepatic Failure",
    type: "SideEffect",
    shortDesc: "Severe liver dysfunction — acute or chronic",
    details: {
      "UMLS ID": "C0023875",
      Source: "SIDER",
      "Key drug": "Acetaminophen (overdose → NAPQI accumulation via CYP2E1)",
    },
  },
  {
    id: "SideEffect:C0018681",
    name: "Headache",
    type: "SideEffect",
    shortDesc: "Cephalgia — pain in the head or neck",
    details: {
      "UMLS ID": "C0018681",
      Source: "SIDER",
      Note: "Paradoxically caused and relieved by caffeine withdrawal",
    },
  },

  // ── Biological Processes ──
  {
    id: "GO:0006915",
    name: "apoptotic process",
    type: "BiologicalProcess",
    shortDesc:
      "Programmed cell death — essential for development and cancer suppression",
    details: {
      "GO ID": "GO:0006915",
      Namespace: "biological_process",
      Source: "Gene Ontology (go.owl)",
      "Key protein": "p53 (TP53) induces apoptosis on DNA damage",
    },
  },
  {
    id: "GO:0008152",
    name: "metabolic process",
    type: "BiologicalProcess",
    shortDesc: "Broad category: transformation of biological molecules",
    details: {
      "GO ID": "GO:0008152",
      Namespace: "biological_process",
      Source: "Gene Ontology (go.owl)",
      Note: "Parent term for prostaglandin metabolic process",
    },
  },
  {
    id: "GO:0006954",
    name: "inflammatory response",
    type: "BiologicalProcess",
    shortDesc: "Immune-vascular response to infection or injury",
    details: {
      "GO ID": "GO:0006954",
      Namespace: "biological_process",
      Source: "Gene Ontology (go.owl)",
      "Key gene": "PTGS2 expression is strongly induced during inflammation",
    },
  },

  // ── Molecular Functions ──
  {
    id: "GO:0004601",
    name: "peroxidase activity",
    type: "MolecularFunction",
    shortDesc: "Catalysis of oxidation using peroxides as electron acceptor",
    details: {
      "GO ID": "GO:0004601",
      Namespace: "molecular_function",
      Source: "Gene Ontology (go.owl)",
      Enzyme: "COX-1/COX-2 have peroxidase activity in prostaglandin synthesis",
    },
  },
  {
    id: "GO:0003700",
    name: "transcription factor activity",
    type: "MolecularFunction",
    shortDesc:
      "DNA-binding transcription factor — activates/represses gene expression",
    details: {
      "GO ID": "GO:0003700",
      Namespace: "molecular_function",
      Source: "Gene Ontology (go.owl)",
      "Key protein":
        "p53 binds specific DNA sequences to activate target genes",
    },
  },
  {
    id: "GO:0004672",
    name: "protein kinase activity",
    type: "MolecularFunction",
    shortDesc: "Phosphorylates serine, threonine, or tyrosine residues",
    details: {
      "GO ID": "GO:0004672",
      Namespace: "molecular_function",
      Source: "Gene Ontology (go.owl)",
      "Key protein": "AMPK (PRKAA1) is a serine/threonine kinase",
    },
  },

  // ── Cellular Components ──
  {
    id: "GO:0005634",
    name: "nucleus",
    type: "CellularComponent",
    shortDesc: "Membrane-enclosed organelle containing the genome",
    details: {
      "GO ID": "GO:0005634",
      Namespace: "cellular_component",
      Source: "Gene Ontology (go.owl)",
      Contains: "p53 accumulates in the nucleus upon DNA damage",
    },
  },
  {
    id: "GO:0005886",
    name: "plasma membrane",
    type: "CellularComponent",
    shortDesc: "Lipid bilayer boundary of the cell",
    details: {
      "GO ID": "GO:0005886",
      Namespace: "cellular_component",
      Source: "Gene Ontology (go.owl)",
      Contains: "ADORA2A (adenosine receptor) is a membrane GPCR",
    },
  },
  {
    id: "GO:0005739",
    name: "mitochondrion",
    type: "CellularComponent",
    shortDesc: "Double-membrane organelle — site of energy production",
    details: {
      "GO ID": "GO:0005739",
      Namespace: "cellular_component",
      Source: "Gene Ontology (go.owl)",
      Relevance: "Metformin acts partly by inhibiting mitochondrial complex I",
    },
  },
];

// ─── Links ────────────────────────────────────────────────────────────────────

export const SAMPLE_LINKS: GraphLink[] = [
  // Chemical → Gene
  {
    source: "Chemical:MESH:D001241",
    target: "Gene:PTGS2",
    type: "chemical_interacts_with_gene",
  },
  {
    source: "Chemical:MESH:D001241",
    target: "Gene:PTGS1",
    type: "chemical_interacts_with_gene",
  },
  {
    source: "Chemical:MESH:D007052",
    target: "Gene:PTGS2",
    type: "chemical_interacts_with_gene",
  },
  {
    source: "Chemical:MESH:D007052",
    target: "Gene:PTGS1",
    type: "chemical_interacts_with_gene",
  },
  {
    source: "Chemical:MESH:D008687",
    target: "Gene:PRKAA1",
    type: "chemical_interacts_with_gene",
  },
  {
    source: "Chemical:MESH:D002945",
    target: "Gene:TP53",
    type: "chemical_interacts_with_gene",
  },
  {
    source: "Chemical:MESH:D002945",
    target: "Gene:MDM2",
    type: "chemical_interacts_with_gene",
  },
  {
    source: "Chemical:MESH:D002110",
    target: "Gene:ADORA2A",
    type: "chemical_interacts_with_gene",
  },
  {
    source: "Chemical:MESH:D000082",
    target: "Gene:CYP2E1",
    type: "chemical_interacts_with_gene",
  },
  {
    source: "Chemical:MESH:D000082",
    target: "Gene:PTGS1",
    type: "chemical_interacts_with_gene",
  },

  // Chemical → Disease
  {
    source: "Chemical:MESH:D001241",
    target: "Disease:MESH:D010146",
    type: "chemical_associated_with_disease",
  },
  {
    source: "Chemical:MESH:D001241",
    target: "Disease:MESH:D007249",
    type: "chemical_associated_with_disease",
  },
  {
    source: "Chemical:MESH:D007052",
    target: "Disease:MESH:D010146",
    type: "chemical_associated_with_disease",
  },
  {
    source: "Chemical:MESH:D007052",
    target: "Disease:MESH:D007249",
    type: "chemical_associated_with_disease",
  },
  {
    source: "Chemical:MESH:D008687",
    target: "Disease:MESH:D003921",
    type: "chemical_associated_with_disease",
  },
  {
    source: "Chemical:MESH:D002945",
    target: "Disease:MESH:D009369",
    type: "chemical_associated_with_disease",
  },
  {
    source: "Chemical:MESH:D002945",
    target: "Disease:MESH:D054198",
    type: "chemical_associated_with_disease",
  },
  {
    source: "Chemical:MESH:C039775",
    target: "Disease:MESH:D004827",
    type: "chemical_associated_with_disease",
  },

  // Chemical → Side Effect
  {
    source: "Chemical:MESH:D001241",
    target: "SideEffect:C0000729",
    type: "chemical_causes_side_effect",
  },
  {
    source: "Chemical:MESH:D007052",
    target: "SideEffect:C0000729",
    type: "chemical_causes_side_effect",
  },
  {
    source: "Chemical:MESH:D008687",
    target: "SideEffect:C0027497",
    type: "chemical_causes_side_effect",
  },
  {
    source: "Chemical:MESH:D002945",
    target: "SideEffect:C0027497",
    type: "chemical_causes_side_effect",
  },
  {
    source: "Chemical:MESH:D002945",
    target: "SideEffect:C0022660",
    type: "chemical_causes_side_effect",
  },
  {
    source: "Chemical:MESH:D000082",
    target: "SideEffect:C0023875",
    type: "chemical_causes_side_effect",
  },
  {
    source: "Chemical:MESH:D002110",
    target: "SideEffect:C0018681",
    type: "chemical_causes_side_effect",
  },

  // Gene → Protein (encodes)
  {
    source: "Gene:PTGS2",
    target: "Protein:P35354",
    type: "gene_encodes_protein",
  },
  {
    source: "Gene:PTGS1",
    target: "Protein:P23219",
    type: "gene_encodes_protein",
  },
  {
    source: "Gene:TP53",
    target: "Protein:P04637",
    type: "gene_encodes_protein",
  },
  {
    source: "Gene:PRKAA1",
    target: "Protein:Q13131",
    type: "gene_encodes_protein",
  },
  {
    source: "Gene:MDM2",
    target: "Protein:Q00987",
    type: "gene_encodes_protein",
  },
  {
    source: "Gene:CYP2D7",
    target: "Protein:A0A087X1C5",
    type: "gene_encodes_protein",
  },

  // Protein–Protein interactions (STRING)
  {
    source: "Protein:P04637",
    target: "Protein:Q00987",
    type: "protein_interacts_with_protein",
  },
  {
    source: "Protein:P35354",
    target: "Protein:P23219",
    type: "protein_interacts_with_protein",
  },
  {
    source: "Protein:Q13131",
    target: "Protein:P04637",
    type: "protein_interacts_with_protein",
  },
  {
    source: "Protein:Q00987",
    target: "Protein:Q13131",
    type: "protein_interacts_with_protein",
  },

  // GO is_a hierarchy
  { source: "GO:0006915", target: "GO:0008152", type: "go_term_is_a" },
  { source: "GO:0006954", target: "GO:0008152", type: "go_term_is_a" },

  // GO part_of
  { source: "GO:0005739", target: "GO:0005886", type: "go_term_part_of" },
];

export function getGraphData() {
  return { nodes: SAMPLE_NODES, links: SAMPLE_LINKS };
}

/** Get all neighbor IDs of a node */
export function getNeighbors(
  nodeId: string,
): { id: string; edgeType: string; direction: "in" | "out" }[] {
  const results: { id: string; edgeType: string; direction: "in" | "out" }[] =
    [];
  for (const link of SAMPLE_LINKS) {
    const srcId =
      typeof link.source === "string" ? link.source : link.source.id;
    const tgtId =
      typeof link.target === "string" ? link.target : link.target.id;
    if (srcId === nodeId)
      results.push({ id: tgtId, edgeType: link.type, direction: "out" });
    if (tgtId === nodeId)
      results.push({ id: srcId, edgeType: link.type, direction: "in" });
  }
  return results;
}
