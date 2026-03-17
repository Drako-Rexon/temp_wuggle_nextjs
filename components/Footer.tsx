"use client";

import Link from "next/link";
import { Github, Instagram, Linkedin, Mail, Twitter } from "lucide-react";

const socialLinks = [
    { name: "Instagram", icon: Instagram, href: "https://www.instagram.com/orbiq.solutions" },
    { name: "LinkedIn", icon: Linkedin, href: "https://www.linkedin.com/company/orbiq-solutions/" },
    { name: "GitHub", icon: Github, href: "https://github.com/OrbiQSolutions" },
    { name: "Linktree", icon: Twitter, href: "https://linktr.ee/orbiqsolutions" },
];

export default function Footer() {
    return (
        <footer id="footer" className="border-t border-foreground/5 bg-foreground/5 pt-16 pb-8 dark:bg-black">
            <div className="container px-4 md:px-6 mx-auto">
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 mb-12">
                    {/* Brand */}
                    <div className="space-y-4">
                        <h3 className="text-2xl font-bold text-primary">Wuggle</h3>
                        <p className="text-foreground/70 max-w-xs">
                            Transforming ideas into digital reality.
                            Your partner for Web, App, AI, and Design solutions.
                        </p>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="font-semibold mb-4">Company</h4>
                        <ul className="space-y-2 text-foreground/70">
                            <li><Link href="/#services" className="hover:text-primary transition-colors">Services</Link></li>
                            <li><Link href="/portfolio" className="hover:text-primary transition-colors">Work</Link></li>
                            <li><Link href="/#product" className="hover:text-primary transition-colors">Product</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4">Legal</h4>
                        <ul className="space-y-2 text-foreground/70">
                            <li><Link href="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-semibold mb-4">Connect</h4>
                        <a
                            href="mailto:abhishek@orbiq.solutions"
                            className="flex items-center gap-2 text-foreground/70 hover:text-primary transition-colors mb-4"
                        >
                            <Mail size={16} />
                            abhishek@orbiq.solutions
                        </a>
                        <div className="flex gap-4">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.name}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="rounded-full bg-foreground/10 p-2 text-foreground transition-all hover:bg-primary hover:text-white"
                                    aria-label={social.name}
                                >
                                    <social.icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="border-t border-foreground/10 pt-8 text-center text-sm text-foreground/50">
                    <p>&copy; {new Date().getFullYear()} Wuggle Techies. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
