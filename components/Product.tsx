"use client";

import { motion } from "framer-motion";
import { Heart, Hammer } from "lucide-react";

export default function Product() {
    return (
        <section id="product" className="py-20 relative">
            <div className="container px-4 md:px-6 mx-auto">
                <div className="flex flex-col lg:flex-row items-center gap-12">
                    {/* Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="flex-1 space-y-6"
                    >
                        <div className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-3 py-1 text-sm text-accent">
                            <Hammer size={14} className="animate-pulse" />
                            <span>In Development</span>
                        </div>

                        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                            Building the Future of Connection: <span className="text-primary">Frienzyyy</span>
                        </h2>

                        <p className="text-lg text-foreground/70">
                            We are currently crafting our own flagship product, Frienzyyy.
                            A revolutionary dating app designed to bring genuine connections back to the digital world.
                        </p>

                        <ul className="space-y-3">
                            {[
                                "Smart Matching Algorithms",
                                "Privacy-First Design",
                                "Engaging User Interactions",
                                "Seamless Real-time Chat"
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-2 text-foreground/80">
                                    <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                                    {item}
                                </li>
                            ))}
                        </ul>

                        <button className="mt-4 rounded-full bg-foreground px-6 py-3 text-background font-semibold hover:bg-foreground/80 transition-colors">
                            Join Waitlist
                        </button>
                    </motion.div>

                    {/* Visual/Mockup Area */}
                    <motion.div
                        initial={{ opacity: 0, x: 50, rotate: 5 }}
                        whileInView={{ opacity: 1, x: 0, rotate: 0 }}
                        viewport={{ once: true }}
                        className="flex-1 relative"
                    >
                        {/* Abstract Phone/Card Representation */}
                        <div className="relative mx-auto h-[400px] w-full max-w-sm rounded-[3rem] border-8 border-foreground/10 bg-gradient-to-b from-primary/20 to-accent/20 backdrop-blur-3xl shadow-2xl flex items-center justify-center p-8">
                            <div className="absolute inset-0 rounded-[2.5rem] bg-white/5" />
                            <div className="text-center z-10">
                                <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-xl">
                                    <Heart size={32} className="fill-primary text-primary" />
                                </div>
                                <h3 className="text-2xl font-bold text-foreground">Frienzyyy</h3>
                                <p className="text-sm text-foreground/60 mt-2">Coming Soon</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
