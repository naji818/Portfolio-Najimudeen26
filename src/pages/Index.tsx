import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ProjectsSection from "@/components/ProjectsSection";
import SkillsSection from "@/components/SkillsSection";
import ArticlesSection from "@/components/ArticlesSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>SecureCloud | Senior R&D Security Analyst Portfolio</title>
        <meta
          name="description"
          content="Professional portfolio of a Senior R&D Security Analyst specializing in cloud architecture, IT security, and emerging technologies. Explore projects, skills, and insights."
        />
        <meta
          name="keywords"
          content="security analyst, cloud architecture, R&D security, AWS, Azure, IT infrastructure, cybersecurity"
        />
        <meta property="og:title" content="SecureCloud | Senior R&D Security Analyst Portfolio" />
        <meta
          property="og:description"
          content="Professional portfolio showcasing expertise in cloud architecture, IT security, and emerging technologies."
        />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://securecloud.dev" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <ProjectsSection />
          <SkillsSection />
          <ArticlesSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
