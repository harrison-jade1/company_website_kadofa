import { FOUNDER_LINKEDIN_URL } from "@/lib/company";

export type Founder = {
  name: string;
  role: string;
  focus: string;
  bio: string;
  photo?: string;
  linkedin?: string;
};

export const founder: Founder = {
  name: "Stephen Hopwood",
  role: "Founder",
  focus: "Company · direction · vision",
  bio: "Founded Kadofa Technologies in San Francisco and sets its direction as an AI and blockchain company.",
  photo: "/images/founder-stephen-hopwood.jpg",
  linkedin: FOUNDER_LINKEDIN_URL,
};

export const leaders = [
  { role: "CEO" },
  { role: "Investors" },
  { role: "Core engineering lead" },
] as const;
