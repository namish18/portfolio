"use client";

import ScrollReveal from "./ScrollReveal";
import { motion } from "framer-motion";

const internships = [
    {
        company: "ARS The Art Gallery",
        role: "Back End Developer",
        badge: "Intern",
        date: "Jun 2025 — Sep 2025",
        location: "Remote",
        logo: "/work/ARS.jpg",
        bullets: [
            "Engineered a scalable Node.js backend, reducing API response time by 30% for high traffic endpoints.",
            "Deployed application on Linode with AWS S3 integration for media storage, achieving 99.9% uptime.",
        ],
    },
    {
        company: "vulneraSanentur",
        role: "Full Stack Developer",
        badge: "Intern",
        date: "Sep 2025 — Mar 2026",
        location: "Remote",
        logo: "/work/vulsan.png",
        bullets: [
            "Architected microservices for web platform and app, optimizing PostgreSQL queries to improve data retrieval speeds.",
            "Orchestrated AWS deployments (EC2/Lambda), implementing autoscaling to cut infrastructure costs by 20%.",
        ],
    },
];

export default function Internships() {
    return (
        <section id="internships" className="section">
            <ScrollReveal>
                <div className="section-header">
                    <h2 className="section-title">Work</h2>
                    <span className="section-subtitle">
                        Here is my work experience!
                    </span>
                </div>
            </ScrollReveal>

            <div className="internship-list">
                {internships.map((item, idx) => (
                    <ScrollReveal key={item.company} delay={idx * 0.12}>
                        <motion.div
                            className="internship-card"
                            whileHover={{ borderColor: "rgba(255,255,255,0.12)" }}
                        >
                            <div className="internship-header">
                                <div className="internship-company-row">
                                    <img
                                        src={item.logo}
                                        alt={item.company}
                                        className="internship-logo"
                                        style={{ objectFit: "cover" }}
                                    />
                                    <div className="internship-info">
                                        <div className="internship-company">
                                            {item.company}
                                            <span className="intern-badge">{item.badge}</span>
                                        </div>
                                        <span className="internship-role">{item.role}</span>
                                    </div>
                                </div>
                                <div className="internship-meta">
                                    <span className="internship-date">{item.date}</span>
                                    <p className="internship-location">{item.location}</p>
                                </div>
                            </div>
                            <ul className="internship-bullets">
                                {item.bullets.map((bullet, bIdx) => (
                                    <motion.li
                                        key={bIdx}
                                        initial={{ opacity: 0, x: -10 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: idx * 0.12 + bIdx * 0.08 + 0.2 }}
                                    >
                                        {bullet}
                                    </motion.li>
                                ))}
                            </ul>
                        </motion.div>
                    </ScrollReveal>
                ))}
            </div>
        </section>
    );
}
