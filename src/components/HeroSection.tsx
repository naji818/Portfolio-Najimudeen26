import { motion } from "framer-motion";
import { Download, Mail, ChevronDown } from "lucide-react";
import ParticlesBackground from "./ParticlesBackground";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <ParticlesBackground />
      
      <div className="section-container relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-4"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              Senior Analyst • R&D Security
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-foreground text-balance"
          >
            Securing the Future of{" "}
            <span className="gradient-text">Cloud Infrastructure</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto text-balance"
          >
            Passionate about IT security, cloud architecture, and emerging technologies. 
            Building resilient systems that protect and empower organizations.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="/resume.pdf"
              download="Najim_Udeen_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download Najim Udeen's resume (PDF) — opens in new tab"
              title="Download resume (PDF)"
              className="btn-primary group"
            >
              <Download className="w-5 h-5 group-hover:animate-bounce" aria-hidden="true" />
              <span className="sr-only">Download resume (PDF)</span>
              Download Resume
            </a>
            <a href="#contact" className="btn-secondary">
              <Mail className="w-5 h-5" />
              Contact Me
            </a>
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-foreground transition-colors"
      >
        <ChevronDown className="w-8 h-8 animate-bounce" />
      </motion.a>
    </section>
  );
};

export default HeroSection;
