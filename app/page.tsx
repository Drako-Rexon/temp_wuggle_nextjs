"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import Product from "@/components/Product";
import Footer from "@/components/Footer";
import WorkPreview from "@/components/WorkPreview";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      <Navbar />
      <Hero />
      <Services />
      <WorkPreview />
      <Product />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
