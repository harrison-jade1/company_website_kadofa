export type Founder = {
  name: string;
  role: string;
  focus: string;
  bio: string;
  image: string;
  /** Extra classes for the portrait crop, when the source photo is framed differently. */
  portraitClass?: string;
};

export const founder: Founder = {
  name: "Jason Harris",
  role: "Founder",
  focus: "Company · direction · vision",
  bio: "Founded Kevintrolix and sets its direction — a US-based, remote-first studio for AI-native blockchain and RWA tokenization.",
  image: "/images/team/founder-soft.jpg",
};

export const leaders: Founder[] = [
  {
    name: "Blade Morgan",
    role: "COO",
    focus: "Operations · delivery · scale",
    bio: "US-based COO. Owns day-to-day operations and delivery — keeping client work, processes, and teams running smoothly across time zones.",
    image: "/images/team/blade-coo.jpg",
  },
  {
    name: "Candida De Morais",
    role: "Head of Global Partnerships",
    focus: "Partners · markets · alliances",
    bio: "Builds and stewards Kevintrolix’s global partner network — connecting asset originators, institutions, and ecosystem allies.",
    image: "/images/team/candida-soft.jpg",
  },
  {
    name: "Kevin Faldu",
    role: "HR & Tech Manager",
    focus: "People · culture · technology",
    bio: "Leads hiring, culture, and technology at Kevintrolix — helping the remote-first team stay aligned as we grow.",
    image: "/images/team/kevin-faldu-soft.jpg",
  },
  {
    name: "Maksym Tabakaiev",
    role: "Engineering Manager",
    focus: "Engineering · delivery · teams",
    bio: "Leads engineering at Kevintrolix — keeping smart-contract, product, and platform work moving across the remote team.",
    image: "/images/team/maksym-tabakaiev.jpg",
  },
];

export const teamGroupPhoto = {
  src: "/images/team/kevintrolix-team-founder-kevin.jpg",
  alt: "Kevintrolix team with the founder in a suit at the center and Kevin at the left with a bookcase",
};
