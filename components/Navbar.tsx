"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { HiMenu, HiX } from "react-icons/hi";

const navLinks = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Freelance", href: "#freelance" },
    { label: "Internships", href: "#internships" },
    { label: "Hackathons", href: "#hackathons" },
    { label: "Projects", href: "#projects" },
];

export default function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <motion.nav
            className="navbar"
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        >
            <div className="navbar-inner">
                <a href="#about" className="navbar-logo">
                    NAMISH
                </a>
                <ul className="navbar-links">
                    {navLinks.map((link) => (
                        <li key={link.href}>
                            <a href={link.href}>{link.label}</a>
                        </li>
                    ))}
                </ul>
                <button
                    className="navbar-mobile-toggle"
                    onClick={() => setMobileOpen(!mobileOpen)}
                    aria-label="Toggle navigation menu"
                >
                    {mobileOpen ? <HiX /> : <HiMenu />}
                </button>
            </div>
            <div className={`navbar-mobile-menu ${mobileOpen ? "open" : ""}`}>
                {navLinks.map((link) => (
                    <a
                        key={link.href}
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                    >
                        {link.label}
                    </a>
                ))}
            </div>
        </motion.nav>
    );
}
