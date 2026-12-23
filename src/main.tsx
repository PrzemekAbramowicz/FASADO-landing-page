import { useState } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/barlow-condensed/700.css";
import "@fontsource-variable/manrope/index.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./styles.scss";
import { Header, Footer } from "./layout";
import { Hero, Statistics, About } from "./intro";
import { Services, Projects, Testimonials, FAQ } from "./showcase";
import { InsulationLayers, Process } from "./technical";
import { PricingCalculator, Contact } from "./quote";
import { useMotion } from "./motion";
function App() {
  const [inquiry, change] = useState({ service: "", message: "" });
  function request(service: string, message = "") {
    change({ service, message });
  }
  useMotion();
  return (
    <>
      <a className="skip" href="#tresc">
        Przejdź do treści
      </a>
      <Header />
      <main id="tresc">
        <Hero />
        <Statistics />
        <About />
        <Services request={request} />
        <Projects />
        <InsulationLayers />
        <Process />
        <PricingCalculator request={request} />
        <Testimonials />
        <FAQ />
        <Contact inquiry={inquiry} change={change} />
      </main>
      <Footer />
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
