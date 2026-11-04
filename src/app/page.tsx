import { Hero } from "@/components/Hero";
import { Solutions } from "@/components/Solutions";
import { Stack } from "@/components/Stack";
import { WorldMap } from "@/components/WorldMap";
import { Roadmap } from "@/components/Roadmap";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Solutions />
      <Stack />
      <WorldMap />
      <About />
      <Roadmap />
      <Contact />
    </>
  );
}
