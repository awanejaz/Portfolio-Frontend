import skills from "../data/skills";
import SkillCard from "../components/ui/SkillCard";
import Particles from "../components/Particles/Particles"; 

function Skills() {
  return (
    <section className="py-20 bg-gray-950 text-white relative overflow-hidden">
      
      {/* 1. BACKGROUND LAYER: Global Particles */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-30">
        <Particles
          particleColors={["#ffffff", "#f97316"]}
          particleCount={15000}      // Optimized for performance & density
          particleSpread={13}      
          speed={0.1}             
          particleBaseSize={80}    
          moveParticlesOnHover={true}
          alphaParticles={true}
        />
      </div>

      {/* 2. CONTENT LAYER */}
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-24">
          <h2 className="text-4xl font-bold">
            My <span className="text-orange-500">Skills</span>
          </h2>
          <p className="mt-4 text-gray-400 max-w-xl mx-auto text-sm tracking-wide">
            Technologies and tools I use to build modern, responsive web applications.
          </p>
        </div>

        {/* 3. SKILLS GRID (Removed MagicBento to fix clipping) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-y-20 gap-x-8 justify-items-center">
          {skills.map((skill) => (
            /* We removed MagicBento here to prevent the "Box" issue */
            <SkillCard
              key={skill.id}
              name={skill.name}
              level={skill.level}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;
