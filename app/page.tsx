"use client";

import Navbar from "../components/Navbar";
import ProjectCard from "../components/Projectcard";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      {/* NAVBAR */}
      <Navbar />

      {/* HERO */}
      <motion.section
        className="flex flex-col items-center justify-center text-center px-6 py-32"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-5xl md:text-6xl font-bold mb-4">
          Frontend Developer
        </h1>

        <p className="text-white/70 max-w-xl mb-8">
          Crafting clean, interactive, and responsive web experiences with React, Next.js, and TypeScript.
          Turning ideas into seamless digital experiences.
        </p>

        <div className="flex gap-4">
          <a
            href="#projects"
            className="px-6 py-3 bg-white text-black rounded-lg font-medium hover:bg-gray-200 transition"
          >
            View Projects
          </a>

          <a
            href="https://github.com/yourusername"
            target="_blank"
            className="px-6 py-3 border border-white/20 rounded-lg hover:border-white transition"
          >
            GitHub
          </a>
        </div>
      </motion.section>

      {/* PROJECTS */}
      <motion.section
        id="projects"
        className="px-6 py-24 max-w-6xl mx-auto"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-3xl font-bold mb-12">Projects</h2>

        <div className="grid md:grid-cols-2 gap-6">
          <ProjectCard
            title="Weather App"
            description="Real-time weather forecasts in a clean, responsive interface. 500+ daily users."
            tech={["React", "TypeScript", "API"]}
            link="https://your-live-link.com"
          />

          <ProjectCard
            title="Queue Management System"
            description="Users can join queues with automatic 30-minute limits. Reduced wait times by 30%."
            tech={["Next.js", "TypeScript", "Tailwind"]}
          />
        </div>
      </motion.section>

      {/* ABOUT */}
      <motion.section
        id="about"
        className="px-6 py-24 max-w-4xl mx-auto"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-3xl font-bold mb-6">About Me</h2>

        <p className="text-white/70 leading-relaxed">
          I’m a frontend developer who loves turning designs into smooth, interactive web experiences.
          I specialize in React, Next.js, and TypeScript, and I thrive on creating interfaces that are not just functional, but delightful to use.
          When I’m not coding, I enjoy experimenting with UI/UX designs, animations, and learning new technologies to level up my craft.
        </p>

        <div className="flex flex-wrap gap-3 mt-6">
          <span className="px-3 py-1 bg-white/10 rounded-full text-xs">React</span>
          <span className="px-3 py-1 bg-white/10 rounded-full text-xs">Next.js</span>
          <span className="px-3 py-1 bg-white/10 rounded-full text-xs">TypeScript</span>
          <span className="px-3 py-1 bg-white/10 rounded-full text-xs">Tailwind CSS</span>
          <span className="px-3 py-1 bg-white/10 rounded-full text-xs">API Integration</span>
        </div>
      </motion.section>

      {/* CONTACT */}
      <motion.section
        id="contact"
        className="px-6 py-24 text-center"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-3xl font-bold mb-6">Let’s Connect</h2>

        <p className="text-white/70 mb-8">
          I’d love to hear from you — whether it’s a project idea, collaboration, or just to say hi!
        </p>

        <div className="flex justify-center gap-6 text-white/80">
          <motion.a
            whileHover={{ scale: 1.1, color: "#ffffff" }}
            href="https://github.com/yourusername"
            target="_blank"
          >
            GitHub
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.1, color: "#ffffff" }}
            href="https://linkedin.com/in/yourusername"
            target="_blank"
          >
            LinkedIn
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.1, color: "#ffffff" }}
            href="mailto:youremail@example.com"
          >
            Email
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.1, color: "#ffffff" }}
            href="https://discordapp.com/users/yourdiscordid"
          >
            Discord
          </motion.a>
        </div>
      </motion.section>
    </main>
  );
}
