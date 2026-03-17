import { motion } from "framer-motion";
import { Quote } from "lucide-react";

export default function Testimonials() {
    return (
        <section id="testimonials" className="py-20 bg-foreground/5 dark:bg-white/5">
            <div className="container px-4 md:px-6 mx-auto">
                <div className="mb-12 text-center">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Client Stories</h2>
                    <p className="text-lg text-foreground/70">Trusted by innovative founders and businesses.</p>
                </div>

                <div className="mx-auto max-w-4xl">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="relative rounded-3xl bg-card p-8 md:p-12 shadow-xl border border-primary/10"
                    >
                        <Quote className="absolute top-8 left-8 h-12 w-12 text-primary/20 rotate-180" />

                        <div className="relative z-10 text-center">
                            <p className="mb-8 text-xl font-medium leading-relaxed md:text-2xl italic">
                                "Wuggle delivered the MonkeyMadness and White Heaven websites with stunning animations,
                                clean and neat layouts, and smooth user experiences. Their attention to detail and
                                creative execution make them the perfect choice for anyone seeking visually engaging
                                and well-crafted websites."
                            </p>

                            <div className="flex flex-col items-center justify-center">
                                <div className="h-16 w-16 rounded-full bg-gradient-to-br from-primary to-accent mb-4" /> {/* Placeholder for avatar if needed, using gradient for now */}
                                <div>
                                    <h4 className="text-lg font-bold">Shubham Mishra</h4>
                                    <p className="text-sm text-foreground/70">Founder, White Heaven Entertainment & Monkey Madness Pvt Ltd</p>
                                    <a
                                        href="https://www.linkedin.com/in/shubhammishra/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="mt-2 inline-block text-xs font-medium text-primary hover:underline"
                                    >
                                        View LinkedIn Profile
                                    </a>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
