/*
 * Author: Audrey Anulegeh
 * lastly modified: November 28 2026
 *
 * Description:
  * This is the home page component that serves as the landing page for the portfolio website. It includes a hero section, a technology carousel showcasing skills and tools, and a reference carousel displaying client or colleague testimonials. The component fetches data from the portfolio API and handles loading states and errors gracefully.
*/
import Hero from "../components/Hero";
import TechnologyCarousel from "../components/TechnologyCarousel";
import ReferenceCarousel from "../components/ReferenceCarousel";

function Home() {
  return (
    <>
      <Hero />
      <TechnologyCarousel />
      <ReferenceCarousel />

    </>
  );
}

export default Home;