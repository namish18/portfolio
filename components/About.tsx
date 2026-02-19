"use client";

import { motion } from "framer-motion";
import {
    FaLinkedinIn,
    FaGithub,
    FaDev,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { HiDownload } from "react-icons/hi";
import { BsHeartFill } from "react-icons/bs";
import ScrollReveal from "./ScrollReveal";

export default function About() {
    return (
        <section id="about" className="section about-hero">
            <ScrollReveal>
                <div className="about-profile">
                    <img
                        src="/pic.png"
                        alt="Namish Kumar Sahu"
                        className="about-avatar"
                        onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.style.background = "linear-gradient(135deg, #222, #333)";
                            target.style.display = "flex";
                            target.style.alignItems = "center";
                            target.style.justifyContent = "center";
                            target.alt = "NK";
                        }}
                    />
                    <div className="about-name-block">
                        <h1 className="about-name">NAMISH</h1>
                        <span className="about-handle">@namish</span>
                    </div>
                </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
                <p className="about-bio">
                    I&apos;m <strong>Namish Kumar Sahu</strong>, a full stack developer from{" "}
                    <strong>Odisha, India</strong>. I have experience in designing
                    end-to-end software solutions from <strong>System Design</strong> to{" "}
                    <strong>Deployment</strong>.
                </p>
            </ScrollReveal>

            <ScrollReveal delay={0.15}>
                <p className="about-bio">
                    In both of my internships and freelance projects, I have completed
                    projects which are being used by people all over India — proving my
                    systems are <strong>scalable</strong>. Along with it, I have also
                    worked upon <strong>Android Application development</strong> using
                    Flutter.
                </p>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
                <p className="about-bio">
                    In my college life, I have led my team and won{" "}
                    <strong>multiple hackathons</strong>.
                </p>
            </ScrollReveal>

            <ScrollReveal delay={0.25}>
                <div className="about-actions">
                    <motion.div
                        className="about-status"
                        whileHover={{ scale: 1.02 }}
                        transition={{ type: "spring", stiffness: 400 }}
                    >
                        <span className="status-dot" />
                        Available for new opportunities
                        <BsHeartFill style={{ fontSize: 12, color: "#666" }} />
                    </motion.div>

                    <motion.a
                        href="https://drive.google.com/file/d/1ljMqozGS8UlLTy3cmcm20JPtX_Qhhsfk/view?usp=sharing"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="about-resume-btn"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        transition={{ type: "spring", stiffness: 400 }}
                    >
                        <HiDownload />
                        View Resume
                    </motion.a>
                </div>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
                <p className="about-socials-label">
                    Where to find me <strong>(digitally)</strong> if you wish to
                </p>
                <div className="about-socials">
                    <motion.a
                        href="https://www.linkedin.com/in/namish-sahu/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="social-btn"
                        whileHover={{ scale: 1.04, y: -2 }}
                        whileTap={{ scale: 0.97 }}
                    >
                        <FaLinkedinIn />
                        LinkedIn
                    </motion.a>
                    <motion.a
                        href="https://github.com/namish18"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="social-btn"
                        whileHover={{ scale: 1.04, y: -2 }}
                        whileTap={{ scale: 0.97 }}
                    >
                        <FaGithub />
                        GitHub
                    </motion.a>
                    <motion.a
                        href="https://x.com/Namishsahu01"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="social-btn"
                        whileHover={{ scale: 1.04, y: -2 }}
                        whileTap={{ scale: 0.97 }}
                    >
                        <FaXTwitter />
                        Twitter
                    </motion.a>
                    <motion.a
                        href="https://dev.to/namish"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="social-btn"
                        whileHover={{ scale: 1.04, y: -2 }}
                        whileTap={{ scale: 0.97 }}
                    >
                        <FaDev />
                        Dev.to
                    </motion.a>
                </div>
            </ScrollReveal>
        </section>
    );
}
