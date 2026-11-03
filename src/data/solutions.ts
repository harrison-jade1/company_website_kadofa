export type SolutionImage = {
  src: string;
  alt: string;
};

export type Solution = {
  slug: string;
  title: string;
  short: string;
  eyebrow: string;
  headline: string;
  intro: string;
  videoSrc: string;
  highlights: string[];
  gallery: SolutionImage[];
};

export const solutions: Solution[] = [
  {
    slug: "rwa-tokenization",
    title: "RWA Tokenization",
    short:
      "Design and ship compliant asset rails — from issuance and custody workflows to secondary liquidity — for real-world assets on-chain.",
    eyebrow: "Real-world assets",
    headline: "Bring property and private markets on-chain.",
    intro:
      "We help institutions and asset originators tokenize real estate, funds, and other RWAs — with issuance workflows, investor portals, and liquidity rails built for real deals and real people.",
    videoSrc:
      "https://videos.pexels.com/video-files/8292690/8292690-uhd_2560_1440_25fps.mp4",
    highlights: [
      "Real estate & fund tokenization frameworks",
      "Issuance, custody, and secondary market flows",
      "Investor-ready dashboards and reporting",
      "Compliance-minded architecture from day one",
    ],
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80",
        alt: "Modern commercial real estate skyline",
      },
      {
        src: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1200&q=80",
        alt: "Business professionals discussing a deal at a table",
      },
      {
        src: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80",
        alt: "Residential property keys and house model for RWA",
      },
      {
        src: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=80",
        alt: "Team in a meeting room talking business strategy",
      },
      {
        src: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=1200&q=80",
        alt: "Luxury residential real estate exterior",
      },
      {
        src: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=80",
        alt: "Handshake closing a real estate or investment deal",
      },
    ],
  },
  {
    slug: "token-development",
    title: "Token Development",
    short:
      "Custom token standards, vesting, governance, and launch infrastructure on EVM and Solana — audited-ready and production-minded.",
    eyebrow: "Token engineering",
    headline: "Tokens built for launch — not just demos.",
    intro:
      "From utility and governance tokens to vesting schedules and launch tooling, we design and ship production-ready contracts on Solidity and Solana with clear economics and clean developer experience.",
    videoSrc:
      "https://videos.pexels.com/video-files/5495786/5495786-uhd_2560_1440_25fps.mp4",
    highlights: [
      "EVM (Solidity) and Solana (Rust) token programs",
      "Vesting, cliffs, and governance modules",
      "Launch tooling and treasury controls",
      "Audit-ready code structure and docs",
    ],
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1600&q=80",
        alt: "Engineers collaborating on product development",
      },
      {
        src: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?auto=format&fit=crop&w=1200&q=80",
        alt: "Professional presenting token strategy to a team",
      },
      {
        src: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80",
        alt: "Startup team working together on laptops",
      },
      {
        src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
        alt: "Analytics dashboard for token metrics",
      },
      {
        src: "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=80",
        alt: "Founders planning launch milestones on a whiteboard",
      },
      {
        src: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80",
        alt: "Executive reviewing product and market strategy",
      },
    ],
  },
  {
    slug: "blockchain-services",
    title: "Blockchain Services",
    short:
      "Protocol integrations, wallets, indexers, and full-stack dApps. AI-assisted tooling where it speeds delivery without sacrificing security.",
    eyebrow: "Chain infrastructure",
    headline: "Full-stack blockchain delivery for serious products.",
    intro:
      "We build the systems around your protocol — wallets, indexers, APIs, and dApps — so your team can ship with confidence. AI-assisted workflows accelerate delivery; security reviews keep mainnet safe.",
    videoSrc:
      "https://videos.pexels.com/video-files/3129957/3129957-uhd_2560_1440_30fps.mp4",
    highlights: [
      "Protocol integrations and smart contract systems",
      "Wallets, indexers, and backend APIs",
      "React / TypeScript frontends for dApps",
      "AI-assisted engineering with security discipline",
    ],
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=80",
        alt: "Global network and digital infrastructure",
      },
      {
        src: "https://images.unsplash.com/photo-1681569685386-b7bda397672e?auto=format&fit=crop&w=1200&q=80",
        alt: "Asian developers reviewing a laptop together",
      },
      {
        src: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
        alt: "Server infrastructure powering blockchain services",
      },
      {
        src: "https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?auto=format&fit=crop&w=1200&q=80",
        alt: "Business partners reviewing technical plans",
      },
      {
        src: "https://images.unsplash.com/photo-1531493731235-b5c309dca387?auto=format&fit=crop&w=1200&q=80",
        alt: "Asian developer working at a laptop and monitor",
      },
      {
        src: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80",
        alt: "Workshop session with stakeholders mapping systems",
      },
    ],
  },
];

export function getSolution(slug: string) {
  return solutions.find((s) => s.slug === slug);
}
