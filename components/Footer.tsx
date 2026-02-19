"use client";

import ScrollReveal from "./ScrollReveal";

export default function Footer() {
    return (
        <ScrollReveal>
            <footer className="footer">
                <p className="footer-text">
                    Built by{" "}
                    <a
                        href="https://github.com/namishkumar"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Namish Kumar Sahu
                    </a>{" "}
                    &copy; {new Date().getFullYear()}
                </p>
            </footer>
        </ScrollReveal>
    );
}
