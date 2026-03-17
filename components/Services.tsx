"use client";

import { motion } from "framer-motion";
import { Code, Smartphone, Layout, Bot, BarChart, Cloud } from "lucide-react";

const services = [
    {
        icon: Code,
        title: "Web Development",
        description: "High-performance websites tailored to your brand's needs using modern frameworks.",
    },
    {
        icon: Smartphone,
        title: "App Development",
        description: "Cross-platform mobile applications that provide seamless user experiences.",
    },
    {
        icon: Layout,
        title: "UI/UX Design",
        description: "Intuitive and aesthetically pleasing designs that engage users from the first click.",
    },
    {
        icon: Bot,
        title: "AI & Automation",
        description: "Smart solutions to automate workflows and integrate AI into your business.",
    },
    {
        icon: BarChart,
        title: "SEO Optimization",
        description: "Strategies to boost your rankings and drive organic traffic to your platform.",
    },
    {
        icon: Cloud,
        title: "Cloud & DevOps",
        description: "Scalable cloud infrastructure and streamlined deployment pipelines.",
    },
];

export default function Services() {
    return (
        <section id="services" className="py-20 relative overflow-hidden">
            <div className="container px-4 md:px-6 mx-auto">
                <div className="mb-12 text-center">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Our Services</h2>
                    <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
                        Comprehensive digital solutions designed to help your business grow and succeed in the modern era.
                    </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -5 }}
                            className="group relative rounded-2xl bg-card p-6 shadow-sm border border-foreground/5 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
                        >
                            <div className="mb-4 inline-flex items-center justify-center rounded-lg bg-primary/10 p-3 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                                <service.icon size={24} />
                            </div>
                            <h3 className="mb-2 text-xl font-semibold">{service.title}</h3>
                            <p className="text-foreground/70">{service.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
