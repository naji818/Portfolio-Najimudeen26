import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Download } from "lucide-react";

const MultiCloud = () => {
  const navigate = useNavigate();
  const pdfUrl = "/Multi-Cloud_Strategy_Best_Practices_Journal_Article_Full.pdf";

  const handleBackToArticles = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    navigate("/");
    setTimeout(() => {
      const el = document.getElementById("articles");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 120);
  };

  return (
    <main className="section-container py-12">
      <div className="flex items-center gap-4 mb-6">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground">
          <ArrowLeft className="w-4 h-4" /> Back
        </Link>
        <a
          href="/#articles"
          onClick={handleBackToArticles}
          className="inline-flex items-center gap-2 text-sm btn-secondary"
          aria-label="Back to articles"
          title="Back to articles"
        >
          Back to articles
        </a>
      </div>

      <h1 className="text-3xl font-bold mb-3">Multi-Cloud Strategy Best Practices</h1>
      <p className="text-muted-foreground mb-6">Guidelines for building resilient and cost-effective multi-cloud architectures.</p>

      <a href={pdfUrl} target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center gap-2 mb-4">
        <Download className="w-4 h-4" /> Open Original PDF
      </a>

      <div className="bg-card rounded-md overflow-hidden" style={{ height: 800 }}>
        <iframe
          src={pdfUrl}
          title="Multi-Cloud Strategy PDF"
          className="w-full h-full"
          aria-label="Embedded PDF: Multi-Cloud Strategy Best Practices"
        />
      </div>
    </main>
  );
};

export default MultiCloud;
