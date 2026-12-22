import React from "react";
import { motion } from "framer-motion";
import { FaUniversity, FaCertificate, FaChalkboardTeacher, FaLanguage } from "react-icons/fa";

const education = {
  degree: "BSc. in Electrical & Electronic Engineering (EEE)",
  university: "Mymensingh Engineering College",
  duration: "Jan 2020 – Oct 2025",
  cgpa: "2.83"
};

const certifications = [
  {
    title: "Analog Design, IC Mask Design, IC Physical Design",
    institute: "ULKASEMI Pvt. Limited",
    date: "7 days (duration)",
    link: "https://drive.google.com/file/d/19czr5PJY1HA1AVQsd6po4RQQE4k__I30/view?usp=sharing"
  },
  {
    title: "Industrial Technology on Electrical Engineering & Instrumentation",
    institute: "Training Institute for Chemical Industries (TICI)",
    date: "26.04.2025 – 08.05.2025",
    link: "https://drive.google.com/file/d/1xh7_VXChGLVHUVaHD1iyZgcfuods01Zv/view?usp=drive_link"
  }
];

const trainings = [
  {
    title: "VENTURAS JP Academy (N5–N3)",
    location: "Online",
    institute: "Venturas Ltd.",
    duration: "May 2025 – June 2026"
  },
  {
    title: "100 Days of Code: The Complete Python Pro Bootcamp",
    institute: "Udemy.com",
    duration: "Jan 2022 – Jan 2024"
  },
  {
    title: "Master the Coding Interview: Data Structures + Algorithms",
    institute: "Udemy.com",
    duration: "Mar 2024 – Aug 2024"
  }
];

const languages: { name: string; label: string; percent?: number }[] = [
  { name: "Bengali", label: "Native", percent: 100 },
  { name: "English", label: "Fluent", percent: 100 },
  { name: "Japanese", label: "N4", percent: 100 }
];

export default function EducationSection() {
  return (
    <motion.section
      className="max-w-6xl mx-auto py-18 px-4"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <h2 className="text-3xl font-bold text-purple-700 dark:text-purple-300 text-center mb-2">{"Education & Credentials"}</h2>
      <p className="text-base text-purple-500 mb-10 text-center">{"My academic journey and achievements"}</p>
  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Education Card */}
        <div className="bg-white dark:bg-purple-950 rounded-2xl shadow-lg p-6 flex flex-col gap-2 border-t-4 border-purple-400 dark:border-purple-600">
          <div className="flex items-center gap-2 mb-2">
            <FaUniversity className="text-purple-500 text-2xl" />
            <h3 className="text-xl font-semibold text-purple-700 dark:text-purple-300">{"Education"}</h3>
          </div>
          <div className="text-base font-medium">{education.degree}</div>
          <div className="text-sm text-gray-700 dark:text-gray-300">{education.university}</div>
          <div className="text-sm text-gray-700 dark:text-gray-300">{"Duration: "}{education.duration}</div>
          <div className="text-sm text-gray-700 dark:text-gray-300">{"CGPA: "}{education.cgpa}</div>
        </div>
        {/* Certifications Card */}
        <div className="bg-white dark:bg-purple-950 rounded-2xl shadow-lg p-6 flex flex-col gap-2 border-t-4 border-purple-400 dark:border-purple-600">
          <div className="flex items-center gap-2 mb-2">
            <FaCertificate className="text-purple-500 text-2xl" />
            <h3 className="text-xl font-semibold text-purple-700 dark:text-purple-300">{"Certifications"}</h3>
          </div>
          {certifications.map((cert, idx) => (
            <div key={cert.title} className="mb-3 flex">
              <div className={`w-1 rounded-l-lg mr-4 ${idx % 2 === 0 ? 'bg-purple-400' : 'bg-purple-600'}`}></div>
              <div className="flex-1">
                <div className="font-medium">{cert.title}</div>
                <div className="text-sm text-gray-700 dark:text-gray-300">{cert.institute}</div>
                <div className="text-sm text-gray-700 dark:text-gray-300">{cert.date}</div>
                <a href={cert.link} target="_blank" rel="noopener noreferrer" className="text-purple-600 dark:text-purple-400 text-xs underline">View Certificate</a>
              </div>
            </div>
          ))}
        </div>
        {/* Trainings Card */}
        <div className="bg-white dark:bg-purple-950 rounded-2xl shadow-lg p-6 flex flex-col gap-2 border-t-4 border-purple-400 dark:border-purple-600">
          <div className="flex items-center gap-2 mb-2">
            <FaChalkboardTeacher className="text-purple-500 text-2xl" />
            <h3 className="text-xl font-semibold text-purple-700 dark:text-purple-300">{"Trainings"}</h3>
          </div>
          {trainings.map((train, idx) => (
            <div key={train.title} className="mb-3 flex">
              <div className={`w-1 rounded-l-lg mr-4 ${idx % 2 === 0 ? 'bg-purple-400' : 'bg-purple-600'}`}></div>
              <div className="flex-1">
                <div className="font-medium">{train.title}</div>
                <div className="text-sm text-gray-700 dark:text-gray-300">{train.institute}</div>
                {train.location && <div className="text-sm text-gray-700 dark:text-gray-300">{"Location: "}{train.location}</div>}
                <div className="text-sm text-gray-700 dark:text-gray-300">{"Duration: "}{train.duration}</div>
              </div>
            </div>
          ))}
        </div>
        {/* Languages Card */}
        <div className="bg-white dark:bg-purple-950 rounded-2xl shadow-lg p-6 flex flex-col gap-2 border-t-4 border-purple-400 dark:border-purple-600">
          <div className="flex items-center gap-2 mb-2">
            <FaLanguage className="text-purple-500 text-2xl" />
            <h3 className="text-xl font-semibold text-purple-700 dark:text-purple-300">{"Languages"}</h3>
          </div>
              <div className="flex flex-col gap-4">
                {languages.map(lang => (
                    <div key={lang.name} className="mb-2">
                      <div className="font-medium mb-1 text-purple-700 dark:text-purple-300">{lang.name}</div>
                      {lang.percent !== undefined ? (
                        <div className="flex items-center gap-2">
                          <div className="w-full h-3 bg-purple-100 dark:bg-purple-900 rounded-full overflow-hidden">
                            <motion.div
                              className="h-3 rounded-full bg-gradient-to-r from-purple-400 to-purple-700 dark:from-purple-600 dark:to-purple-400"
                              initial={{ width: 0 }}
                              whileInView={{ width: `${lang.percent}%` }}
                              viewport={{ once: true, amount: 0.7 }}
                              transition={{ duration: 1, ease: "easeOut" }}
                            />
                          </div>
                          <span className="text-xs text-purple-500 dark:text-purple-400 font-semibold min-w-[60px] text-right">{lang.label}</span>
                        </div>
                      ) : (
                        <span className="text-xs text-purple-500 dark:text-purple-400 font-semibold">{lang.label}</span>
                      )}
                    </div>
                ))}
              </div>
        </div>
      </div>
  </motion.section>
  );
}
