import skills from "../data/skills";
import SkillCard from "../components/ui/SkillCard";

function Skills() {
  return (
    <section className="py-20 bg-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold">
            My <span className="text-orange-500">Skills</span>
          </h2>
          <p className="mt-4 text-gray-400 max-w-xl mx-auto">
            Technologies and tools I use to build modern, responsive web
            applications.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill) => (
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