'use client'

import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Gallery from "@/components/Gallery";
import Reviews from "@/components/Reviews";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import AnimatedSection from "@/components/AnimatedSection";

export default function Home() {
  useEffect(() => { window.scrollTo(0, 0) }, []);
  return (
    <main>
      <Navbar />
      <Hero />
      <AnimatedSection><Services /></AnimatedSection>
      <AnimatedSection><Gallery /></AnimatedSection>
      <AnimatedSection><Reviews /></AnimatedSection>
      <AnimatedSection><About /></AnimatedSection>
      <AnimatedSection><Contact /></AnimatedSection>
      <AnimatedSection><Footer /></AnimatedSection>
    </main>
  );
}
