"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { ThemeToggle } from "./ThemeToggle";
import Image from "next/image";

// NOTE: Typically logos are in /public. I will use a placeholder or the generated one if moved.
// For now, I'll assume I'll place the generated logo in /public/logo.png
// If not perfect, I will use a Lucide icon as fallback.

const navLinks = [
    { name: "Services", href: "/#services" },
    { name: "Work", href: "/#work" },
    { name: "Product", href: "/#product" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
            <div className="glass mx-auto mt-4 max-w-7xl rounded-2xl px-6 py-3 sm:px-8 md:mx-6 lg:mx-auto">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2">
                        <div className="relative h-10 w-10 overflow-hidden rounded-xl">
                            <Image
                                src="/logo.png"
                                alt="Wuggle Logo"
                                fill
                                className="object-cover"
                                onError={(e) => {
                                    // Fallback if image fails (though I will place it)
                                    e.currentTarget.style.display = "none";
                                }}
                            />
                            {/* Fallback visual if needed */}
                            <div className="absolute inset-0 bg-primary -z-10" />
                        </div>
                        <span className="text-xl font-bold tracking-tight">Wuggle</span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-6">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
                            >
                                {link.name}
                            </Link>
                        ))}

                        <div className="h-6 w-px bg-foreground/10" />

                        <ThemeToggle />

                        <Link
                            href="/#contact"
                            className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition-transform hover:scale-105 active:scale-95"
                        >
                            Start Project
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="flex items-center gap-4 md:hidden">
                        <ThemeToggle />
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="rounded-lg p-2 text-foreground hover:bg-black/5 dark:hover:bg-white/10"
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute left-4 right-4 top-24 origin-top rounded-2xl bg-card p-4 shadow-xl ring-1 ring-black/5 dark:ring-white/10 md:hidden glass"
                    >
                        <div className="flex flex-col space-y-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="rounded-lg px-4 py-3 text-base font-medium text-foreground hover:bg-primary/10 hover:text-primary"
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <div className="pt-2">
                                <Link
                                    href="/#contact"
                                    onClick={() => setIsOpen(false)}
                                    className="flex w-full items-center justify-center rounded-xl bg-primary py-3 font-semibold text-white shadow-lg shadow-primary/20"
                                >
                                    Start Project
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
