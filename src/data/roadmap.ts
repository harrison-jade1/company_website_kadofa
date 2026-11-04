export type RoadmapMark = "Shipped" | "Building" | "Planned";

export type RoadmapItem = {
  title: string;
  /** One line for the landing scroll. */
  line: string;
  body: string;
  mark: RoadmapMark;
};

export type RoadmapPhase = {
  id: string;
  label: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  items: RoadmapItem[];
};

/**
 * Public company direction. Edit this file when a product moves.
 * Stages follow the September 2026 founding: Now, 2027, then Further.
 * Escrow work is described as a line of similar marketplaces, never by an internal project name.
 */
export const roadmap: RoadmapPhase[] = [
  {
    id: "now",
    label: "Now",
    title: "Founded September 2026. The studio is open.",
    summary:
      "Client work is live. RealX is in code, with several escrow marketplaces beside it.",
    image: "/images/roadmap/now.jpg",
    imageAlt:
      "Original characters in black jackets with a cyan stitch, walking a waterfront at dusk.",
    items: [
      {
        title: "Client delivery",
        mark: "Shipped",
        line: "Tokenization, tokens, and chain infrastructure. A project can start now.",
        body: "RWA tokenization, token development, and blockchain services. Founders and institutions can start a project now.",
      },
      {
        title: "RealX",
        mark: "Building",
        line: "Property marketplace on Polygon Amoy. A listing is not a government deed.",
        body: "An on-chain property marketplace. A person lists a property, a buyer pays the exact price, and the contract updates the owner. Images sit on IPFS. Reviews stay with the listing. The network is Polygon Amoy. A public contract address and live image uploads are the step still open. A RealX record is the listing and its owner. It is not a government deed.",
      },
      {
        title: "Escrow marketplaces",
        mark: "Building",
        line: "Several similar escrow marketplaces are in code. The line of work matters more than any one build.",
        body: "A provider publishes work, a requester locks the payment, and funds move when delivery checks out. Several marketplaces of this kind are in build, including ones still on a local chain. The roadmap follows that whole line, not a single project.",
      },
      {
        title: "AI beside the platform work",
        mark: "Building",
        line: "Several projects in development. A public name comes when one can stand alone.",
        body: "Several AI projects are in development next to client delivery. A project gets a public name when it is ready to stand on its own.",
      },
    ],
  },
  {
    id: "2027",
    label: "2027",
    title: "The first full year after founding.",
    summary:
      "Ketrix is aimed at CoinMarketCap. AI joins the chain work, and the remote team grows step by step.",
    image: "/images/roadmap/2027.jpg",
    imageAlt:
      "The same original characters in a glass room at night, one of them holding a blank cyan disc.",
    items: [
      {
        title: "Ketrix",
        mark: "Building",
        line: "Our token, aimed at a CoinMarketCap release in 2027.",
        body: "Our token, in development, aimed at a CoinMarketCap release in 2027.",
      },
      {
        title: "RealX on a public testnet",
        mark: "Planned",
        line: "A published Amoy contract, live image uploads, and more than one wallet.",
        body: "Publish the Polygon Amoy contract, turn on image pinning, and confirm list, buy, update, and review from more than one wallet.",
      },
      {
        title: "Identity, issuance, and custody",
        mark: "Planned",
        line: "Investor access first. Issuance and custody for a real asset after that.",
        body: "Investor access in the ONCHAINID style, then issuance and custody workflows for a real asset. Marketplace records come first. Those rails come after.",
      },
      {
        title: "Escrow marketplaces on a public test network",
        mark: "Planned",
        line: "The same family of marketplaces leaves the local machine, together.",
        body: "Several escrow marketplaces move onto a public test network, so a provider and a requester can finish a job without sharing one computer. They advance as a group of similar products.",
      },
      {
        title: "AI and blockchain",
        mark: "Planned",
        line: "Side projects that combine an AI product with chain infrastructure.",
        body: "Beside the main platforms, several side projects join an AI product to blockchain: a model, a contract, and a path between them. They are a set of builds, not one named product.",
      },
      {
        title: "Remote hiring",
        mark: "Building",
        line: "The remote team expands step by step, hiring mid-level and senior professionals in number.",
        body: "Through 2027 the remote team grows in stages, not in one intake. Hiring is aimed at mid-level and senior professionals, the people who can take a platform from a build to something other people use.",
      },
    ],
  },
  {
    id: "further",
    label: "Further",
    title: "After Ketrix is public.",
    summary:
      "RWA extends into energy and infrastructure. Ketrix becomes a way to pay. No year is promised.",
    image: "/images/roadmap/further.jpg",
    imageAlt:
      "The same original characters on a ridge of wind turbines, passing a blank card at dawn.",
    items: [
      {
        title: "Energy and infrastructure",
        mark: "Planned",
        line: "Tokenization moves from property into energy assets and the infrastructure around them.",
        body: "The issuance work that starts with property extends to energy and infrastructure: generation, grids, and the long-lived assets behind them. A record stays a tokenized claim with a clear owner. It is not a substitute for a government title.",
      },
      {
        title: "Ketrix payments",
        mark: "Planned",
        line: "A payment system that settles in Ketrix for the assets and services on this roadmap.",
        body: "After Ketrix is public, a purchase of a tokenized asset or a service can settle in Ketrix. The payment leaves a receipt a buyer can check: who paid, who was paid, and which asset moved.",
      },
      {
        title: "Liquidity and more chains",
        mark: "Planned",
        line: "Secondary trading and investor reporting, on the chain the asset needs.",
        body: "Secondary trading and investor reporting for tokenized property and funds. Ethereum, Base, and Solana join where the asset needs them. Polygon is the chain RealX uses now.",
      },
      {
        title: "Proof of reserve and an outside audit",
        mark: "Planned",
        line: "Chainlink, proof of reserve, and an external review of the contracts.",
        body: "Chainlink and proof of reserve for backing. An external contract audit, with Foundry, Slither, and OpenZeppelin on the review path. Hardhat tests already cover the RealX contract.",
      },
    ],
  },
];
