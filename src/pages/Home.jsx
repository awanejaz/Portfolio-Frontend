import Navbar from "../components/common/Navbar";
import Hero from "../sections/Hero";
import Services from "../sections/Services";
import About from "../sections/About";
import Skills from "../sections/Skills";
import Projects from "../sections/Projects";
import ProjectModal from "../components/ui/ProjectModal";
import Contact from "../sections/Contact";
import Footer from "../components/common/Footer";
// 1. Import your new Social Sidebar component
import SocialSidebar from "../components/SocialSidebar"; 

function Home() {
  return (
    <>
      <Navbar />
      
      {/* 2. Place it here so it stays fixed as you scroll */}
      <SocialSidebar /> 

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
