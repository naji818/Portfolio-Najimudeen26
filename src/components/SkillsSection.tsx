import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Cloud, Shield, Network, Code, Database, Lock } from "lucide-react";

const skillCategories = [
  {
    name: "Cloud",
    icon: Cloud,
    skills: [
      { name: "AWS", level: 90 },
      { name: "Azure", level: 75 },
      { name: "GCP", level: 60 },
      { name: "Terraform", level: 80 },
    ],
    color: "from-orange-500 to-amber-500",
  },
  {
    name: "Security",
    icon: Shield,
    skills: [
      { name: "R&D Security", level: 95 },
      { name: "Compliance", level: 85 },
      { name: "Penetration Testing", level: 70 },
      { name: "SIEM", level: 75 },
    ],
    color: "from-red-500 to-pink-500",
  },
  {
    name: "Networking",
    icon: Network,
    skills: [
      { name: "Cisco (CCNA)", level: 85 },
      { name: "Firewalls", level: 80 },
      { name: "VPN", level: 85 },
      { name: "Load Balancing", level: 70 },
    ],
    color: "from-blue-500 to-cyan-500",
  },
  {
    name: "Scripting",
    icon: Code,
    skills: [
      { name: "Python", level: 85 },
      { name: "PowerShell", level: 90 },
      { name: "Bash", level: 75 },
      { name: "Ansible", level: 70 },
    ],
    color: "from-green-500 to-emerald-500",
  },
];

const SkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-24" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-medium mb-2 block">Expertise</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Skills & Technologies
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            A comprehensive toolkit spanning cloud platforms, security frameworks, 
            networking, and automation technologies.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
              className="glass-card-hover p-6"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${category.color} flex items-center justify-center`}>
                  <category.icon className="w-5 h-5 text-primary-foreground" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">{category.name}</h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skill.name}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-foreground font-medium">{skill.name}</span>
                      <span className="text-muted-foreground">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-secondary rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${skill.level}%` } : {}}
                        transition={{
                          duration: 1,
                          delay: categoryIndex * 0.1 + skillIndex * 0.1,
                          ease: "easeOut",
                        }}
                        className={`h-full rounded-full bg-gradient-to-r ${category.color}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Skills Tags */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 text-center"
        >
          <h4 className="text-lg font-semibold text-foreground mb-4">Also Proficient In</h4>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "Docker", "Kubernetes", "Jenkins", "Git", "Linux", "Windows Server",
              "VMware", "Active Directory", "LDAP", "SSL/TLS", "OAuth", "REST APIs"
            ].map((skill) => (
              <span key={skill} className="skill-badge">
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
