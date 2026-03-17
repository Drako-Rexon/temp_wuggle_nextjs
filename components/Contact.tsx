"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail, MessageSquare } from "lucide-react";

export default function Contact() {
    return (
        <section id="contact" className="py-24 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/5 via-background to-accent/5" />

            <div className="container px-4 md:px-6 mx-auto">
                <div className="rounded-[2.5rem] bg-card glass border border-white/20 dark:border-white/10 p-8 md:p-16 text-center shadow-2xl relative overflow-hidden">
                    {/* Decorative circles */}
                    <div className="absolute top-0 left-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
                    <div className="absolute bottom-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="relative z-10 max-w-3xl mx-auto space-y-8"
                    >
                        <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
                            Ready to <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Launch</span> Your Vision?
                        </h2>

                        <p className="text-xl text-foreground/70">
                            Whether you need a cutting-edge website, a powerful mobile app, or AI integration — we are here to make it happen.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
                            <a
                                href="mailto:abhishek@orbiq.solutions"
                                className="group flex items-center gap-3 bg-primary text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg shadow-primary/30 hover:scale-105 transition-transform"
                            >
                                <Mail size={20} />
                                Let's Talk
                                <ArrowRight size={20} className="opacity-70 group-hover:translate-x-1 transition-transform" />
                            </a>

                            <a
                                href="https://linktr.ee/orbiqsolutions"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-3 bg-card glass border border-foreground/10 text-foreground px-8 py-4 rounded-full text-lg font-semibold hover:bg-foreground/5 transition-colors"
                            >
                                <MessageSquare size={20} />
                                Visit Socials
                            </a>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
