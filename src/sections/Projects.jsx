import { useState } from "react";
import projects from "../data/projects";
import ProjectCard from "../components/ui/ProjectCard";
import ProjectModal from "../components/ui/ProjectModal";
// 1. Import the DotGrid component
import DotGrid from "../components/DotGrid/DotGrid"; 

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    /* Added 'relative' and 'overflow-hidden' to contain the background dots */
    <section 
      id="projects"
      className="py-24 bg-[var(--bg-main)] relative overflow-hidden"
    >
      
      {/* 2. BACKGROUND LAYER: Interactive DotGrid (Layer 0) */}
      <div className="absolute inset-0 z-0">
        <DotGrid 
          dotSize={3}          // Small, subtle dots
          gap={35}             // Wide spacing for a clean look
          baseColor="#1e293b"  // Subtle slate gray
          activeColor="#f97316" // Orange accent on mouse proximity
          proximity={140}      
          shockRadius={250}
          returnDuration={1.5}
        />
      </div>

      {/* 3. CONTENT LAYER: Stays on top (Layer 1) */}
      {/* 'pointer-events-none' allows the dots in the background to "see" your mouse */}
      <div className="relative z-10 pointer-events-none">
        <h2 className="text-4xl font-bold text-center mb-14 pointer-events-auto">
          Featured <span className="text-[var(--accent)]">Projects</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6 max-w-7xl mx-auto items-stretch">
          {projects.map((project) => (
            /* 'pointer-events-auto' makes the cards clickable again */
            <div key={project.id} className="pointer-events-auto">
              <ProjectCard
                project={project}
                onSelect={setSelectedProject}
              />
            </div>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );    
}

export default Projects;
