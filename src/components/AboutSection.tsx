import React from "react";
import { motion } from "framer-motion";

import { FaEnvelope, FaGithub, FaMapMarkerAlt, FaDownload, FaPhone, FaLinkedin } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

export default function AboutSection() {
  return (
    <motion.section
      className="flex flex-col md:flex-row items-center md:items-start justify-center py-15 sm:py-24 gap-12 md:gap-20 max-w-7xl mx-auto px-4"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      {/* Left: Name, subtitle, description */}
      <div className="flex-1 flex flex-col justify-center items-center">
        <h1 className="text-5xl sm:text-7xl font-extrabold text-center text-purple-400 mb-4">{"Md Oliul Islam Rian"}</h1>
        <h2 className="text-2xl sm:text-3xl font-semibold text-purple-600 mb-4 text-center">{"Full-stack Developer"}</h2>
        <p className="text-base text-purple-500 mb-2 text-center">{"Django, Flask, and Next.js"}</p>
        <p className="text-lg sm:text-xl text-gray-700 dark:text-gray-300 mb-8 max-w-2xl text-center">
          {"I'm a Full-stack Developer specializing in Django and Flask, with hands-on experience in modern frontend technologies like Next.js. Proven track record of delivering real-world applications, from scalable RESTful APIs to responsive user-facing features and automated data processing. Committed to clean, maintainable code and efficient end-to-end technical solutions."}
        </p>
      </div>
      {/* Right: Contact card and actions */}
      <div className="flex-1 flex flex-col gap-6 items-center md:items-end w-full max-w-sm">
        <div className="bg-white/80 border border-gray-200 rounded-2xl shadow-lg p-6 w-full flex flex-col gap-4">
          <div className="flex items-center gap-3 text-gray-700">
            <FaEnvelope className="text-xl text-purple-600" />
            <span>{"oliulam03@gmail.com"}</span>
          </div>
          <div className="flex items-center gap-3 text-gray-700">
            <FaPhone className="text-xl text-purple-600" />
            <a href="tel:+8801521734130" className="hover:underline">{"+8801521734130"}</a>
          </div>
          <div className="flex items-center gap-3 text-gray-700">
            <FaGithub className="text-xl text-purple-600" />
            <a href="https://github.com/Rian682" target="_blank" rel="noopener noreferrer" className="hover:underline">{"github.com/Rian682"}</a>
          </div>
          <div className="flex items-center gap-3 text-gray-700">
            <FaLinkedin className="text-xl text-purple-600" />
            <a href="https://www.linkedin.com/in/md-oliul-islam-rian-2a8093291/" target="_blank" rel="noopener noreferrer" className="hover:underline">{"LinkedIn"}</a>
          </div>
          <div className="flex items-center gap-3 text-gray-700">
            <SiLeetcode className="text-xl text-purple-600" />
            <a href="https://leetcode.com/u/oliulam03/" target="_blank" rel="noopener noreferrer" className="hover:underline">{"LeetCode"}</a>
          </div>
          <div className="flex items-center gap-3 text-gray-700">
            <FaMapMarkerAlt className="text-xl text-purple-600" />
            <span>{"Mymensingh, Bangladesh"}</span>
          </div>
        </div>
        <div className="flex gap-4 w-full mt-2">
          <a href="/Md_Oliul_Islam_Rian.pdf" download className="flex-1 flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-3 rounded-lg font-semibold text-base transition">
            <FaDownload /> {"Download Resume"}
          </a>
        </div>
      </div>
  </motion.section>
  );
}
