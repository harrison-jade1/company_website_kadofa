import { Hero } from "@/components/Hero";
import { Solutions } from "@/components/Solutions";
import { Worldwide } from "@/components/Worldwide";
import { About } from "@/components/About";
import { Roadmap } from "@/components/Roadmap";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Solutions />
      <Worldwide />
      <About />
      <Roadmap />
      <Contact />
    </>
  );
}
