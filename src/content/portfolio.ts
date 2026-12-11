export type ProjectTier = "featured" | "compact";

export interface MeasuredMetric {
  label: string;
  value: string;
  unit?: string;
  context: string;
}

export interface EsolBarDatum {
  model: string;
  mae: number;
  unit: string;
  highlight?: boolean;
}

export interface CaseStudyContent {
  slug: string;
  title: string;
  category: string;
  tier: ProjectTier;
  /** Public repository owner or project model (e.g. "Personal repository", "Team repository"). */
  ownership: string;
  /** Team or upstream attribution when applicable; null if solo. */
  teamAttribution: string | null;
  /** Populated only from owner-confirmed scope statements; kept null otherwise. */
  confirmedPersonalScope: string | null;
  oneLiner: string;
  outcomeSummary: string;
  problem: string;
  approach: string;
  outcomeDetail: string;
  evidenceType: string;
  artifactSourceLabel: "Illustration" | "Computational benchmark" | "Demo scenario" | "Diagram";
  artifactCaption: string;
  techStack: string[];
  repositoryUrl: string | null;
  datasetName: string | null;
  measuredResults: MeasuredMetric[];
  esolChartData?: EsolBarDatum[];
}

export interface RoleEntry {
  organization: string;
  role: string;
}

export interface PortfolioContent {
  identity: {
    publicName: string;
    university: string;
    /** Optional personal fields: keep null until ready to publish. Only populated fields render. */
    fullName: string | null;
    email: string | null;
    linkedinUrl: string | null;
    githubUrl: string | null;
    resumeUrl: string | null;
    portraitUrl: string | null;
  };
  siteMeta: {
    title: string;
    description: string;
    shareImageUrl: string;
  };
  home: {
    wordmark: string;
    openingStatement: string;
    introduction: string;
    primaryLinkLabel: string;
    desktopPosterSrc: string;
    desktopPosterAlt: string;
    mobilePosterSrc: string;
    mobilePosterAlt: string;
  };
  about: {
    statement: string;
    roles: RoleEntry[];
  };
  projects: CaseStudyContent[];
}

export const portfolioContent: PortfolioContent = {
  identity: {
    publicName: "dAZAI",
    university: "SRM University–AP",
    fullName: null,
    email: null,
    linkedinUrl: null,
    githubUrl: null,
    resumeUrl: null,
    portraitUrl: null,
  },
  siteMeta: {
    title: "dAZAI — Applied ML, Search & Voice Interfaces",
    description:
      "Portfolio of dAZAI, undergraduate at SRM University–AP building document retrieval systems, voice interfaces, and molecular property benchmarks.",
    shareImageUrl: "/images/og-workshop.png",
  },
  home: {
    wordmark: "dAZAI",
    openingStatement: "I build tools that answer questions and put predictions to the test.",
    introduction:
      "Undergraduate at SRM University–AP working on applied machine learning, search and voice interfaces.",
    primaryLinkLabel: "View selected work",
    desktopPosterSrc: "/images/poster-desktop.webp",
    desktopPosterAlt:
      "Suspended black ceramic optical instrument with machined titanium edge and a narrow pale-green aperture revealing a tall ivory interior room with three suspended objects.",
    mobilePosterSrc: "/images/poster-mobile.webp",
    mobilePosterAlt:
      "Close view through the optical instrument's pale-green aperture into a tall ivory room holding three suspended architectural objects.",
  },
  about: {
    statement:
      "I’m dAZAI, an undergraduate at SRM University–AP. I build tools that retrieve answers from university documents, recognize spoken commands and test how well machine learning models predict molecular properties.",
    roles: [
      {
        organization: "Quantum Reference and Innovation Club (QRIC)",
        role: "Convener",
      },
      {
        organization: "Singularity Research Lab",
        role: "Member",
      },
    ],
  },
  projects: [
    {
      slug: "asksrm",
      title: "AskSRM",
      category: "University document Q&A",
      tier: "featured",
      ownership: "Public repository (sonic-08/asksrm-vz)",
      teamAttribution: null,
      confirmedPersonalScope: null,
      oneLiner:
        "A Next.js, FastAPI, LangGraph and ChromaDB system answering university policy questions from indexed documents.",
      outcomeSummary:
        "Supports grounded multi-turn follow-ups and signals when indexed documents lack supporting passages.",
      problem:
        "Course handbooks, attendance rules, and academic policies sit across scattered PDFs, making fast verification difficult when students need exact prerequisites or rule citations.",
      approach:
        "A Next.js interface sends questions and follow-up state to a FastAPI service. Inside the backend, a LangGraph agent retrieves matching document chunks from a ChromaDB vector index and generates a response strictly constrained to the retrieved passages, explicitly abstaining when supporting text is absent.",
      outcomeDetail:
        "Implemented the full question → retrieval → grounded answer workflow across Next.js, FastAPI, LangGraph, and ChromaDB, including explicit abstention on unsupported queries.",
      evidenceType: "Architecture & reconstructed query trace",
      artifactSourceLabel: "Illustration",
      artifactCaption:
        "Illustration of the question → document retrieval → answer workflow across Next.js, FastAPI, LangGraph, and ChromaDB. Both the grounded answer and unsupported query trace are reconstructed illustrative examples.",
      techStack: ["Next.js", "FastAPI", "LangGraph", "ChromaDB"],
      repositoryUrl: "https://github.com/sonic-08/asksrm-vz",
      datasetName: null,
      measuredResults: [],
    },
    {
      slug: "molegenesis",
      title: "MoleGenesis",
      category: "Chemistry ML research project",
      tier: "featured",
      ownership: "Public repository (sonic-08/MoleGenesis)",
      teamAttribution: null,
      confirmedPersonalScope: null,
      oneLiner:
        "Benchmarking GNN ensembles against random forest and ridge baselines on molecular property datasets and candidate selection.",
      outcomeSummary:
        "GNN ensemble reached 0.4681 log₁₀(mol/L) MAE on the 166-example ESOL test split, outperforming random forest (0.5368) and ridge (0.6512).",
      problem:
        "Evaluating regression accuracy alone can mask whether uncertainty estimates actually improve downstream candidate selection under a fixed evaluation budget.",
      approach:
        "Reproduced saved predictions across three molecular property datasets and compared graph neural network (GNN) ensembles against random forest and ridge regression baselines. Predictor error and candidate ranking were evaluated in separate experiments to avoid conflating regression fit with selection performance.",
      outcomeDetail:
        "On the 166-example ESOL test split, the GNN ensemble recorded 0.4681 MAE log₁₀(mol/L) versus 0.5368 for random forest and 0.6512 for ridge (computational benchmark; lower is better). Separately, in the equal-unique-calls candidate-selection benchmark, the uncertainty-aware selection strategy underperformed the blind baseline.",
      evidenceType: "Computational benchmark",
      artifactSourceLabel: "Computational benchmark",
      artifactCaption:
        "Computational benchmark on the 166-example ESOL test split (MAE in log₁₀(mol/L), lower is better; bars start at zero). Candidate-selection results from the separate equal-unique-calls benchmark are reported separately.",
      techStack: ["PyTorch", "GNN Ensembles", "scikit-learn", "ESOL"],
      repositoryUrl: "https://github.com/sonic-08/MoleGenesis",
      datasetName: "ESOL (166-example test split) + 2 molecular property datasets",
      measuredResults: [
        {
          label: "GNN Ensemble (ESOL)",
          value: "0.4681",
          unit: "MAE, log₁₀(mol/L)",
          context: "Computational benchmark · 166-example ESOL test split",
        },
        {
          label: "Random Forest (ESOL)",
          value: "0.5368",
          unit: "MAE, log₁₀(mol/L)",
          context: "Computational benchmark · 166-example ESOL test split",
        },
        {
          label: "Ridge (ESOL)",
          value: "0.6512",
          unit: "MAE, log₁₀(mol/L)",
          context: "Computational benchmark · 166-example ESOL test split",
        },
        {
          label: "Candidate Selection",
          value: "Underperformed blind baseline",
          context: "Computational benchmark · Separate equal-unique-calls evaluation",
        },
      ],
      esolChartData: [
        { model: "GNN Ensemble", mae: 0.4681, unit: "log₁₀(mol/L)", highlight: true },
        { model: "Random Forest", mae: 0.5368, unit: "log₁₀(mol/L)" },
        { model: "Ridge", mae: 0.6512, unit: "log₁₀(mol/L)" },
      ],
    },
    {
      slug: "devflow",
      title: "DevFlow",
      category: "Team project",
      tier: "featured",
      ownership: "Team repository (Tharunnagabramhagna/DevFlow)",
      teamAttribution: "Team project hosted under Tharunnagabramhagna/DevFlow.",
      confirmedPersonalScope: null,
      oneLiner:
        "Match client milestone requirements directly to GitHub commits and verification status before sign-off.",
      outcomeSummary:
        "Surfaces verified evidence alongside pending checks in a three-column requirement review view.",
      problem:
        "Client milestone approvals frequently rely on manual status summaries detached from repository commits and test checks, obscuring unverified deliverables.",
      approach:
        "DevFlow links milestone requirements to concrete GitHub repository artifacts so a reviewer can scan requirement, linked evidence, and verification state in one aligned table before approving sign-off.",
      outcomeDetail:
        "Built in a collaborative team setting to organize milestone sign-off around verifiable repository proof rather than unlinked progress claims.",
      evidenceType: "Annotated requirement review",
      artifactSourceLabel: "Demo scenario",
      artifactCaption:
        "Demo scenario illustrating aligned requirement, GitHub evidence, and verification state columns: the sign-in flow links supporting commit proof while the session revocation test remains pending.",
      techStack: ["GitHub Evidence", "Milestone Review", "Web App"],
      repositoryUrl: "https://github.com/Tharunnagabramhagna/DevFlow",
      datasetName: null,
      measuredResults: [],
    },
    {
      slug: "voice-enabled-rag",
      title: "Voice-Enabled RAG",
      category: "Applied AI prototype",
      tier: "compact",
      ownership: "Prototype",
      teamAttribution: null,
      confirmedPersonalScope: null,
      oneLiner: "Spoken question pipeline combining speech-to-text, chunk retrieval, and grounded generation.",
      outcomeSummary:
        "Explores how chunking strategies and metadata filtering shift retrieved context on ai4bharat/MSMARCO-XI.",
      problem:
        "Spoken questions carry transcription variance and conversational phrasing that alter how vector retrievers surface relevant source passages.",
      approach:
        "Audio input runs through speech-to-text transcription before querying a vector index of chunked passages with metadata filters, passing top retrieved evidence to answer generation. Chunking boundaries and metadata fields are treated as explicit experimental variables over ai4bharat/MSMARCO-XI.",
      outcomeDetail:
        "End-to-end speech-to-retrieval pipeline diagrammed and wired for chunking and metadata experiments; quantitative retrieval benchmarks are pending supplied evaluation runs.",
      evidenceType: "Pipeline diagram",
      artifactSourceLabel: "Diagram",
      artifactCaption:
        "Diagram of the four-stage speech-to-RAG pipeline referencing ai4bharat/MSMARCO-XI; quantitative evaluation figures will be added when supplied.",
      techStack: ["Speech-to-Text", "Vector DB", "RAG", "ai4bharat/MSMARCO-XI"],
      repositoryUrl: null,
      datasetName: "ai4bharat/MSMARCO-XI",
      measuredResults: [],
    },
    {
      slug: "local-voice-command-recognizer",
      title: "Local Voice Command Recognizer",
      category: "ML prototype",
      tier: "compact",
      ownership: "Prototype",
      teamAttribution: null,
      confirmedPersonalScope: null,
      oneLiner: "Classifies 27 spoken commands from a locally recorded 540-sample dataset.",
      outcomeSummary:
        "Reached 80.25% accuracy on an 81-sample held-out test set across 27 command classes.",
      problem:
        "Generic wake-word models rarely generalize to custom 27-command vocabularies recorded under local acoustic conditions without targeted data collection.",
      approach:
        "Collected 540 spoken recordings across 27 distinct command labels locally, extracted acoustic features, and evaluated a supervised classifier against an isolated 81-sample held-out test split.",
      outcomeDetail:
        "Achieved 80.25% classification accuracy on the 81-sample held-out test set from the 540-recording dataset.",
      evidenceType: "Held-out evaluation & illustrative waveform",
      artifactSourceLabel: "Illustration",
      artifactCaption:
        "Measured held-out evaluation (80.25% accuracy on an 81-sample held-out test set across 27 commands and 540 recordings). The waveform graphic is decorative and illustrative.",
      techStack: ["Audio ML", "27 Commands", "540 Recordings"],
      repositoryUrl: null,
      datasetName: "Locally collected corpus (540 recordings, 27 commands)",
      measuredResults: [
        {
          label: "Held-out Test Accuracy",
          value: "80.25%",
          context: "81-sample held-out test set",
        },
        {
          label: "Total Recordings",
          value: "540",
          unit: "recordings",
          context: "Locally collected across 27 commands",
        },
      ],
    },
    {
      slug: "docufind",
      title: "DocuFind",
      category: "Desktop search project",
      tier: "compact",
      ownership: "Prototype",
      teamAttribution: null,
      confirmedPersonalScope: null,
      oneLiner: "C++ and SQLite desktop prototype for searching file contents inside a selected folder.",
      outcomeSummary:
        "Walks from folder selection through embedded SQLite keyword lookup to matching file results.",
      problem:
        "Scanning contents across local project directories quickly without external cloud services calls for fast native traversal and a compact embedded index.",
      approach:
        "Built a desktop-oriented search workflow in C++ paired with SQLite: the user selects a directory, enters keyword terms, and queries the local index to inspect matching files.",
      outcomeDetail:
        "Implemented the folder-selection, C++ indexing, SQLite query, and matching-file result workflow.",
      evidenceType: "Workflow illustration",
      artifactSourceLabel: "Illustration",
      artifactCaption:
        "Labeled workflow illustration showing folder selection, keyword entry, and matching files in C++ and SQLite (pending supplied application screenshots).",
      techStack: ["C++", "SQLite", "Desktop Search"],
      repositoryUrl: null,
      datasetName: null,
      measuredResults: [],
    },
  ],
};

export function getFeaturedProjects(): CaseStudyContent[] {
  return portfolioContent.projects.filter((p) => p.tier === "featured");
}

export function getCompactProjects(): CaseStudyContent[] {
  return portfolioContent.projects.filter((p) => p.tier === "compact");
}

export function getProjectBySlug(slug: string): CaseStudyContent | undefined {
  return portfolioContent.projects.find((p) => p.slug === slug);
}

export function getConfiguredContactLinks() {
  const { email, linkedinUrl, githubUrl, resumeUrl } = portfolioContent.identity;
  return {
    hasContact: Boolean(email || linkedinUrl || githubUrl),
    email,
    linkedinUrl,
    githubUrl,
    resumeUrl,
  };
}
