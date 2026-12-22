"use client";
import React, { useRef } from "react";
import { motion } from "framer-motion";
import AboutSection from "../components/AboutSection";
import ExperienceSection from "../components/ExperienceSection";
import SkillsSection from "../components/SkillsSection";
import EducationSection from "../components/EducationSection";
import ProjectsSection from "../components/ProjectsSection";
import ContactSection from "../components/ContactSection";

const sections = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

export default function Home() {
  // store DOM nodes keyed by section id
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});

  // typed callback ref factory so TS knows the signature matches a React ref callback
  const setSectionRef = (id: string): React.RefCallback<HTMLDivElement> => (el) => {
    sectionRefs.current[id] = el;
  };

  const scrollToSection = (id: string) => {
    sectionRefs.current[id]?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-white to-purple-200 dark:from-purple-900 dark:via-gray-900 dark:to-purple-900 text-gray-900 dark:text-gray-100 font-sans">
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 bg-white/80 dark:bg-purple-950/80 backdrop-blur border-b border-purple-300 dark:border-purple-800 shadow-sm">
        <div className="max-w-4xl mx-auto flex flex-wrap justify-between items-center gap-3 py-4 px-4 sm:px-8">
          <span className="text-xl font-bold text-purple-700 dark:text-purple-300">Rian</span>
          <ul className="flex flex-wrap gap-3 sm:gap-6">
            {sections.map((section) => (
              <li key={section.id}>
                <button
                  className="text-purple-700 dark:text-purple-300 font-medium transition-all duration-200 ease-in-out transform hover:scale-110 hover:text-purple-500 dark:hover:text-purple-200"
                  onClick={() => scrollToSection(section.id)}
                >
                  {section.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Sections */}
      <motion.div
        ref={setSectionRef("about")}
        className="scroll-mt-24"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <AboutSection />
      </motion.div>

      <motion.div
        ref={setSectionRef("experience")}
        className="scroll-mt-24"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
      >
        <ExperienceSection />
      </motion.div>

      <motion.div
        ref={setSectionRef("skills")}
        className="scroll-mt-24"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
      >
        <SkillsSection />
      </motion.div>

      <motion.div
        ref={setSectionRef("projects")}
        className="scroll-mt-24"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: "easeOut", delay: 0.3 }}
      >
        <ProjectsSection />
      </motion.div>

      <motion.div
        ref={setSectionRef("education")}
        className="scroll-mt-24"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: "easeOut", delay: 0.4 }}
      >
        <EducationSection />
      </motion.div>

      <motion.div
        ref={setSectionRef("contact")}
        className="scroll-mt-24"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: "easeOut", delay: 0.5 }}
      >
        <ContactSection />
      </motion.div>

      {/* Footer */}
      <footer className="text-center text-purple-500 dark:text-purple-400 text-sm mt-12 py-6">
        &copy; {new Date().getFullYear()} Md Oliul Islam Rian. All rights reserved.
      </footer>
    </div>
  );
}
