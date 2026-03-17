"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative flex min-h-screen items-center justify-center overflow-hidden pt-20">
            {/* Background Elements */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute -top-[20%] -left-[10%] h-[500px] w-[500px] rounded-full bg-accent/20 blur-[100px]" />
                <div className="absolute top-[40%] -right-[10%] h-[400px] w-[400px] rounded-full bg-primary/20 blur-[100px]" />
            </div>

            <div className="container px-4 text-center md:px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mx-auto max-w-4xl space-y-6"
                >
                    <div className="mx-auto flex w-fit items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 backdrop-blur-sm">
                        <Sparkles size={16} className="text-primary" />
                        <span className="text-sm font-medium text-primary">
                            Elevating Digital Experiences
                        </span>
                    </div>

                    <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
                        We Build <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Stunning</span>{" "}
                        <br className="hidden md:block" />
                        Digital Solutions
                    </h1>

                    <p className="mx-auto max-w-2xl text-lg text-foreground/70 md:text-xl">
                        Wuggle provides top-tier Web Dev, App Dev, UI/UX, AI adjustments, and SEO.
                        Transforming your ideas into reality with modern design and cutting-edge technology.
                    </p>

                    <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                        <button className="group flex h-12 items-center gap-2 rounded-full bg-primary px-8 text-base font-semibold text-white shadow-lg shadow-primary/25 transition-all hover:scale-105 active:scale-95">
                            Start Project
                            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                        </button>
                        <button className="flex h-12 items-center rounded-full border border-foreground/10 px-8 text-base font-semibold text-foreground transition-all hover:bg-foreground/5 dark:hover:bg-white/10">
                            View Our Work
                        </button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
