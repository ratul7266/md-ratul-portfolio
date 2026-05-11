import { Navbar } from "@/components/Navbar";
import { BackToTop } from "@/components/BackToTop";
import {
  About,
  Connect,
  Footer,
  Hero,
  Projects,
  Skills,
} from "@/components/sections";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <div id="top">
      <Site />
    </div>
  );
}

function Site() {
  return (
    <>
      <Navbar name={site.name} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Connect />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
