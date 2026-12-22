import React from "react";
import { motion } from "framer-motion";
import { FaCode, FaGlobe, FaDatabase, FaTools } from "react-icons/fa";

// const getLevelLabel = (level: number) => {
//   if (level >= 90) return "Expert";
//   if (level >= 80) return "Advanced";
//   if (level >= 70) return "Proficient";
//   if (level >= 60) return "Intermediate";
//   return "Beginner";
// };

// CV skill levels: S = Team Lead/Managerial, A = Professional, B = Highly confident, C = Personal/Academic, D = Theoretical
const cvLevelMap: Record<string, { label: string; percent: number }> = {
  S: { label: "Lead", percent: 100 },
  A: { label: "Professional", percent: 90 },
  B: { label: "Confident", percent: 80 },
  C: { label: "Personal/Academic", percent: 60 },
  D: { label: "Theory", percent: 40 }
};

const skillCategories = [
  {
    title: "Programming Language",
    icon: <FaCode className="text-purple-500 text-3xl mr-2" />,
    skills: [
      { name: "Python", level: "A" },
      { name: "JavaScript", level: "A" },
      { name: "HTML5", level: "B" },
      { name: "CSS3", level: "B" }
    ]
  },
  {
    title: "Web",
    icon: <FaGlobe className="text-purple-500 text-3xl mr-2" />,
    skills: [
      { name: "Django (DRF)", level: "A" },
      { name: "Next.js", level: "A" },
      { name: "React", level: "A" },
      { name: "RESTful", level: "A" },
      { name: "Tailwind", level: "A" },
      { name: "Flask", level: "C" },
      { name: "Bootstrap", level: "B" },
      { name: "FastAPI", level: "D" }
    ]
  },
  {
    title: "Database",
    icon: <FaDatabase className="text-purple-500 text-3xl mr-2" />,
    skills: [
      { name: "SQLite", level: "C" },
      { name: "SQLAlchemy", level: "C" },
      { name: "MySQL", level: "C" }
    ]
  },
  {
    title: "Others",
    icon: <FaTools className="text-purple-500 text-3xl mr-2" />,
    skills: [
      { name: "Pandas", level: "B" },
      { name: "BeautifulSoup", level: "B" },
      { name: "Requests", level: "B" },
      { name: "NumPy", level: "C" },
      { name: "Selenium", level: "B" },
      { name: "Matplotlib", level: "C" },
      { name: "OpenCV", level: "C" }
    ]
  }
];

export default function SkillsSection() {
  return (
    <motion.section
      className="max-w-6xl mx-auto py-18 px-4"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <h1 className="text-3xl font-bold text-purple-700 dark:text-purple-300 text-center mb-2">{"Skills"}</h1>
      <p className="text-base text-purple-500 mb-10 text-center">{"My technical strengths"}</p>
  <div className="flex flex-col md:flex-row md:flex-wrap justify-center items-stretch max-w-7xl mx-auto gap-8 md:gap-12">
        {skillCategories.map((category) => (
          <div
            key={category.title}
            className="bg-purple-50 dark:bg-purple-950 rounded-2xl shadow-lg p-8 flex flex-col items-start w-full min-w-[260px] max-w-[340px] transition-transform duration-200 ease-in-out hover:scale-105 z-10"
          >
            <div className="flex items-center mb-4">
              {category.icon}
              <h2 className="text-xl font-semibold text-purple-700 dark:text-purple-300 text-center">{category.title}</h2>
            </div>
            <ul className="w-full flex flex-col gap-4">
              {category.skills.map((skill) => {
                const levelInfo = cvLevelMap[skill.level];
                return (
                  <li key={skill.name} className="w-full">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-medium text-purple-700 dark:text-purple-300">{skill.name}</span>
                      <span className="text-[10px] text-purple-500 dark:text-purple-400 font-semibold lowercase">{levelInfo.label}</span>
                    </div>
                    <div className="w-full h-2 bg-purple-100 dark:bg-purple-900 rounded-full overflow-hidden">
                      <motion.div
                        className="h-2 rounded-full bg-gradient-to-r from-purple-400 to-purple-700 dark:from-purple-600 dark:to-purple-400"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${levelInfo.percent}%` }}
                        viewport={{ once: true, amount: 0.7 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                      />
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
  </motion.section>
  );
}
