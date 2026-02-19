"use client";

import ScrollReveal from "./ScrollReveal";
import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";

const projects = [
    {
        title: "Turo",
        subtitle: "AI Learning Assistant",
        description:
            "Created an adaptive learning platform using Google Generative AI and RAG architecture. Utilized Python to generate personalized course content and intelligent quizzes.",
        github: "https://github.com/namish18/Turo",
        image: "/projects/turo.jpg",
        techTags: ["Python", "Google AI", "RAG", "Generative AI"],
    },
    {
        title: "ParkSmart",
        subtitle: "Smart Parking System",
        description:
            "Designed a multi-tenant system with Flask (Python) and Vue.js. Implemented Celery for asynchronous task processing and achieved real-time slot tracking with 95% accuracy.",
        github: "https://github.com/namish18/vehicle-parking-app",
        image: "/projects/parksmart.jpg",
        techTags: ["Flask", "Vue.js", "Python", "Celery"],
    },
    {
        title: "Ebiza",
        subtitle: "Accessibility Android App",
        description:
            "Developed a robust Node.js API to manage user accounts and donations for a Dart-based mobile interface. Integrated MySQL to handle complex transactional data securely.",
        github: "https://github.com/namish18/ebiza",
        image: "/projects/ebiza.jpg",
        techTags: ["Node.js", "Dart", "MySQL", "REST API"],
    },
    {
        title: "Stockclash",
        subtitle: "Investment Portfolio Dashboard",
        description:
            "Built a centralized financial dashboard using Node.js and MongoDB to track multi-asset portfolios. Integrated Python-based machine learning models to provide predictive stock analytics.",
        github: "https://github.com/namish18/stockclash",
        image: "/projects/stockclash.jpg",
        techTags: ["Node.js", "MongoDB", "Python", "ML"],
    },
];

export default function Projects() {
    return (
        <section id="projects" className="section">
            <ScrollReveal>
                <div className="section-header">
                    <h2 className="section-title">Projects</h2>
                    <span className="section-subtitle">Personal builds</span>
                </div>
            </ScrollReveal>

            <div className="projects-grid">
                {projects.map((project, idx) => (
                    <ScrollReveal key={project.title} delay={idx * 0.1}>
                        <motion.div
                            className="project-card"
                            whileHover={{ y: -2 }}
                            transition={{ type: "spring", stiffness: 300 }}
                        >
                            <div className="project-image-wrapper">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    style={{
                                        width: "100%",
                                        height: "100%",
                                        objectFit: "cover",
                                    }}
                                />
                            </div>
                            <div className="project-content">
                                <div className="project-title-row">
                                    <h3 className="project-title">{project.title}</h3>
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="project-github"
                                        aria-label={`${project.title} on GitHub`}
                                    >
                                        <FaGithub />
                                    </a>
                                </div>
                                <p className="project-desc">
                                    <strong style={{ color: "var(--text-primary)" }}>
                                        {project.subtitle}
                                    </strong>{" "}
                                    — {project.description}
                                </p>
                                <div className="project-tech-tags">
                                    {project.techTags.map((tag) => (
                                        <span key={tag} className="project-tech-tag">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </ScrollReveal>
                ))}
            </div>
        </section>
    );
}
