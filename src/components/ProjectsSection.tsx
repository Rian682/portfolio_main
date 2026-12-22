import React from "react";
import { motion } from "framer-motion";

type Project = {
  title: string;
  type: "Professional" | "Academic" | "Personal";
  duration?: string;
  team?: string;
  description?: string;
  highlights?: string[];
  technologies: string[];
  role?: string;
  part?: string;
  live?: string;
  source?: string;
};

const projects: Project[] = [
  {
    title: "Cotton Development Board",
    type: "Professional",
    highlights: [
      "Digitized government budget and accounting workflows by developing interactive, Excel-style worksheets for annual budget planning, fund demands, allotments, and quarterly expenditure tracking.",
      "Implemented secure, role-based access and financial data processing using JWT authentication, module-level permissions, and server-side worksheet recalculations to maintain consistent financial records.",
      "Developed an integrated asset management and analytics system featuring dynamic category-based forms, file uploads, location geocoding, and fiscal-year dashboards with KPI and chart APIs.",
    ],
    technologies: ["Python", "Django REST Framework", "React"],
    live: "https://cdb.raktch.com",
  },
  {
    title: "HelloBiz",
    type: "Professional",
    // team: "Solo Project",
    highlights: [
      "Engineered a complete full-stack POS platform from scratch as the solo developer, leveraging Next.js for high-speed client rendering and Django REST Framework for heavy backend business logic.",
      "Optimized client-side rendering and load times by utilizing Next.js architecture and Tailwind CSS, resulting in a highly responsive, modern user experience.",
      "Future-proofed operational scalability with a decoupled service architecture, allowing the application to process smooth transactions across PC, mobile, and specialized POS hardware.",
    ],
    technologies: ["Python", "Django REST Framework", "JavaScript", "Next.js", "Tailwind CSS"],
    live: "https://hellobiz.net",
  },
  {
    title: "LEDARS",
    type: "Professional",
    highlights: [
      "Streamlined enterprise operational workflows by developing the core Project Management module, empowering teams to dynamically map tasks, set milestones, and track progress.",
      "Automated financial tracking accuracy within the Accounting module, handling complex ledger computations and real-time transactional states while minimizing manual balancing gaps.",
      "Unified cross-module synchronization by securely bridging project data with financial logging components, maintaining strict audit-ready data integrity across previously disconnected modules.",
    ],
    technologies: ["Python", "Django REST Framework", "JavaScript", "Next.js", "Tailwind CSS"],
    live: "https://ledars.raktch.com",
  },
  {
    title: "My Blog Site",
    type: "Academic",
    duration: "May 2023 - June 2023",
    team: "Solo Project",
    description: "Architected a secure, role-based CMS that lets admins, authors, and readers safely publish and interact with dynamic content—complete with real-time commenting and updates. Designed with a modular RESTful API for easy future feature expansion and scalable performance.",
    technologies: ["Python", "JavaScript", "Flask", "RESTful API", "Bootstrap", "SQLite"],
    role: "Full-Stack Developer",
    part: "Frontend & Backend",
    live: "https://my-blog-site-pkod.onrender.com/",
  },
  {
    title: "Top 10 Movies Site",
    type: "Academic",
    duration: "March 2023 - April 2023",
    team: "Solo Project",
    description: "Integrated the TMDB API for real-time movie rankings and metadata while building intuitive CRUD operations for personalized lists and social sharing—all wrapped in a responsive Bootstrap UI to ensure a seamless experience across mobile, tablet, and desktop.",
    technologies: ["Python", "JavaScript", "Flask", "RESTful API", "Bootstrap", "SQLite"],
    role: "Full-Stack Developer",
    part: "Frontend & Backend",
    live: "https://my-flask-app-3o8c.onrender.com/",
  },
  {
    title: "Auto Twitter Complain Bot",
    type: "Personal",
    duration: "January 2023 – February 2023",
    team: "Solo Project",
    description: "Automated real-time ISP performance monitoring with scheduled speed tests and evidence-backed complaint tweets for instant accountability and faster service restoration. Integrated speed-test tools, Twitter API, and ISP trackers into a unified Python pipeline to streamline incident detection and reporting.",
    technologies: ["Python", "Selenium", "BeautifulSoup", "Requests"],
    role: "Full-Stack Automation Engineer",
    part: "Real time Monitoring & Complaint Automation Pipeline",
    source: "https://github.com/Rian682/Twitter-complain-bot",
  },
  {
    title: "Data Entry Automation",
    type: "Personal",
    duration: "February 2023 – March 2023",
    team: "Solo Project",
    description: "Eradicated error-prone manual entry by automating web scraping and data transformation, converting unstructured HTML into analysis-ready spreadsheets. Prevented decision-making delays with scheduled daily extraction, enabling real-time pricing/inventory analytics for supply chain teams. Guaranteed data integrity through Pandas validation checks and error logging, ensuring reliable inputs for business-critical reports.",
    technologies: ["Python", "BeautifulSoup", "Pandas"],
    role: "Full-Stack Automation Engineer",
    source: "https://github.com/Rian682/data-entry-automation",
  }
];

import { FaExternalLinkAlt, FaGithub, FaUsers, FaCalendarAlt } from "react-icons/fa";

export default function ProjectsSection() {
  return (
    <motion.section
      className="max-w-6xl mx-auto py-18"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <h2 className="text-3xl font-bold text-purple-700 dark:text-purple-300 text-center mb-2">{"Projects"}</h2>
      <p className="text-base text-purple-500 mb-10 text-center">{"Some things I've built"}</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {projects.map((project) => (
          <div key={project.title} className="bg-gradient-to-br from-purple-900/80 to-purple-700/80 text-white rounded-2xl shadow-2xl p-8 flex flex-col justify-between relative">
            {/* Project Type */}
            <span className={`absolute top-6 right-6 px-3 py-1 rounded-full text-xs font-semibold ${project.type === "Professional" ? "bg-green-500" : project.type === "Academic" ? "bg-blue-500" : "bg-gray-500"}`}>{project.type}</span>
            {/* Title */}
            <h3 className="text-2xl font-bold mb-2 pr-24">{project.title}</h3>
            {/* Duration & Team */}
            {(project.duration || project.team) && (
              <div className="flex items-center gap-4 text-sm mb-2">
                {project.duration && <span className="flex items-center gap-1"><FaCalendarAlt /> {project.duration}</span>}
                {project.team && <span className="flex items-center gap-1"><FaUsers /> {project.team}</span>}
              </div>
            )}
            {/* Description */}
            {project.description && <p className="mb-4 text-base text-white/90">{project.description}</p>}
            {project.highlights && (
              <ul className="mb-4 flex flex-col gap-2 list-disc pl-5 text-base text-white/90">
                {project.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            )}
            {/* Technologies */}
            <div className="flex flex-wrap gap-2 mb-2">
              {project.technologies.map((tech) => (
                <span key={tech} className="bg-white/20 text-white px-3 py-1 rounded-full text-xs font-medium">{tech}</span>
              ))}
            </div>
            {/* Role & Part */}
            {(project.role || project.part) && (
              <div className="flex flex-wrap gap-2 mb-6">
                {project.role && <span className="bg-green-600/80 text-white px-3 py-1 rounded-full text-xs font-semibold">{project.role}</span>}
                {project.part && <span className="bg-blue-600/80 text-white px-3 py-1 rounded-full text-xs font-semibold">{project.part}</span>}
              </div>
            )}
            {/* Links */}
            {(project.live || project.source) && (
              <div className="flex gap-4 mt-auto">
                {project.live && (
                  <a href={project.live} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-semibold text-sm transition">
                    <FaExternalLinkAlt /> {"View Project"}
                  </a>
                )}
                {project.source && (
                  <a href={project.source} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-gray-200 hover:bg-gray-300 text-gray-900 px-4 py-2 rounded-lg font-semibold text-sm transition">
                    <FaGithub /> {"Source Code"}
                  </a>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </motion.section>
  );
}
