"use client";

import { motion } from "framer-motion";

interface ProjectCardProps {
  title: string;
  description: string;
  tech: string[];
  link?: string;
}

export default function ProjectCard({ title, description, tech, link }: ProjectCardProps) {
  return (
    <motion.div
      className="bg-white/10 p-6 rounded-2xl backdrop-blur-md border border-white/20 hover:scale-105 hover:shadow-lg transition"
      whileHover={{ scale: 1.05 }}
    >
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-white/70 mb-4">{description}</p>
      <div className="flex flex-wrap gap-2 mb-4">
        {tech.map((t, i) => (
          <span key={i} className="px-3 py-1 bg-white/10 rounded-full text-xs hover:bg-white/20 transition">
            {t}
          </span>
        ))}
      </div>
      {link && (
        <a
          href={link}
          target="_blank"
          className="text-sm text-white/70 underline hover:text-white transition"
        >
          View Project
        </a>
      )}
    </motion.div>
  );
}
