"use client";
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';

// Dynamic imports
const Hero = dynamic(() => import('../components/Hero'), { ssr: false });
const About = dynamic(() => import('../components/About'), { ssr: false });
const Academic = dynamic(() => import('../components/Academic'), { ssr: false });
const Career = dynamic(() => import('../components/Career'), { ssr: false });
const Projects = dynamic(() => import('../components/Projects'), { ssr: false });
const TechStack = dynamic(() => import('../components/TechStack'), { ssr: false });
const Footer = dynamic(() => import('../components/Footer'), { ssr: false });

// Animation Wrapper: Fades in and slides up slightly as you scroll
const FadeWrapper = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: false, amount: 0.2 }}
    transition={{ duration: 0.8, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);

export default function Home() {
  return (
    <main className="bg-[#f5f5f0]">
      <Navbar />
      
      {/* Animated Sections */}
      <FadeWrapper>
        <Hero />
      </FadeWrapper>

      <FadeWrapper>
        <About />
      </FadeWrapper>

      {/* Taruh Academic di atas dan Career langsung di bawahnya */}
      <FadeWrapper>
        <Academic />
      </FadeWrapper>

      <FadeWrapper>
        <Career />
      </FadeWrapper>

      <FadeWrapper>
        <Projects />
      </FadeWrapper>

      {/* Static Sections (No scroll animation) */}
      <TechStack />
      <Footer />
    </main>
  );
}