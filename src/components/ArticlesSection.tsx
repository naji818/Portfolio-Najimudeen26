import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { ArrowRight, Shield, Cloud, Atom } from "lucide-react";

const categories = [
  { id: "security", label: "R&D Security", icon: Shield },
  { id: "cloud", label: "Cloud Computing", icon: Cloud },
  { id: "quantum", label: "Quantum Computing", icon: Atom },
];

const articles = {
  security: [
    {
      title: "Zero Trust Architecture in Modern Enterprises",
      slug: "zero-trust-architecture",
      summary: "Exploring the principles and implementation strategies of zero trust security models in today's distributed work environment.",
      date: "Dec 2024",
      readTime: "8 min read",
      url: "/Zero Trust Archtectures in Modern Enterprises.pdf",
    },
    {
      title: "Securing CI/CD Pipelines",
      slug: "securing-ci-cd-pipelines",
      summary: "Best practices for implementing security controls throughout the software development lifecycle.",
      date: "Nov 2024",
      readTime: "6 min read",
      url: "/Securing Ci_cd Pipelines – Full Technical Whitepaper.pdf",
    },
    {
      title: "The Future of Endpoint Security",
      slug: "future-of-endpoint-security",
      summary: "How AI and machine learning are transforming endpoint detection and response capabilities.",
      date: "Oct 2024",
      readTime: "10 min read",
      url: "/The Future Of Endpoint Security_ Architecture & Engineering Deep Dive.pdf",
    },
  ],
  cloud: [
    {
      title: "Multi-Cloud Strategy Best Practices",
      slug: "multi-cloud-strategy-best-practices",
      summary: "Guidelines for building resilient and cost-effective multi-cloud architectures.",
      date: "Dec 2024",
      readTime: "12 min read",
      url: "/Multi-Cloud_Strategy_Best_Practices_Journal_Article_Full.pdf",
    },
    {
      title: "Serverless Security Considerations",
      slug: "serverless-security-considerations",
      summary: "Understanding and mitigating security risks in serverless computing environments.",
      date: "Nov 2024",
      readTime: "7 min read",
      url: "/Serverless Security Journal.pdf",
    },
    {
      title: "Cloud Cost Optimization Techniques",
      slug: "cloud-cost-optimization-techniques",
      summary: "Practical strategies for reducing cloud infrastructure costs without sacrificing performance.",
      date: "Oct 2024",
      readTime: "9 min read",
      url: "/Cloud Cost Optimization Techniques.pdf",
    },
  ],
  quantum: [
    {
      title: "Post-Quantum Cryptography Readiness",
      slug: "post-quantum-cryptography-readiness",
      summary: "Preparing enterprise systems for the quantum computing era and its implications for encryption.",
      date: "Dec 2024",
      readTime: "15 min read",
      url: "/Post-Quantum Cryptography Readiness.pdf",
    },
    {
      title: "Quantum Computing and Cloud Security",
      slug: "quantum-computing-and-cloud-security",
      summary: "How quantum computing will reshape cloud security landscapes and defense strategies.",
      date: "Nov 2024",
      readTime: "11 min read",
      url: "/Quantum Computing and Cloud Security.pdf",
    },
    {
      title: "Understanding Quantum Key Distribution",
      slug: "understanding-quantum-key-distribution",
      summary: "An introduction to QKD and its potential for ultra-secure communication channels.",
      date: "Oct 2024",
      readTime: "8 min read",
      url: "/Understanding Quantum Key Distribution.pdf",
    },
  ],
};

const ArticlesSection = () => {
  const [activeCategory, setActiveCategory] = useState("security");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="articles" className="py-24 bg-secondary/30" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-accent font-medium mb-2 block">Insights</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Featured Articles
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Thoughts and research on security, cloud computing, and emerging technologies.
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-medium transition-all duration-300 ${
                activeCategory === category.id
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "bg-card text-muted-foreground hover:text-foreground hover:bg-secondary"
              }`}
            >
              <category.icon className="w-4 h-4" />
              {category.label}
            </button>
          ))}
        </motion.div>

        {/* Articles Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid md:grid-cols-3 gap-6"
          >
            {articles[activeCategory as keyof typeof articles].map((article, index) => (
              <motion.article
                key={article.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="article-card group"
              >
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                  <span>{article.date}</span>
                  <span>•</span>
                  <span>{article.readTime}</span>
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {article.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {article.summary}
                </p>
                <a
                  href={article.slug ? `/articles/${article.slug}` : (article.url ?? "#")}
                  className="inline-flex items-center gap-2 text-primary font-medium text-sm hover:gap-3 transition-all"
                  aria-label={article.slug ? `Open article: ${article.title}` : article.url ? `Read more: ${article.title} (opens in new tab)` : undefined}
                  title={article.slug ? `Open article` : article.url ? "Read more (opens in new tab)" : undefined}
                >
                  Read More
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  <span className="sr-only">Read more</span>
                </a>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default ArticlesSection;
