import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Shield, Cloud, Lock, Cpu } from "lucide-react";

const highlights = [
  {
    icon: Shield,
    title: "R&D Security",
    description: "Leading security research and development initiatives",
  },
  {
    icon: Cloud,
    title: "Cloud Architecture",
    description: "Designing scalable and secure cloud solutions",
  },
  {
    icon: Lock,
    title: "Compliance",
    description: "Ensuring regulatory compliance and best practices",
  },
  {
    icon: Cpu,
    title: "Infrastructure",
    description: "Building robust IT infrastructure foundations",
  },
];

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 relative" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-medium mb-2 block">About Me</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Bridging Security & Innovation
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            As a Senior Analyst in R&D Security, I specialize in creating secure, 
            efficient IT solutions that enable businesses to thrive in an evolving digital landscape.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="glass-card p-8">
              <h3 className="text-xl font-semibold text-foreground mb-4">
                My Journey
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                With extensive experience in IT infrastructure, cloud computing, and security, 
                I've dedicated my career to protecting organizations while enabling innovation. 
                My work spans from hands-on technical implementations to strategic security planning.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Currently transitioning into cloud and infrastructure architecture roles, 
                I bring a unique perspective that combines deep security expertise with 
                practical engineering skills.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {["AWS Certified", "Cisco CCNA", "Security+", "Python", "PowerShell"].map(
                (cert) => (
                  <span key={cert} className="skill-badge">
                    {cert}
                  </span>
                )
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-2 gap-4"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                className="glass-card-hover p-6 text-center"
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h4 className="font-semibold text-foreground mb-2">{item.title}</h4>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
