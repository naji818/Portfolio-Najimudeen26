import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Download } from "lucide-react";

const ZeroTrustArticle = () => {
  const navigate = useNavigate();
  const pdfUrl = "/Zero Trust Archtectures in Modern Enterprises.pdf";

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

      <h1 className="text-3xl font-bold mb-3">Zero Trust Architecture in Modern Enterprises</h1>
      <p className="text-muted-foreground mb-6">
        Exploring the principles and implementation strategies of zero trust security models in today's distributed work environment.
      </p>

      <a href={pdfUrl} target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center gap-2 mb-4">
        <Download className="w-4 h-4" /> Open Original PDF
      </a>

      <div className="bg-card rounded-md overflow-hidden" style={{ height: 800 }}>
        <iframe
          src={pdfUrl}
          title="Zero Trust Architecture PDF"
          className="w-full h-full"
          aria-label="Embedded PDF: Zero Trust Architecture in Modern Enterprises"
        />
      </div>
    </main>
  );
};

export default ZeroTrustArticle;
