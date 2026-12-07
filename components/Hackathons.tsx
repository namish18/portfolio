"use client";

import ScrollReveal from "./ScrollReveal";
import { motion } from "framer-motion";
import { FaTrophy } from "react-icons/fa";

interface Hackathon {
    title: string;
    position: string;
    rank: string;
    image?: string;
}

const hackathons: Hackathon[] = [
    {
        title: "BPUT Hackathon 2024",
        position: "Winner",
        rank: "#1",
        image: "/hackathons/bput24.jpeg",
    },
    {
        title: "CIA CV Raman Global University",
        position: "Winner",
        rank: "#1",
        image: "/hackathons/cvraman.jpeg",
    },
    {
        title: "BPUT Hackathon 2025",
        position: "Winner",
        rank: "#1",
        image: "/hackathons/bput25.jpeg",
    },
    {
        title: "PL Genesis",
        position: "Winner",
        rank: "#1",
        image: "/hackathons/plgenesis.jpg",
    },
    {
        title: "Hackfest IIT Dhanbad",
        position: "Third Runners Up",
        rank: "#4",
        image: "/hackathons/iitdhanbad.jpg",
    },
];

export default function Hackathons() {
    return (
        <section id="hackathons" className="section">
            <ScrollReveal>
                <div className="section-header">
                    <h2 className="section-title">Hackathons</h2>
                    <span className="section-subtitle">Competitions won</span>
                </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
                <div className="hackathons-slider">
                    {hackathons.map((hack, idx) => (
                        <motion.div
                            key={hack.title}
                            className="hackathon-card"
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.12, duration: 0.5 }}
                            whileHover={{ scale: 1.02 }}
                        >
                            {/* Fallback placeholder behind image */}
                            <div className="hackathon-image-placeholder">
                                <FaTrophy />
                            </div>
                            {/* Actual image on top */}
                            {hack.image && (
                                <img
                                    src={hack.image}
                                    alt={hack.title}
                                    className="hackathon-image"
                                />
                            )}
                            {/* Rank badge */}
                            <div className="hackathon-rank">{hack.rank}</div>
                            {/* Always-visible bottom overlay */}
                            <div className="hackathon-overlay">
                                <h3 className="hackathon-title">{hack.title}</h3>
                                <span className="hackathon-position">{hack.position}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </ScrollReveal>
        </section>
    );
}
