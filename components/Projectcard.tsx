"use client";

import { motion } from "framer-motion";

type ProjectCardProps = {
  title: string;
  description: string;
  tech: string[];
  link?: string;
};

export default function ProjectCard({
  title,
  description,
  tech,
  link,
}: ProjectCardProps) {
  return (
    <motion.div
      className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-white/30 transition"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 1.05 }}
    >
      <h3 className="text-xl font-semibold mb-2">{title}</h3>

      <p className="text-white/70 mb-4">{description}</p>

      <div className="flex flex-wrap gap-2 mb-4">
        {tech.map((item) => (
          <span
            key={item}
            className="text-xs px-3 py-1 rounded-full bg-white/10"
          >
            {item}
          </span>
        ))}
      </div>

      {link && (
        <a
          href={link}
          target="_blank"
          className="text-sm text-white underline underline-offset-4 hover:text-gray-300"
        >
          View Project →
        </a>
      )}
    </motion.div>
  );
}
