import { motion, AnimatePresence } from "framer-motion";

function ProjectModal({ project, onClose }) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, y: 40 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 40 }}
            transition={{ duration: 0.3 }}
             onClick={(e) => e.stopPropagation()}
            className="relative w-[90%] max-w-xl rounded-2xl bg-[#020617] border border-white/10 p-6"
          >
            
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-white"
            >
              ✕
            </button>

            <h2 className="text-2xl font-semibold mb-3">
              {project.title}
            </h2>

            <p className="text-gray-400 mb-6">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
              {project.tech.map((item, index) => (
                <span
                  key={index}
                  className="text-xs px-3 py-1 rounded-full bg-white/5 border border-white/10"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="flex gap-4">
              <a
                href={project.github}
                target="_blank"
                className="px-4 py-2 rounded-lg bg-white text-black text-sm"
              >
                GitHub
              </a>
              <a
                href={project.live}
                target="_blank"
                className="px-4 py-2 rounded-lg border border-white/20 text-sm"
              >
                Live Demo
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default ProjectModal;