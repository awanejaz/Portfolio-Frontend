import { motion } from "framer-motion";

function ProjectCard({ project, onSelect }) {
  return (
    <motion.div
      onClick={() => onSelect(project)}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.04 }}
      className="relative h-full cursor-pointer rounded-2xl bg-gradient-to-br from-[#0f172a] to-[#020617] border border-white/10 p-6"
    >
      <div className="flex-1">
        <h3 className="text-xl font-semibold mb-3">
          {project.title}
        </h3>

        <p className="text-gray-400 text-sm leading-relaxed">
          {project.description}
        </p>
      </div>

      <div className="flex flex-wrap gap-2 mt-6">
        {project.tech.map((item, index) => (
          <span
            key={index}
            className="text-xs px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-300"
          >
            {item}
          </span>
        ))}
      </div>

      {/* Hover Overlay */}
      <div className="absolute inset-0 rounded-2xl bg-black/40 opacity-0 hover:opacity-100 flex items-center justify-center transition">
        <span className="px-4 py-2 text-sm rounded-full bg-white text-black font-medium">
          View Details
        </span>
      </div>
    </motion.div>
  );
}

export default ProjectCard;