export type RoadmapMark = "Shipped" | "Building" | "Planned";

export type RoadmapItem = {
  title: string;
  line: string;
  body: string;
  mark: RoadmapMark;
};

export type RoadmapPhase = {
  id: string;
  label: string;
  title: string;
  summary: string;
  items: RoadmapItem[];
};

/**
 * Public company direction. Edit this file when hiring or a launch moves.
 * Founded November 2025. Hiring and project launches run through 2030.
 */
export const roadmap: RoadmapPhase[] = [
  {
    id: "now",
    label: "Now",
    title: "Founded November 2025. The team is in place.",
    summary:
      "Kadofa is a San Francisco AI and blockchain company. Client work is live, and the team is around 50 people.",
    items: [
      {
        title: "AI and blockchain delivery",
        mark: "Shipped",
        line: "Client projects in AI systems, chain infrastructure, and tokenization.",
        body: "Founders and institutions can start an AI or blockchain project now. Delivery covers applied AI, smart contracts, and the product systems around them.",
      },
      {
        title: "Team of around 50",
        mark: "Shipped",
        line: "Mainly remote workers from other countries, except the core engineering lead and private investors.",
        body: "The company is based in San Francisco. Team members number around 50. Most of the team works remotely from other countries. The core engineering lead and private investors are the exception.",
      },
      {
        title: "Katirx in development",
        mark: "Building",
        line: "Our independent EVM token, still in development.",
        body: "Katirx is an independent EVM token in development. Public launch work continues toward 2027.",
      },
    ],
  },
  {
    id: "2027",
    label: "2027",
    title: "Hire for delivery. Launch the first public products.",
    summary:
      "Grow the AI and blockchain teams, and take the first named products public.",
    items: [
      {
        title: "Hiring for AI and chain roles",
        mark: "Planned",
        line: "Add mid-level and senior people in AI, contracts, product, and delivery.",
        body: "2027 hiring is aimed at people who can take a system from a build to something other people use. Seats open in stages, not in one intake.",
      },
      {
        title: "Katirx public launch",
        mark: "Planned",
        line: "Release the EVM token and the materials a holder can check.",
        body: "Katirx is aimed at a public release in 2027, including the contract, documentation, and listing work.",
      },
      {
        title: "First AI product launch",
        mark: "Planned",
        line: "Ship a named AI product that can stand beside client work.",
        body: "An AI product gets a public name when it is ready for users outside the studio.",
      },
    ],
  },
  {
    id: "2028",
    label: "2028",
    title: "Launch more products. Keep hiring against delivery.",
    summary:
      "Add product lines in AI and on-chain assets, and staff the teams that run them.",
    items: [
      {
        title: "Product launches",
        mark: "Planned",
        line: "Release additional AI and blockchain products from the 2027 base.",
        body: "2028 is for launching the next set of products, not only maintaining the first ones.",
      },
      {
        title: "Hiring for product teams",
        mark: "Planned",
        line: "Staff each launched product with engineering, design, and operations.",
        body: "Hiring follows the launches. Each public product needs people who can support it after release.",
      },
    ],
  },
  {
    id: "2029",
    label: "2029",
    title: "Scale the platforms that already launched.",
    summary:
      "Deepen AI and blockchain products, and hire for reliability and support.",
    items: [
      {
        title: "Platform scale",
        mark: "Planned",
        line: "Harden the products that launched in 2027 and 2028.",
        body: "Work in 2029 is about capacity, monitoring, and the features customers ask for after launch.",
      },
      {
        title: "Hiring for operations",
        mark: "Planned",
        line: "Add people for support, security review, and partner delivery.",
        body: "As more products are live, the team grows around operations as well as new builds.",
      },
    ],
  },
  {
    id: "2030",
    label: "2030",
    title: "A fuller AI and blockchain company.",
    summary:
      "Keep launching, keep hiring, and run the products as a long-term business.",
    items: [
      {
        title: "Further launches",
        mark: "Planned",
        line: "Bring the next AI and blockchain projects to a public release.",
        body: "By 2030 the roadmap is a sequence of launches, each with a named owner and a support path.",
      },
      {
        title: "Hiring through 2030",
        mark: "Planned",
        line: "Continue adding experienced people as products and clients grow.",
        body: "Hiring stays tied to delivery. The San Francisco company keeps a remote bench where the work needs it.",
      },
    ],
  },
];
