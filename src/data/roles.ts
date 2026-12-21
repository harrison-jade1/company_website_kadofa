export type PayBand = {
  level: "Junior" | "Mid-level" | "Senior";
  salary: string;
};

export type Role = {
  code: string;
  track: string;
  title: string;
  summary: string;
  responsibilities: string[];
  stackLabel: string;
  stack: string;
  bands: PayBand[];
  /** Hourly range when part-time is open. Null means full-time only. */
  partTime: string | null;
  employmentNote: string;
  /** Head of Engineering has no junior band. */
  levels: Array<"Junior" | "Mid-level" | "Senior">;
  /** Product Designer applications do not ask for GitHub. */
  requiresGithub: boolean;
};

export const roles: Role[] = [
  {
    code: "01",
    track: "Blockchain",
    title: "Solidity / EVM Smart Contract Engineer",
    summary:
      "Design and develop secure smart contracts for real-world asset tokenization, digital ownership, and decentralized applications.",
    responsibilities: [
      "Develop and maintain Solidity smart contracts for token issuance, ownership, transfers, and asset management.",
      "Implement ERC-20, ERC-721, ERC-3643, and other relevant token standards.",
      "Build smart-contract functionality for real-estate and RWA platforms, including permissions and compliance rules.",
      "Write automated tests, review contract security, and support deployment across EVM networks.",
    ],
    stackLabel: "Tech stack",
    stack: "Solidity, Ethereum, EVM, ERC-3643, OpenZeppelin, Hardhat, Foundry, Arbitrum, Polygon.",
    bands: [
      { level: "Mid-level", salary: "$80,000–$120,000" },
      { level: "Senior", salary: "$140,000–$185,000" },
    ],
    partTime: "$50–$160/hour, depending on seniority.",
    employmentNote: "Part-time available.",
    levels: ["Junior", "Mid-level", "Senior"],
    requiresGithub: true,
  },
  {
    code: "02",
    track: "Frontend",
    title: "Web3 Frontend Engineer",
    summary:
      "Build intuitive Web3 interfaces for investors, asset owners, and users of blockchain-powered platforms.",
    responsibilities: [
      "Develop responsive dashboards for real-estate investments, tokenized assets, and digital portfolios.",
      "Integrate wallets, transaction signing, and blockchain data into frontend applications.",
      "Build interfaces for asset discovery, investor onboarding, token balances, and transaction history.",
      "Collaborate with backend and smart-contract engineers to deliver reliable user experiences.",
    ],
    stackLabel: "Tech stack",
    stack: "React, Next.js, TypeScript, Tailwind CSS, wagmi, viem, ethers.js, WalletConnect.",
    bands: [
      { level: "Mid-level", salary: "$75,000–$100,000" },
      { level: "Senior", salary: "$120,000–$155,000" },
    ],
    partTime: "$40–$140/hour, depending on seniority.",
    employmentNote: "Part-time available.",
    levels: ["Junior", "Mid-level", "Senior"],
    requiresGithub: true,
  },
  {
    code: "03",
    track: "Blockchain",
    title: "Rust / Solana Smart Contract Engineer",
    summary:
      "Develop Solana-based smart contracts and tokenization solutions for digital assets and blockchain applications.",
    responsibilities: [
      "Develop and maintain Solana programs for token issuance, transfers, and asset-related functionality.",
      "Implement token ownership, permissions, and transaction logic using Solana standards.",
      "Integrate on-chain programs with Web3 applications, APIs, and external services.",
      "Write automated tests, troubleshoot program behavior, and improve security and performance.",
    ],
    stackLabel: "Tech stack",
    stack: "Rust, Solana, Anchor, Solana Program Library (SPL), TypeScript, Solana Web3.js, testing frameworks.",
    bands: [
      { level: "Mid-level", salary: "$85,000–$125,000" },
      { level: "Senior", salary: "$145,000–$180,000" },
    ],
    partTime: "$55–$175/hour, depending on seniority.",
    employmentNote: "Part-time available.",
    levels: ["Junior", "Mid-level", "Senior"],
    requiresGithub: true,
  },
  {
    code: "04",
    track: "Full-Stack",
    title: "Full-Stack Web3 Engineer",
    summary:
      "Build complete blockchain-powered applications connecting smart contracts, backend services, and user-facing platforms.",
    responsibilities: [
      "Develop full-stack features for RWA tokenization and real-estate investment platforms.",
      "Build APIs and backend services for asset listings, investor accounts, transactions, and portfolio data.",
      "Integrate smart contracts, wallet authentication, and blockchain event processing.",
      "Collaborate across frontend and backend systems to deliver secure, scalable applications.",
    ],
    stackLabel: "Tech stack",
    stack: "React, Next.js, TypeScript, Node.js, Express, PostgreSQL, Solidity, ethers.js/viem, Docker.",
    bands: [
      { level: "Mid-level", salary: "$70,000–$100,000" },
      { level: "Senior", salary: "$130,000–$175,000" },
    ],
    partTime: "$45–$150/hour, depending on seniority.",
    employmentNote: "Part-time available.",
    levels: ["Junior", "Mid-level", "Senior"],
    requiresGithub: true,
  },
  {
    code: "05",
    track: "Product",
    title: "Product Designer",
    summary:
      "Design clear, accessible, and engaging experiences for complex Web3, real-estate, and digital asset products.",
    responsibilities: [
      "Design user journeys for investor onboarding, property discovery, token purchases, and portfolio management.",
      "Create wireframes, prototypes, design systems, and high-fidelity product interfaces.",
      "Translate complex blockchain and financial workflows into intuitive user experiences.",
      "Collaborate with product managers and engineers to validate and deliver designs.",
    ],
    stackLabel: "Tools",
    stack: "Figma, FigJam, design systems, prototyping, responsive UI/UX, user research.",
    bands: [
      { level: "Mid-level", salary: "$85,000–$120,000" },
      { level: "Senior", salary: "$145,000–$170,000" },
    ],
    partTime: null,
    employmentNote: "Employment: full-time only.",
    levels: ["Junior", "Mid-level", "Senior"],
    requiresGithub: false,
  },
  {
    code: "06",
    track: "Leadership",
    title: "Head of Engineering",
    summary:
      "Lead engineering strategy and execution across blockchain, AI, and RWA product development.",
    responsibilities: [
      "Define technical architecture and engineering standards for tokenization and blockchain platforms.",
      "Lead and mentor engineering teams across smart contracts, backend, frontend, and AI.",
      "Oversee security, scalability, code quality, and delivery of production-ready systems.",
      "Coordinate technical roadmaps, architecture reviews, and product delivery with company leadership.",
    ],
    stackLabel: "Tech stack",
    stack: "Solidity, Ethereum/EVM, Rust, TypeScript, Node.js, Python, cloud infrastructure, CI/CD, security tooling.",
    bands: [
      { level: "Mid-level", salary: "$95,000–$130,000" },
      { level: "Senior", salary: "$150,000–$205,000" },
    ],
    partTime: null,
    employmentNote: "Employment: full-time only.",
    levels: ["Mid-level", "Senior"],
    requiresGithub: true,
  },
  {
    code: "07",
    track: "Product & Delivery",
    title: "Web3 Project Manager",
    summary:
      "Coordinate cross-functional teams to deliver blockchain services, RWA tokenization products, and real-estate technology projects.",
    responsibilities: [
      "Manage project scope, timelines, milestones, and delivery across engineering and product teams.",
      "Coordinate smart-contract, frontend, backend, and blockchain integration work.",
      "Track dependencies, technical risks, blockers, and project progress.",
      "Facilitate communication between stakeholders, engineers, designers, and leadership.",
    ],
    stackLabel: "Tools",
    stack: "Jira, Linear, Notion, GitHub, Agile/Scrum, project roadmaps, technical documentation.",
    bands: [
      { level: "Mid-level", salary: "$85,000–$120,000" },
      { level: "Senior", salary: "$130,000–$165,000" },
    ],
    partTime: "$35–$120/hour, depending on seniority.",
    employmentNote: "Part-time available.",
    levels: ["Junior", "Mid-level", "Senior"],
    requiresGithub: true,
  },
  {
    code: "08",
    track: "Backend",
    title: "Backend Engineer",
    summary:
      "Build the APIs, services, and data stores that sit behind AI products, tokenized assets, and blockchain applications.",
    responsibilities: [
      "Develop and maintain backend services for accounts, asset records, transactions, and operational workflows.",
      "Design APIs that connect product frontends, AI systems, and on-chain data.",
      "Model and query PostgreSQL and related stores so product data stays consistent and auditable.",
      "Collaborate with frontend, smart-contract, and data engineers to ship reliable production systems.",
    ],
    stackLabel: "Tech stack",
    stack: "Node.js, TypeScript, Express, PostgreSQL, Redis, Docker, REST APIs, indexing services.",
    bands: [
      { level: "Mid-level", salary: "$80,000–$110,000" },
      { level: "Senior", salary: "$145,000–$170,000" },
    ],
    partTime: "$45–$150/hour, depending on seniority.",
    employmentNote: "Part-time available.",
    levels: ["Junior", "Mid-level", "Senior"],
    requiresGithub: true,
  },
  {
    code: "09",
    track: "Data",
    title: "Data Engineer",
    summary:
      "Build the pipelines and data models that feed AI systems, chain activity, and product reporting.",
    responsibilities: [
      "Design and maintain data pipelines for product events, chain activity, and operational reporting.",
      "Prepare clean, documented datasets that AI systems and dashboards can use in production.",
      "Build indexing and warehouse jobs so asset, transaction, and usage data stay current.",
      "Work with backend, AI, and product teams on data quality, access, and monitoring.",
    ],
    stackLabel: "Tech stack",
    stack: "Python, SQL, PostgreSQL, ETL pipelines, indexing, warehouse jobs, Docker, monitoring.",
    bands: [
      { level: "Mid-level", salary: "$80,000–$110,000" },
      { level: "Senior", salary: "$145,000–$170,000" },
    ],
    partTime: "$44–$148/hour, depending on seniority.",
    employmentNote: "Part-time available.",
    levels: ["Junior", "Mid-level", "Senior"],
    requiresGithub: true,
  },
];

/** Filled for now. Listed so the page can be updated when a seat opens. */
export const closedRoles = [
  "Platform engineer",
  "Security engineer",
  "AI engineer",
];
