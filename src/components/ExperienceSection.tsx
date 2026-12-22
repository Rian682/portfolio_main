import React from "react";
import { motion } from "framer-motion";
import { FaBriefcase } from "react-icons/fa";

const experience = {
  title: "Junior Software Developer (Full-stack)",
  company: "Raktch Technology & Software",
  dates: "January 2026 – Present",
  bullets: [
    "Developed and maintained secure backend services using Django REST Framework and Python for real-world applications.",
    "Collaborated on frontend features and UI integration using Next.js to support full application development.",
    "Worked closely with team members using Git-based version control workflows to deliver tested, maintainable, and scalable code.",
  ],
};

export default function ExperienceSection() {
  return (
    <motion.section
      className="max-w-6xl mx-auto py-18 px-4"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <h2 className="text-3xl font-bold text-purple-700 dark:text-purple-300 text-center mb-2">{"Experience"}</h2>
      <p className="text-base text-purple-500 mb-10 text-center">{"Professional experience"}</p>
      <div className="bg-white dark:bg-purple-950 rounded-2xl shadow-lg p-6 flex flex-col gap-2 border-t-4 border-purple-400 dark:border-purple-600">
        <div className="flex items-center gap-2 mb-2">
          <FaBriefcase className="text-purple-500 text-2xl" />
          <h3 className="text-xl font-semibold text-purple-700 dark:text-purple-300">{experience.title}</h3>
        </div>
        <div className="text-base font-medium">{experience.company}</div>
        <div className="text-sm text-gray-700 dark:text-gray-300">{experience.dates}</div>
        <ul className="mt-2 flex flex-col gap-2 list-disc pl-5 text-sm text-gray-700 dark:text-gray-300">
          {experience.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      </div>
    </motion.section>
  );
}
