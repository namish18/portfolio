"use client";

import ScrollReveal from "./ScrollReveal";
import { motion } from "framer-motion";
import { HiExternalLink } from "react-icons/hi";
import {
    MdSportsSoccer,
    MdAgriculture,
} from "react-icons/md";
import { FaDog } from "react-icons/fa";

const freelanceProjects = [
    {
        title: "MySportsLyfe",
        description:
            "Fully functional ecommerce website with android app for sports enthusiasts.",
        link: "https://mysportslyfe.com/",
        badge: "Live",
        icon: <MdSportsSoccer />,
        image: "/freelance/MySportsLyfe.png",
    },
    {
        title: "MyFarmLyfe",
        description:
            "A platform for farmers where they can sell their crops directly to the customers.",
        link: "https://myfarmlyfe.com/",
        badge: "Under Construction",
        badgeType: "construction",
        icon: <MdAgriculture />,
        image: "/freelance/MyFarmLyfe.png",
    },
    {
        title: "DoggoPetVentures",
        description:
            "A platform for dog lovers — connecting pet owners with services, communities, and resources.",
        link: "https://doggopetventures.com/",
        badge: "Live",
        icon: <FaDog />,
        image: "/freelance/Doggo.png",
    },
];

export default function Freelance() {
    return (
        <section id="freelance" className="section">
            <ScrollReveal>
                <div className="section-header">
                    <h2 className="section-title">Freelance</h2>
                    <span className="section-subtitle">Client projects</span>
                </div>
            </ScrollReveal>

            <div className="freelance-grid">
                {freelanceProjects.map((project, idx) => (
                    <ScrollReveal key={project.title} delay={idx * 0.1}>
                        <motion.div
                            className="freelance-card"
                            whileHover={{ y: -2 }}
                            transition={{ type: "spring", stiffness: 300 }}
                        >
                            <div className="freelance-image-wrapper">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    onError={(e) => {
                                        const target = e.target as HTMLImageElement;
                                        target.style.display = "none";
                                        const parent = target.parentElement;
                                        if (parent) {
                                            const placeholder = document.createElement("div");
                                            placeholder.className = "freelance-image-placeholder";
                                            placeholder.innerHTML = "";
                                            const iconWrapper = document.createElement("span");
                                            iconWrapper.style.fontSize = "32px";
                                            iconWrapper.style.color = "#666";
                                            placeholder.appendChild(iconWrapper);
                                            parent.appendChild(placeholder);
                                        }
                                    }}
                                />
                            </div>
                            <div className="freelance-content">
                                <div className="freelance-title-row">
                                    <h3 className="freelance-title">{project.title}</h3>
                                    {project.badge && (
                                        <span
                                            className={`freelance-badge ${project.badgeType === "construction"
                                                ? "construction"
                                                : ""
                                                }`}
                                        >
                                            {project.badge}
                                        </span>
                                    )}
                                </div>
                                <p className="freelance-desc">{project.description}</p>
                                <a
                                    href={project.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="freelance-link"
                                >
                                    <HiExternalLink />
                                    Visit project
                                </a>
                            </div>
                        </motion.div>
                    </ScrollReveal>
                ))}
            </div>
        </section>
    );
}
