import React from "react";
import { motion } from "framer-motion";
import { FaUniversity, FaCertificate, FaChalkboardTeacher, FaLanguage } from "react-icons/fa";

const education = {
  degree: "BSc. in Electrical & Electronic Engineering (EEE)",
  university: "Mymensingh Engineering College",
  duration: "5 years",
  passingDate: "October 2025",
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
    date: "24.04.25 – 08.05.25",
    link: "https://drive.google.com/file/d/1xh7_VXChGLVHUVaHD1iyZgcfuods01Zv/view?usp=drive_link"
  }
];

const trainings = [
  {
    title: "Venturas Language Training Program",
    location: "Online",
    institute: "VENTURAS Ltd.",
    duration: "June 2025-Present"
  },
  {
    title: "Analog Design, IC Mask Design, IC Physical Design",
    location: "Online",
    institute: "ULKASEMI Pvt. Limited",
    duration: "7 days (duration)"
  },
  {
    title: "Industrial Technology on Electrical Engineering & Instrumentation",
    location: "TICI Polash, Narsingdi-1611",
    institute: "Training Institute for Chemical Industries (TICI)",
    duration: "24.04.25 – 08.05.25"
  }
];

const languages = [
  {
    name: "Bengali",
    reading: "Excellent",
    writing: "Excellent",
    listening: "Excellent",
    speaking: "Excellent"
  },
  {
    name: "English",
    reading: "Excellent",
    writing: "Excellent",
    listening: "Good",
    speaking: "Good"
  },
  {
    name: "Japanese",
    reading: "Beginner",
    writing: "Beginner",
    listening: "Beginner",
    speaking: "Beginner"
  }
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
          <div className="text-sm text-gray-700 dark:text-gray-300">{"Passing Date: "}{education.passingDate}</div>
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
                <div className="text-sm text-gray-700 dark:text-gray-300">{"Location: "}{train.location}</div>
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
                {languages.map(lang => {
                  // Calculate average proficiency
                  const levels = [lang.reading, lang.writing, lang.listening, lang.speaking];
                  const percent = Math.round(
                    levels.reduce((acc, val) => {
                      if (val === "Excellent") return acc + 100;
                      if (val === "Good") return acc + 70;
                      if (val === "Beginner") return acc + 40;
                      return acc;
                    }, 0) / levels.length
                  );
                  // Get label by highest proficiency
                  let label = "Beginner";
                  if (percent >= 90) label = "Excellent";
                  else if (percent >= 70) label = "Good";
                  else label = "Beginner";
                  return (
                    <div key={lang.name} className="mb-2">
                      <div className="font-medium mb-1 text-purple-700 dark:text-purple-300">{lang.name}</div>
                      <div className="flex items-center gap-2">
                        <div className="w-full h-3 bg-purple-100 dark:bg-purple-900 rounded-full overflow-hidden">
                          <motion.div
                            className="h-3 rounded-full bg-gradient-to-r from-purple-400 to-purple-700 dark:from-purple-600 dark:to-purple-400"
                            initial={{ width: 0 }}
                            whileInView={{ width: `${percent}%` }}
                            viewport={{ once: true, amount: 0.7 }}
                            transition={{ duration: 1, ease: "easeOut" }}
                          />
                        </div>
                        <span className="text-xs text-purple-500 dark:text-purple-400 font-semibold lowercase min-w-[60px] text-right">{label}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
        </div>
      </div>
  </motion.section>
  );
}
                // ...existing code...
