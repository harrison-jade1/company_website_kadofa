export type Solution = {
  slug: string;
  title: string;
  short: string;
  eyebrow: string;
  headline: string;
  intro: string;
  image: string;
  imageAlt: string;
  highlights: string[];
};

export const solutions: Solution[] = [
  {
    slug: "ai-systems",
    title: "AI Systems",
    short:
      "Practical AI products and internal tools — models, workflows, and interfaces that sit beside the systems a company already runs.",
    eyebrow: "Applied AI",
    headline: "AI that works inside real operations.",
    intro:
      "We design and ship AI systems for teams that need reliable output, not a demo. That includes retrieval, automation, evaluation, and the product surfaces people actually use.",
    image: "/images/solution-ai.jpg",
    imageAlt: "Digital profile of a human head with circuit traces and light streams",
    highlights: [
      "AI assistants and internal workflow tools",
      "Retrieval, evaluation, and monitoring",
      "Product interfaces for operators and customers",
      "Careful rollout beside existing systems",
    ],
  },
  {
    slug: "blockchain-services",
    title: "Blockchain",
    short:
      "Protocol integrations, wallets, indexers, and full-stack applications for teams putting real activity on-chain.",
    eyebrow: "Chain infrastructure",
    headline: "Blockchain systems built for production.",
    intro:
      "We build the systems around a protocol — wallets, indexers, APIs, and applications — so a team can ship with a clear security review and a maintainable codebase.",
    image: "/images/solution-blockchain.jpg",
    imageAlt: "Isometric blockchain cubes linked as NFT records on a dark blue network",
    highlights: [
      "Protocol integrations and smart contract systems",
      "Wallets, indexers, and backend APIs",
      "React and TypeScript product frontends",
      "Security-minded delivery for production systems",
    ],
  },
  {
    slug: "token-development",
    title: "Token Development",
    short:
      "EVM token standards, vesting, governance, and launch infrastructure — written for audit and day-to-day operation.",
    eyebrow: "Token engineering",
    headline: "Tokens built for launch and after.",
    intro:
      "From utility and governance tokens to vesting schedules and treasury controls, we design production contracts with clear economics and documentation a reviewer can follow.",
    image: "/images/solution-token-development.webp",
    imageAlt: "Connected laptops, phones, and servers around a glowing token network",
    highlights: [
      "EVM token programs in Solidity",
      "Vesting, cliffs, and governance modules",
      "Launch tooling and treasury controls",
      "Audit-ready code structure and docs",
    ],
  },
  {
    slug: "rwa-tokenization",
    title: "RWA Tokenization",
    short:
      "Issuance, custody workflows, and reporting for real-world assets that need a clear on-chain record.",
    eyebrow: "Real-world assets",
    headline: "Bring property and private markets on-chain.",
    intro:
      "We help originators tokenize real estate, funds, and other RWAs with issuance workflows, investor portals, and reporting built for real deals.",
    image: "/images/solution-rwa-tokenization.jpg",
    imageAlt: "RWA token diagram linking real estate, commodities, bonds, art, infrastructure, and private equity",
    highlights: [
      "Real estate and fund tokenization frameworks",
      "Issuance, custody, and secondary market flows",
      "Investor dashboards and reporting",
      "Compliance-minded architecture from day one",
    ],
  },
];

export function getSolution(slug: string) {
  return solutions.find((s) => s.slug === slug);
}
