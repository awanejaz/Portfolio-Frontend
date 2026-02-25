import Navbar from "../components/common/Navbar";
import Hero from "../sections/Hero";
import Services from "../sections/Services";
import About from "../sections/About";
import Skills from "../sections/Skills";
import Projects from "../sections/Projects";
import ProjectModal from "../components/ui/ProjectModal";
import Contact from "../sections/Contact";
import Footer from "../components/common/Footer";


function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <About />
      <Skills />
      <Projects /> 
      <ProjectModal />
      <Contact />
      <Footer />
    </>
  );
}

export default Home;