"use client";

import ScrollReveal from "./ScrollReveal";
import { motion } from "framer-motion";
import {
    SiC,
    SiCplusplus,
    SiJavascript,
    SiPython,
    SiDart,
    SiFlask,
    SiBootstrap,
    SiNodedotjs,
    SiVuedotjs,
    SiNextdotjs,
    SiAmazonwebservices,
    SiGit,
    SiGithub,
    SiJupyter,
    SiMongodb,
    SiPostgresql,
    SiMysql,
    SiSqlite,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { TbDatabase } from "react-icons/tb";

const skillCategories = [
    {
        title: "Languages",
        skills: [
            { name: "C", icon: <SiC /> },
            { name: "C++", icon: <SiCplusplus /> },
            { name: "Java", icon: <FaJava /> },
            { name: "Python", icon: <SiPython /> },
            { name: "JavaScript", icon: <SiJavascript /> },
            { name: "Dart", icon: <SiDart /> },
        ],
    },
    {
        title: "Frameworks & Libraries",
        skills: [
            { name: "Flask", icon: <SiFlask /> },
            { name: "Bootstrap", icon: <SiBootstrap /> },
            { name: "Node.js", icon: <SiNodedotjs /> },
            { name: "Vue.js", icon: <SiVuedotjs /> },
            { name: "Next.js", icon: <SiNextdotjs /> },
        ],
    },
    {
        title: "Tools & Platforms",
        skills: [
            { name: "AWS", icon: <SiAmazonwebservices /> },
            { name: "Git", icon: <SiGit /> },
            { name: "GitHub", icon: <SiGithub /> },
            { name: "Jupyter Notebook", icon: <SiJupyter /> },
        ],
    },
    {
        title: "Databases",
        skills: [
            { name: "MongoDB", icon: <SiMongodb /> },
            { name: "SQL", icon: <TbDatabase /> },
            { name: "PostgreSQL", icon: <SiPostgresql /> },
            { name: "MySQL", icon: <SiMysql /> },
            { name: "SQLite", icon: <SiSqlite /> },
        ],
    },
];

export default function Skills() {
    return (
        <section id="skills" className="section">
            <ScrollReveal>
                <div className="section-header">
                    <h2 className="section-title">Skills</h2>
                    <span className="section-subtitle">Technologies I work with</span>
                </div>
            </ScrollReveal>

            <div className="skills-grid">
                {skillCategories.map((category, catIdx) => (
                    <ScrollReveal key={category.title} delay={catIdx * 0.08}>
                        <motion.div
                            className="skill-category"
                            whileHover={{ borderColor: "rgba(255,255,255,0.15)" }}
                        >
                            <h3 className="skill-category-title">{category.title}</h3>
                            <div className="skill-tags">
                                {category.skills.map((skill, idx) => (
                                    <motion.span
                                        key={skill.name}
                                        className="skill-tag"
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{
                                            duration: 0.3,
                                            delay: catIdx * 0.08 + idx * 0.04,
                                        }}
                                        whileHover={{ scale: 1.05, y: -2 }}
                                    >
                                        {skill.icon}
                                        {skill.name}
                                    </motion.span>
                                ))}
                            </div>
                        </motion.div>
                    </ScrollReveal>
                ))}
            </div>
        </section>
    );
}
