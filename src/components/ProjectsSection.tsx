import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github, Cloud, Server, Terminal, Database } from "lucide-react";

const projects = [
  {
    title: "AWS Blog Platform",
    description: "A serverless blog platform built on AWS, featuring Lambda functions, DynamoDB, and CloudFront for optimal performance.",
    tech: ["AWS Lambda", "DynamoDB", "CloudFront", "API Gateway"],
    icon: Cloud,
    color: "from-orange-500 to-yellow-500",
    link: "#",
  },
  {
    title: "Windows Fleet Rollout",
    description: "Automated Windows deployment across 500+ endpoints using SCCM and PowerShell, reducing deployment time by 70%.",
    tech: ["SCCM", "PowerShell", "Active Directory", "MDT"],
    icon: Server,
    color: "from-blue-500 to-cyan-500",
    link: "#",
  },
  {
    title: "Cloud Migration Framework",
    description: "Comprehensive migration strategy and tooling for transitioning legacy infrastructure to hybrid cloud environments.",
    tech: ["Azure", "Terraform", "Docker", "Kubernetes"],
    icon: Database,
    color: "from-purple-500 to-pink-500",
    link: "#",
  },
  {
    title: "Security Automation Scripts",
    description: "Collection of Python and PowerShell scripts for security auditing, log analysis, and compliance checking.",
    tech: ["Python", "PowerShell", "Bash", "APIs"],
    icon: Terminal,
    color: "from-green-500 to-teal-500",
    link: "#",
  },
];

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-24 bg-secondary/30" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-medium mb-2 block">Portfolio</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Featured Projects
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            A selection of projects showcasing my expertise in cloud architecture, 
            automation, and security implementations.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card-hover overflow-hidden group"
            >
              <div className={`h-2 bg-gradient-to-r ${project.color}`} />
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${project.color} flex items-center justify-center`}>
                    <project.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div className="flex gap-2">
                    <a
                      href={project.link}
                      className="p-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                    <a
                      href={project.link}
                      className="p-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  </div>
                </div>

                <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 text-xs font-medium rounded-md bg-secondary text-secondary-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
