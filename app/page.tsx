"use client";

import { motion } from "framer-motion";
import ThemeToggle from "@/components/theme-toggle";
import ProjectCard from "@/components/Projectcard";
import TypedText from "@/components/TypedText";
import ParticlesBackground from "@/components/ParticlesBackground";
import OrbitingDots from "@/components/OrbittingDots";

export default function Page() {
  const projects = [
    {
      title: "Weather App",
      description:
        "Real-time weather forecasts in a clean, responsive interface.",
      tech: ["React", "TypeScript", "API"],
      link: "#",
    },
    {
      title: "Queue Management",
      description:
        "Users can join queues with automatic 30-minute limits.",
      tech: ["Next.js", "TypeScript", "Tailwind"],
      link: "#",
    },
  ];

  const skills = [
    { name: "React", level: 90 },
    { name: "Next.js", level: 85 },
    { name: "TypeScript", level: 80 },
    { name: "Tailwind CSS", level: 80 },
  ];

  return (
    <main className="min-h-screen bg-white text-black dark:bg-[#0a0a0a] dark:text-white">
      {/* THEME TOGGLE */}
      <ThemeToggle />

      {/* HERO SECTION */}
      <section className="relative flex flex-col md:flex-row items-center justify-center px-6 py-32 overflow-hidden">
        <ParticlesBackground className="absolute inset-0 -z-10" />

        {/* Avatar */}
        <div className="relative mb-10 md:mb-0">
          <OrbitingDots size={70} count={6} />
          <motion.img
            src="/banks1.jpeg"
            alt="Ahmad Bankole"
            className="w-40 h-40 md:w-52 md:h-52 rounded-full border border-white/30 shadow-lg relative z-10"
            animate={{ y: [0, -12, 0] }}
            transition={{ repeat: Infinity, duration: 4 }}
          />
        </div>

        {/* Hero Text */}
        <div className="md:ml-10 max-w-xl text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Hi, I’m Ahmad 👋
          </h1>

          <TypedText
            strings={[
              "Frontend Developer",
              "React & Next.js Engineer",
              "UI / UX Enthusiast",
            ]}
            className="text-purple-400 text-xl mb-4 block"
          />

          <p className="text-black/70 dark:text-white/70 mb-6">
            I build modern, fast, and interactive web applications with
            React, Next.js, and TypeScript.
          </p>

          <div className="flex justify-center md:justify-start gap-4">
            <a
              href="#projects"
              className="px-6 py-3 bg-black text-white dark:bg-white dark:text-black rounded-lg font-medium"
            >
              View Projects
            </a>

            <a
              href="https://github.com/banky7119"
              target="_blank"
              className="px-6 py-3 border rounded-lg"
            >
              GitHub
            </a>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="px-6 py-24 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-12 text-center">Projects</h2>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <ProjectCard {...project} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="px-6 py-24 max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-6 text-center">About Me</h2>

        <p className="text-black/70 dark:text-white/70 mb-10 text-center">
          I’m a frontend developer passionate about crafting beautiful
          and usable web experiences.
        </p>

        <div className="space-y-4">
          {skills.map((skill, i) => (
            <div key={i}>
              <p className="text-sm mb-1">{skill.name}</p>
              <div className="bg-black/10 dark:bg-white/10 h-3 rounded-full">
                <motion.div
                  className="bg-black dark:bg-white h-3 rounded-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="px-6 py-24 text-center">
        <h2 className="text-3xl font-bold mb-6">Let’s Connect</h2>

        <p className="text-black/70 dark:text-white/70 mb-8">
          Got a project or idea? Let’s talk.
        </p>

        <div className="flex justify-center gap-6">
          <a href="https://github.com/banky7119" target="_blank">GitHub</a>
          <a href="#">LinkedIn</a>
          <a href="mailto:youremail@example.com">Email</a>
        </div>
      </section>
    </main>
  );
}
