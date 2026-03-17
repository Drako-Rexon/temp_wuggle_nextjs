"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

export default function PrivacyPolicy() {
    return (
        <main className="min-h-screen flex flex-col pt-24">
            <Navbar />

            <div className="container px-4 md:px-6 mx-auto py-12 flex-1 max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-8"
                >
                    <div className="border-b border-foreground/10 pb-8">
                        <h1 className="text-4xl font-bold mb-4">Privacy Policy</h1>
                        <p className="text-foreground/60">Last Updated: {new Date().toLocaleDateString()}</p>
                    </div>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-bold">1. Introduction</h2>
                        <p className="text-foreground/80 leading-relaxed">
                            Welcome to Wuggle Techies. We respect your privacy and are committed to protecting your personal data.
                            This privacy policy explains how we look after your personal data when you visit our website or use our services,
                            including our product "Frienzyyy".
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-bold">2. Information We Collect</h2>
                        <ul className="list-disc pl-6 space-y-2 text-foreground/80">
                            <li><strong>Contact Data:</strong> Includes email address and telephone numbers when you contact us.</li>
                            <li><strong>Technical Data:</strong> Includes internet protocol (IP) address, browser type and version, and operating system.</li>
                            <li><strong>Usage Data:</strong> Information about how you use our website, products, and services.</li>
                        </ul>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-bold">3. How We Use Your Data</h2>
                        <p className="text-foreground/80 leading-relaxed">
                            We will only use your personal data when the law allows us to. Most commonly, we will use your personal data
                            to provide the services you requested, such as web/app development consultation.
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-bold">4. Data Security</h2>
                        <p className="text-foreground/80 leading-relaxed">
                            We have put in place appropriate security measures to prevent your personal data from being accidentally lost,
                            used, or accessed in an unauthorized way.
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-bold">5. Contact Us</h2>
                        <p className="text-foreground/80 leading-relaxed">
                            If you have any questions about this privacy policy, please contact us at:
                            <br />
                            <a href="mailto:abhishek@orbiq.solutions" className="text-primary hover:underline">abhishek@orbiq.solutions</a>
                        </p>
                    </section>
                </motion.div>
            </div>

            <Footer />
        </main>
    );
}
