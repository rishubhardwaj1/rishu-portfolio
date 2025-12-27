import { motion } from "framer-motion";
import Image from "next/image";

export default function ProjectCard({ project }) {
  return (
    <motion.a
      href={project.github || "#"}
      target="_blank"
      rel="noreferrer"
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 220, damping: 20 }}
      className="group relative block rounded-2xl
                 bg-white/5 dark:bg-black/30
                 border border-white/10
                 backdrop-blur-xl
                 overflow-hidden
                 hover:border-purple-400/40
                 hover:shadow-[0_0_40px_-10px_rgba(168,85,247,0.45)]"
    >
      {/* Glow layer */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-300">
        <div className="absolute -inset-1 bg-gradient-to-r from-purple-500/20 to-pink-500/20 blur-xl" />
      </div>

      {/* Image */}
      <div className="relative w-full h-48 overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
      </div>

      {/* Content */}
      <div className="relative p-5">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
        {project.title}
      </h3>

      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
        {project.description}
      </p>
      </div>
    </motion.a>
  );
}
