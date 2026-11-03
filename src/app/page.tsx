import { Hero } from "@/components/Hero";
import { Solutions } from "@/components/Solutions";
import { Stack } from "@/components/Stack";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Solutions />
      <Stack />
      <About />
      <Contact />
    </>
  );
}
