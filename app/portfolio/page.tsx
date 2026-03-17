"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

// Expanded project list
const allProjects = [
    {
        title: "MonkeyMadness",
        category: "Web Development",
        description: "An immersive entertainment website with stunning animations and interactive elements.",
        tags: ["Next.js", "Framer Motion", "Tailwind"],
        color: "from-orange-500 to-red-500",
    },
    {
        title: "White Heaven",
        category: "Event Management",
        description: "A sleek, premium platform for an event management company focusing on luxury weddings.",
        tags: ["React", "GSAP", "UI/UX"],
        color: "from-blue-500 to-cyan-500",
    },
    {
        title: "Frienzyyy App",
        category: "Product",
        description: "Dating application focused on genuine connections (Under Development).",
        tags: ["React Native", "Node.js", "AI"],
        color: "from-pink-500 to-rose-500",
    },
    {
        title: "Wuggle Dashboard",
        category: "Internal Tool",
        description: "Analytics and project management dashboard for internal team efficiency.",
        tags: ["Next.js", "Trpc", "Prisma"],
        color: "from-violet-500 to-purple-500",
    },
];

export default function Portfolio() {
    return (
        <main className="min-h-screen flex flex-col pt-24">
            <Navbar />

            <div className="container px-4 md:px-6 mx-auto py-12 flex-1">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16 space-y-4"
                >
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tight">Our <span className="text-primary">Masterpieces</span></h1>
                    <p className="text-xl text-foreground/60 max-w-2xl mx-auto">
                        A curated collection of our finest work, demonstrating our passion for design and technology.
                    </p>
                </motion.div>

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2">
                    {allProjects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group rounded-3xl overflow-hidden bg-card border border-foreground/5 shadow-xl hover:shadow-primary/20 transition-all duration-300"
                        >
                            {/* Image Area */}
                            <div className={`h-64 w-full bg-gradient-to-br ${project.color} relative overflow-hidden`}>
                                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                                {/* Mockup Overlay */}
                                <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform">
                                    <div className="bg-white/10 backdrop-blur-md rounded-t-xl h-20 w-full border-t border-x border-white/20" />
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-8">
                                <div className="flex justify-between items-start mb-4">
                                    <span className="text-xs font-semibold uppercase tracking-wider text-primary bg-primary/10 px-3 py-1 rounded-full">
                                        {project.category}
                                    </span>
                                    <div className="flex gap-3">
                                        <button className="p-2 rounded-full hover:bg-foreground/5 transition-colors" title="View Code">
                                            <Github size={18} />
                                        </button>
                                        <button className="p-2 rounded-full hover:bg-foreground/5 transition-colors" title="Visit Site">
                                            <ExternalLink size={18} />
                                        </button>
                                    </div>
                                </div>

                                <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                                <p className="text-foreground/70 mb-6">{project.description}</p>

                                <div className="flex flex-wrap gap-2">
                                    {project.tags.map((tag) => (
                                        <span key={tag} className="text-xs font-medium text-foreground/50 border border-foreground/10 px-2 py-1 rounded">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <Contact />
            <Footer />
        </main>
    );
}
