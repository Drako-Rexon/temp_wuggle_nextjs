"use client";

import { motion } from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const projects = [
    {
        title: "MonkeyMadness",
        category: "Web Development",
        description: "An immersive entertainment website with stunning animations.",
        link: "#", // Placeholder
        color: "from-orange-500 to-red-500",
    },
    {
        title: "White Heaven",
        category: "Event Management",
        description: "A sleek, premium platform for an event management company.",
        link: "#", // Placeholder
        color: "from-blue-500 to-cyan-500",
    },
];

export default function WorkPreview() {
    return (
        <section id="work" className="py-20">
            <div className="container px-4 md:px-6 mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                    <div className="space-y-4">
                        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Featured Work</h2>
                        <p className="text-lg text-foreground/70 max-w-xl">
                            A glimpse into the digital experiences we've crafted for our amazing clients.
                        </p>
                    </div>
                    <Link
                        href="/portfolio"
                        className="group flex items-center gap-2 font-semibold text-primary hover:text-accent transition-colors"
                    >
                        View Full Portfolio
                        <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
                    </Link>
                </div>

                <div className="grid gap-8 md:grid-cols-2">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="group relative overflow-hidden rounded-[2rem] bg-card border border-foreground/5 shadow-lg"
                        >
                            {/* Pseudo-Image / Gradient Placeholder */}
                            <div className={`h-64 w-full bg-gradient-to-br ${project.color} opacity-80 group-hover:scale-105 transition-transform duration-500`} />

                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-8 flex flex-col justify-end text-white">
                                <span className="text-sm font-medium text-white/80 mb-2">{project.category}</span>
                                <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                                <p className="text-white/70 mb-4 line-clamp-2">{project.description}</p>
                                <div className="flex gap-2">
                                    <span className="inline-flex items-center gap-1 text-sm font-medium hover:text-primary transition-colors cursor-pointer">
                                        View Case Study <ArrowRight size={16} />
                                    </span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
